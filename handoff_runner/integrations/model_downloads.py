"""Source-agnostic model downloads and on-disk model storage.

Model sources (plugins) describe *what* to download; this module owns the
filesystem side: where files land, resume/checksums through
:mod:`handoff_runner.integrations.downloads`, progress publishing, and the
one-at-a-time download lock.
"""
from __future__ import annotations

import json
import os
import re
import shutil
import threading
import time
from pathlib import Path
from typing import Any, Callable

from handoff_runner.integrations.downloads import (
    DownloadCancelled,
    DownloadError,
    download_file,
)
from handoff_runner.plugin_api import ModelSourceError

SUBDIR_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9_.-]*$")

# Old storage folder -> current one. Download folders were renamed once;
# existing installs are migrated at startup (see migrate_model_storage).
STORAGE_RENAMES = {"hf": "huggingface"}


def safe_model_name(name: str) -> str:
    clean = Path(str(name)).name
    clean = re.sub(r"[^A-Za-z0-9 ._()+-]+", "-", clean).strip(" .-")
    return clean or "model.gguf"


def storage_subdir(source: Any) -> str:
    value = str(getattr(source, "storage_subdir", "") or "").strip()
    if not value or not SUBDIR_RE.match(value) or ".." in value:
        raise ModelSourceError("The model source has an invalid storage folder.")
    return value


def model_destination(
    models_dir: Path, subdir: str, repo_id: str, filename: str
) -> Path:
    """Resolve where one model file is stored, inside *models_dir*."""
    author, _, model = str(repo_id).partition("/")
    dest = (
        models_dir
        / subdir
        / safe_model_name(author)
        / safe_model_name(model or author)
        / safe_model_name(filename)
    )
    try:
        dest.resolve().relative_to(models_dir.resolve())
    except ValueError as exc:
        raise ModelSourceError("Model destination escaped the models folder.") from exc
    return dest


def migrate_model_storage(models_dir: Path) -> dict[str, str]:
    """Move old storage subdirectories to their current names.

    Files are moved one by one and never overwrite an existing target (a
    collision keeps both copies). Empty old directories are removed.

    Returns a mapping ``{old absolute directory: new absolute directory}``
    for every rename that applied, so callers can rewrite stored paths.
    """
    applied: dict[str, str] = {}
    root = Path(models_dir)
    for old_name, new_name in STORAGE_RENAMES.items():
        old = root / old_name
        new = root / new_name
        if not old.is_dir():
            continue
        new.mkdir(parents=True, exist_ok=True)
        for item in sorted(old.rglob("*")):
            if not item.is_file() or item.is_symlink() and not item.exists():
                continue
            target = new / item.relative_to(old)
            if target.exists():
                continue
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(item), str(target))
        for directory in sorted(
            (entry for entry in old.rglob("*") if entry.is_dir()),
            key=lambda entry: len(entry.parts),
            reverse=True,
        ):
            try:
                directory.rmdir()
            except OSError:
                pass
        try:
            old.rmdir()
        except OSError:
            pass
        applied[str(old.resolve())] = str(new.resolve())
    return applied


def rewrite_stored_path(value: str, renamed: dict[str, str], base_dir: Path) -> str:
    """Point one stored path at the renamed storage folder, if it lives there."""
    if not value or not renamed:
        return value
    candidate = Path(value).expanduser()
    if not candidate.is_absolute():
        candidate = Path(base_dir) / candidate
    resolved = str(candidate.resolve())
    for old, new in renamed.items():
        if resolved == old or resolved.startswith(old + os.sep):
            return new + resolved[len(old):]
    return value


