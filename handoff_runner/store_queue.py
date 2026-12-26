"""Mixin for ``Store``: Queue persistence.

Extracted from ``handoff_runner.store``; methods run on the Store instance
(``self.db_path``/``connect()``/locks are provided by ``Store.__init__``).
"""
from __future__ import annotations

import json
import re
import sqlite3
from contextlib import contextmanager
from pathlib import Path
from typing import Any, Iterable, Iterator

# A step key is a 16-character lowercase hex string (the task fingerprint).
STEP_KEY_RE = re.compile(r"^[0-9a-f]{16}$")


def _is_handoff_file(entry: Path, root: Path) -> bool:
    """True for a real .md file that stays inside the handoff folder.

    Escaping symlinks are skipped: they would be hidden from the queue list
    (the payload enforces confinement) yet stay enabled in the database and
    block every run with "Handoff file not found".
    """
    try:
        if not entry.is_file() or entry.suffix.lower() != ".md":
            return False
        return entry.resolve().is_relative_to(root)
    except OSError:
        return False


class QueueMixin:
    """Queue membership, ordering, modes, per-file/step model overrides."""
    @contextmanager
    def queue_lock(self) -> Iterator[None]:
        """Hold the queue reconciliation lock across a multi-step operation."""
        with self._queue_lock:
            yield

    def sync_queue(self, directory: str | Path) -> list[dict]:
        """Reconcile the queue with the .md files currently on disk."""
        directory = Path(directory)
        directory.mkdir(parents=True, exist_ok=True)
        with self._queue_lock:
            root = directory.resolve()
            on_disk = sorted(
                entry.name
                for entry in directory.iterdir()
                if _is_handoff_file(entry, root)
            )
            conn = self.connect()
            try:
                conn.execute("BEGIN IMMEDIATE")
                existing = {
                    row["filename"]
                    for row in conn.execute("SELECT filename FROM queue").fetchall()
                }
                deleted = existing - set(on_disk)
                for name in deleted:
                    conn.execute("DELETE FROM queue WHERE filename = ?", (name,))
                # A handoff deleted outside the app (or globally from another
                # runner) should become insertable again if it is recreated.
                for row in conn.execute(
                    "SELECT DISTINCT filename FROM queue_hidden"
                ).fetchall():
                    if row["filename"] not in set(on_disk):
                        conn.execute(
                            "DELETE FROM queue_hidden WHERE filename = ?",
                            (row["filename"],),
                        )
                max_position = conn.execute(
                    "SELECT COALESCE(MAX(position), -1) FROM queue"
                ).fetchone()[0]
                for name in on_disk:
                    if name not in existing:
                        max_position += 1
                        conn.execute(
                            "INSERT OR IGNORE INTO queue(filename, position, enabled) "
                            "VALUES (?, ?, 1)",
                            (name, max_position),
                        )
                conn.commit()
            finally:
                conn.close()
            # Keep the snapshot and the returned rows in the same critical
            # section so a concurrent importer cannot change enabled state in
            # between reconciliation and the caller's read.
            return self.get_queue()

    def get_queue(self) -> list[dict]:
        with self._queue_lock:
            conn = self.connect()
            try:
                rows = conn.execute(
                    "SELECT filename, position, enabled, mode, steps_importer, "
                    "steps_mode, model, model_engine, step_models, github_readonly "
                    "FROM queue ORDER BY position, filename"
                ).fetchall()
            finally:
                conn.close()
        return [
            {
                "filename": row["filename"],
                "position": row["position"],
                "enabled": bool(row["enabled"]),
                "mode": row["mode"] or "single",
                "steps_importer": row["steps_importer"],
                "steps_mode": row["steps_mode"],
                "model": row["model"],
                "model_engine": row["model_engine"],
                "step_models": self._decode_step_models(row["step_models"]),
                "github_readonly": bool(row["github_readonly"]),
            }
            for row in rows
        ]

    def get_queue_entry(self, filename: str) -> dict | None:
        """Return one queue row (same shape as ``get_queue`` entries) or None."""
        with self._queue_lock:
            conn = self.connect()
            try:
                row = conn.execute(
                    "SELECT filename, position, enabled, mode, steps_importer, "
                    "steps_mode, model, model_engine, step_models, github_readonly "
                    "FROM queue WHERE filename = ?",
                    (filename,),
                ).fetchone()
            finally:
                conn.close()
        if row is None:
            return None
        return {
            "filename": row["filename"],
            "position": row["position"],
            "enabled": bool(row["enabled"]),
            "mode": row["mode"] or "single",
            "steps_importer": row["steps_importer"],
            "steps_mode": row["steps_mode"],
            "model": row["model"],
            "model_engine": row["model_engine"],
            "step_models": self._decode_step_models(row["step_models"]),
            "github_readonly": bool(row["github_readonly"]),
        }

    @staticmethod
    def _decode_step_models(raw: str | None) -> dict:
        """Decode the ``step_models`` JSON text into ``{key: {model, engine}}``.

        Invalid JSON yields ``{}``. Legacy plain-string values are normalised to
        ``{"model": value, "engine": ""}`` (an empty engine means "any engine").
        """
        if not raw:
            return {}
        try:
            value = json.loads(raw)
        except (TypeError, ValueError):
            return {}
        if not isinstance(value, dict):
            return {}
        models: dict[str, dict[str, str]] = {}
        for key, entry in value.items():
            if isinstance(entry, str):
                models[str(key)] = {"model": entry, "engine": ""}
            elif isinstance(entry, dict):
                models[str(key)] = {
                    "model": str(entry.get("model") or ""),
                    "engine": str(entry.get("engine") or ""),
                }
        return models

    @staticmethod
    def _normalise_step_models(conn: sqlite3.Connection) -> None:
        """Rewrite legacy string overrides to ``{model, engine}`` once.

        Runs at every startup but only writes rows that still use the old
        string form (or an invalid value), so it is idempotent and cheap.
        """
        rows = conn.execute("SELECT filename, step_models FROM queue").fetchall()
        for row in rows:
            try:
                value = json.loads(row["step_models"] or "{}")
            except (TypeError, ValueError):
                continue
            if not isinstance(value, dict):
                continue
            normalised: dict[str, dict[str, str]] = {}
            changed = False
            for key, entry in value.items():
                if isinstance(entry, str):
                    normalised[str(key)] = {"model": entry, "engine": ""}
                    changed = True
                elif isinstance(entry, dict):
                    normalised[str(key)] = {
                        "model": str(entry.get("model") or ""),
                        "engine": str(entry.get("engine") or ""),
                    }
                else:
                    changed = True
            if changed:
                conn.execute(
                    "UPDATE queue SET step_models = ? WHERE filename = ?",
                    (json.dumps(normalised, sort_keys=True), row["filename"]),
                )
        conn.commit()

    def set_queue_mode(
        self,
        filename: str,
        mode: str,
        *,
        importer: str | None = None,
        steps_mode: str | None = None,
    ) -> None:
        """Update the queue row's step-mode fields (only the ones supplied)."""
        if mode not in ("single", "steps"):
            raise ValueError(f"Invalid queue mode: {mode!r}")
        assignments = ["mode = ?"]
        params: list[Any] = [mode]
        if importer is not None:
            assignments.append("steps_importer = ?")
            params.append(importer)
        if steps_mode is not None:
            assignments.append("steps_mode = ?")
            params.append(steps_mode)
        params.append(filename)
        with self._queue_lock:
            conn = self.connect()
            try:
                conn.execute(
                    f"UPDATE queue SET {', '.join(assignments)} WHERE filename = ?",
                    params,
                )
                conn.commit()
            finally:
                conn.close()

    def set_queue_model(self, filename: str, model: str, engine: str = "") -> None:
        with self._queue_lock:
            conn = self.connect()
            try:
                conn.execute(
                    "UPDATE queue SET model = ?, model_engine = ? WHERE filename = ?",
                    (model, engine, filename),
                )
                conn.commit()
            finally:
                conn.close()

    def set_queue_github_readonly(self, filename: str, enabled: bool) -> None:
        conn = self.connect()
        try:
            conn.execute(
                "UPDATE queue SET github_readonly = ? WHERE filename = ?",
                (1 if enabled else 0, filename),
            )
            conn.commit()
        finally:
            conn.close()

    def set_queue_step_model(
        self, filename: str, step_key: str, model: str, engine: str = ""
    ) -> None:
        """Set one step's model override; the map is stored as sorted JSON."""
        if not STEP_KEY_RE.fullmatch(step_key):
            raise ValueError(f"Invalid step key: {step_key!r}")
        conn = self.connect()
        try:
            with self._queue_lock:
                row = conn.execute(
                    "SELECT step_models FROM queue WHERE filename = ?", (filename,)
                ).fetchone()
                models = self._decode_step_models(row["step_models"] if row else None)
                if model:
                    models[step_key] = {"model": model, "engine": engine}
                else:
                    models.pop(step_key, None)
                conn.execute(
                    "UPDATE queue SET step_models = ? WHERE filename = ?",
                    (json.dumps(models, sort_keys=True), filename),
                )
                conn.commit()
        finally:
            conn.close()

    def set_queue_step_models(self, filename: str, step_models: dict) -> None:
        """Replace the whole step_models map atomically (keys validated by caller)."""
        with self._queue_lock:
            conn = self.connect()
            try:
                conn.execute(
                    "UPDATE queue SET step_models = ? WHERE filename = ?",
                    (json.dumps(step_models, sort_keys=True), filename),
                )
                conn.commit()
            finally:
                conn.close()

    def set_order(self, filenames: Iterable[str]) -> None:
        with self._queue_lock:
            conn = self.connect()
            try:
                known = {
                    row["filename"]
                    for row in conn.execute("SELECT filename FROM queue").fetchall()
                }
                ordered = [name for name in filenames if name in known]
                # Keep anything the client forgot at the end rather than dropping it.
                for name in sorted(known - set(ordered)):
                    ordered.append(name)
                conn.executemany(
                    "UPDATE queue SET position = ? WHERE filename = ?",
                    [(index, name) for index, name in enumerate(ordered)],
                )
                conn.commit()
            finally:
                conn.close()

    def set_enabled(self, filename: str, enabled: bool) -> None:
        with self._queue_lock:
            conn = self.connect()
            try:
                conn.execute(
                    "UPDATE queue SET enabled = ? WHERE filename = ?",
                    (1 if enabled else 0, filename),
                )
                conn.commit()
            finally:
                conn.close()

    def remove_from_queue(self, filename: str) -> None:
        with self._queue_lock:
            conn = self.connect()
            try:
                conn.execute("DELETE FROM queue WHERE filename = ?", (filename,))
                conn.commit()
            finally:
                conn.close()

    def hide_queue_file(self, runner_id: str, filename: str) -> None:
        """Keep a handoff out of one runner's queue while it stays on disk."""
        rid = str(runner_id or "default")
        with self._queue_lock:
            conn = self.connect()
            try:
                conn.execute(
                    "INSERT OR IGNORE INTO queue_hidden(runner_id, filename) "
                    "VALUES (?, ?)",
                    (rid, filename),
                )
                conn.commit()
            finally:
                conn.close()

    def hidden_queue_filenames(self, runner_id: str) -> set[str]:
        """Filenames explicitly removed from one runner's queue."""
        rid = str(runner_id or "default")
        with self._queue_lock:
            conn = self.connect()
            try:
                rows = conn.execute(
                    "SELECT filename FROM queue_hidden WHERE runner_id = ?", (rid,)
                ).fetchall()
                return {row["filename"] for row in rows}
            finally:
                conn.close()

    def clear_hidden_queue_file(self, filename: str) -> None:
        """Drop exclusions for a filename (used when the file is deleted)."""
        with self._queue_lock:
            conn = self.connect()
            try:
                conn.execute(
                    "DELETE FROM queue_hidden WHERE filename = ?", (filename,)
                )
                conn.commit()
            finally:
                conn.close()

    def enabled_filenames(self) -> list[str]:
        with self._queue_lock:
            conn = self.connect()
            try:
                rows = conn.execute(
                    "SELECT filename FROM queue WHERE enabled = 1 ORDER BY position, filename"
                ).fetchall()
            finally:
                conn.close()
        return [row["filename"] for row in rows]

    def latest_item_by_filename(self) -> dict[str, dict]:
        """Return the most recent run item for each handoff filename.

        Only parent items (``parent_id IS NULL``) are considered, so a child
        step can never become the queue's "last run" badge.
        """
        conn = self.connect()
        try:
            rows = conn.execute(
                "SELECT ri.filename, ri.status, ri.note, ri.finished_at, "
                "       ri.run_id, r.started_at AS run_started_at "
                "FROM run_items ri "
                "JOIN runs r ON r.id = ri.run_id "
                "JOIN (SELECT filename, MAX(id) AS item_id "
                "      FROM run_items WHERE parent_id IS NULL "
                "      GROUP BY filename) latest "
                "  ON latest.item_id = ri.id "
                "WHERE ri.parent_id IS NULL"
            ).fetchall()
        finally:
            conn.close()
        return {
            row["filename"]: {
                "run_id": row["run_id"],
                "status": row["status"],
                "note": row["note"],
                "finished_at": row["finished_at"],
                "started_at": row["run_started_at"],
            }
            for row in rows
        }