def _validated_plan(plan: Any) -> list[dict[str, Any]]:
    if not isinstance(plan, list) or not plan:
        raise ModelSourceError("The model source returned no files to download.")
    entries: list[dict[str, Any]] = []
    for raw in plan:
        if not isinstance(raw, dict):
            raise ModelSourceError("The model source returned an invalid file entry.")
        url = str(raw.get("url") or "").strip()
        filename = str(raw.get("filename") or "").strip()
        if not url.startswith(("http://", "https://")):
            raise ModelSourceError("The model source returned an invalid download URL.")
        if not filename or Path(filename).name != filename:
            raise ModelSourceError("The model source returned an invalid filename.")
        try:
            size = int(raw.get("size") or 0)
        except (TypeError, ValueError):
            size = 0
        sha = str(raw.get("sha256") or "").strip().lower() or None
        if sha is not None and not re.fullmatch(r"[0-9a-f]{64}", sha):
            # A present-but-malformed checksum must fail closed: silently
            # dropping it would download without integrity verification.
            raise ModelSourceError("The model source returned an invalid sha256 checksum.")
        entries.append(
            {
                "url": url,
                "filename": filename,
                "size": max(0, size),
                "sha256": sha,
                "primary": bool(raw.get("primary")),
            }
        )
    return entries


class ModelDownloadManager:
    """Owns one model download and publishes progress through a callback."""

    def __init__(self, publish: Callable[[str, Any], None]) -> None:
        self._publish = publish
        self._lock = threading.Lock()
        self._generation = 0
        self._cancel = threading.Event()
        self._state: dict[str, Any] = {
            "state": "idle",
            "source_id": "",
            "repo": "",
            "file": "",
            "files": [],
            "bytes": 0,
            "total": 0,
            "percent": 0,
            "speed": 0,
            "eta": None,
            "message": "",
            "path": "",
            "started_at": None,
            "updated_at": None,
        }

    def status(self) -> dict[str, Any]:
        with self._lock:
            return dict(self._state)

    def _update(self, generation: int, **updates: Any) -> dict[str, Any] | None:
        with self._lock:
            # Only the current generation may publish state: a delayed
            # completion of a replaced operation must not overwrite the
            # replacement's status.
            if generation != self._generation:
                return None
            self._state.update(updates)
            self._state["updated_at"] = time.strftime("%Y-%m-%dT%H:%M:%S%z")
            snapshot = dict(self._state)
        self._publish("model_download", snapshot)
        return snapshot

    def start(
        self,
        source: Any,
        repo_id: str,
        filename: str,
        models_dir: Path,
        config: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        subdir = storage_subdir(source)
        with self._lock:
            # "cancelling" counts as active: the previous worker is still
            # unwinding its files and manifest, so a replacement must wait
            # until it reaches a terminal state.
            if self._state.get("state") in {
                "resolving",
                "downloading",
                "verifying",
                "cancelling",
            }:
                raise ModelSourceError("A model download is already in progress.")
            # Reserve the state atomically before doing any network work.
            # Each operation gets its own generation and a fresh cancellation
            # event, so a replacement can never clear a signal the previous
            # worker is still acting on.
            self._generation += 1
            generation = self._generation
            self._cancel = threading.Event()
            cancel = self._cancel
            self._state.update(
                state="resolving",
                source_id=str(getattr(source, "id", "")),
                repo=repo_id,
                file=filename,
                files=[],
                bytes=0,
                total=0,
                percent=0,
                speed=0,
                eta=None,
                message="Preparing download…",
                path="",
                started_at=time.strftime("%Y-%m-%dT%H:%M:%S%z"),
            )
        try:
            plan = _validated_plan(
                source.download_plan(repo_id, filename, dict(config or {}))
            )
        except Exception:
            self._update(generation, state="error", message="Could not prepare the download.")
            raise
        total = sum(entry["size"] for entry in plan)
        self._update(
            generation,
            state="resolving",
            files=[entry["filename"] for entry in plan],
            total=total,
        )
        threading.Thread(
            target=self._run,
            args=(source, subdir, repo_id, plan, Path(models_dir), cancel, generation),
            daemon=True,
            name="model-download",
        ).start()
        return self.status()

    def cancel(self) -> dict[str, Any]:
        with self._lock:
            state = self._state.get("state")
            if state not in {
                "resolving",
                "downloading",
                "verifying",
                "cancelling",
            }:
                raise ModelSourceError("No model download is in progress.")
            if state != "cancelling":
                self._cancel.set()
                self._state.update(
                    state="cancelling",
                    message="Cancelling download…",
                    updated_at=time.strftime("%Y-%m-%dT%H:%M:%S%z"),
                )
            snapshot = dict(self._state)
        if state != "cancelling":
            self._publish("model_download", snapshot)
        return snapshot

    def _run(
        self,
        source: Any,
        subdir: str,
        repo: str,
        plan: list[dict[str, Any]],
        models_dir: Path,
        cancel: threading.Event,
        generation: int,
    ) -> None:
        total = sum(entry["size"] for entry in plan)
        completed = 0
        primary = ""

        def is_current() -> bool:
            with self._lock:
                return generation == self._generation

        def manifest_path() -> Path | None:
            """Where the download manifest lives (next to the primary file)."""
            target = primary or str(
                model_destination(models_dir, subdir, repo, plan[0]["filename"])
            )
            return Path(target).parent / ".handoff-download.json"

        def write_manifest(state: str, **extra: Any) -> None:
            # Only the current generation may replace the manifest.
            if not is_current():
                return
            path = manifest_path()
            if path is None:
                return
            payload = {
                "source_id": str(getattr(source, "id", "")),
                "repo": repo,
                "files": [entry["filename"] for entry in plan],
                "state": state,
                "total": total,
                "updated_at": time.strftime("%Y-%m-%dT%H:%M:%S%z"),
                **extra,
            }
            try:
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
            except OSError:
                pass

        try:
            write_manifest("downloading", started_at=time.strftime("%Y-%m-%dT%H:%M:%S%z"))
            for entry in plan:
                destination = model_destination(
                    models_dir, subdir, repo, entry["filename"]
                )
                if entry["primary"] and not primary:
                    primary = str(destination)
                expected = entry["size"] or None
                sha = entry["sha256"]

                def progress(
                    payload: dict[str, Any],
                    offset: int = completed,
                    _entry: dict[str, Any] = entry,
                    _total: int = total,
                ) -> None:
                    received = int(payload.get("bytes") or 0)
                    overall = offset + received
                    percent = round(overall / _total * 100, 1) if _total else None
                    speed = payload.get("speed") or 0
                    self._update(
                        generation,
                        state="downloading",
                        repo=repo,
                        file=_entry["filename"],
                        bytes=overall,
                        total=_total,
                        percent=percent,
                        speed=speed,
                        eta=round((_total - overall) / speed) if speed else None,
                        message="Downloading " + _entry["filename"],
                    )

                self._update(
                    generation,
                    state="downloading",
                    message="Downloading " + entry["filename"],
                )
                download_file(
                    entry["url"],
                    destination,
                    expected_size=expected,
                    expected_sha256=sha,
                    label=repo + " · " + entry["filename"],
                    progress=progress,
                    cancel_event=cancel,
                    timeout=120,
                    max_attempts=2,
                )
                completed += entry["size"]
                self._update(
                    generation,
                    bytes=completed,
                    total=total,
                    percent=round(completed / total * 100, 1) if total else 100,
                )
            if not primary:
                primary = str(
                    model_destination(models_dir, subdir, repo, plan[0]["filename"])
                )
            write_manifest(
                "done",
                downloaded_at=time.strftime("%Y-%m-%dT%H:%M:%S%z"),
                primary=primary,
            )
            self._update(
                generation,
                state="done",
                repo=repo,
                path=primary,
                bytes=total,
                total=total,
                percent=100,
                message="Model downloaded.",
            )
        except DownloadCancelled:
            write_manifest("cancelled", primary=primary)
            self._update(
                generation,
                state="cancelled",
                message="Download cancelled. Partial data is kept for resume.",
            )
        except (DownloadError, ModelSourceError) as exc:
            write_manifest("error", primary=primary, error=str(exc))
            self._update(generation, state="error", message=str(exc))
        except Exception as exc:  # noqa: BLE001 - a plugin bug must not kill the app
            self._update(generation, state="error", message=f"Download failed: {exc}")


def _manifest_files(models_dir: Path) -> list[Path]:
    try:
        return sorted(models_dir.rglob(".handoff-download.json"))
    except OSError:
        return []


def list_download_manifests(models_dir: Path) -> list[dict[str, Any]]:
    """Return persisted download manifests plus orphaned ``.part`` files.

    SEC-7: manifests survive restarts so the UI can offer Resume/Delete;
    ``.part`` files without a manifest are reported as orphans.
    """
    root = Path(models_dir).expanduser()
    manifests: list[dict[str, Any]] = []
    manifest_dirs: set[str] = set()
    for path in _manifest_files(root):
        try:
            payload = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if not isinstance(payload, dict):
            continue
        payload = dict(payload)
        payload["manifest"] = str(path)
        payload["directory"] = str(path.parent)
        manifests.append(payload)
        try:
            manifest_dirs.add(str(path.parent.resolve()))
        except OSError:
            manifest_dirs.add(str(path.parent))
    orphans: list[dict[str, Any]] = []
    try:
        parts = sorted(root.rglob("*.part"))
    except OSError:
        parts = []
    for part in parts:
        try:
            parent = str(part.parent.resolve())
        except OSError:
            parent = str(part.parent)
        if parent in manifest_dirs:
            continue
        try:
            stat = part.stat()
        except OSError:
            continue
        orphans.append(
            {
                "path": str(part),
                "bytes": stat.st_size,
                "modified": stat.st_mtime,
                "orphan": True,
            }
        )
    return manifests + orphans


def delete_download(path: str | Path, models_dir: Path) -> bool:
    """Delete a manifest + its ``.part`` siblings, or a single orphan ``.part``.

    Confined to *models_dir*; returns True when something was removed.
    The request value is normalized with ``os.path.realpath`` (resolving
    ``..`` and symlinks) and gated on the controlled prefix before it is
    ever used — the same realpath+prefix barrier the model-path route uses,
    which CodeQL models as a containment check.
    """
    raw = str(path or "")
    if any(part == ".." for part in Path(raw).parts):
        raise ModelSourceError("Download path is outside the models folder.")
    base = os.path.realpath(os.path.expanduser(str(models_dir)))
    expanded = os.path.expanduser(raw)
    text = (
        os.path.realpath(expanded)
        if os.path.isabs(expanded)
        else os.path.realpath(os.path.join(base, expanded))
    )
    if not text.startswith(base + os.sep):
        raise ModelSourceError("Download path is outside the models folder.")
    name = os.path.basename(text)
    removed = False
    if name == ".handoff-download.json":
        parent = os.path.dirname(text)
        try:
            entries = os.listdir(parent)
        except OSError:
            entries = []
        for entry in entries:
            if not entry.endswith(".part"):
                continue
            full = os.path.realpath(os.path.join(parent, entry))
            if not full.startswith(base + os.sep):
                continue
            try:
                os.unlink(full)
                removed = True
            except OSError:
                pass
        try:
            os.unlink(text)
            removed = True
        except OSError:
            pass
        return removed
    if name.endswith(".part"):
        try:
            os.unlink(text)
            return True
        except OSError:
            return False
    return False


def cleanup_orphan_parts(models_dir: Path, max_age_seconds: int = 7 * 24 * 3600) -> int:
    """Remove stale orphaned ``.part`` files (SEC-7).

    Only ``.part`` files with no sibling manifest and older than
    *max_age_seconds* are removed. Returns the number removed.
    """
    root = Path(models_dir).expanduser()
    count = 0
    now = time.time()
    for entry in list_download_manifests(root):
        if not entry.get("orphan"):
            continue
        try:
            age = now - float(entry.get("modified") or 0)
        except (TypeError, ValueError):
            age = 0
        if age < max_age_seconds:
            continue
        try:
            Path(str(entry["path"])).unlink(missing_ok=True)
            count += 1
        except OSError:
            pass
    return count
