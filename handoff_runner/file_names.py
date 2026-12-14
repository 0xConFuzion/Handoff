"""Safe handoff filename helpers shared by the app and the importer service."""
from __future__ import annotations

import errno
import os
import re
import tempfile
from pathlib import Path

from handoff_runner.permissions import clamp_mode


def sanitize_filename(name: str) -> str:
    name = Path(str(name or "")).name.strip()
    name = re.sub(r"[^A-Za-z0-9 ._()-]+", "-", name)
    name = re.sub(r"-{2,}", "-", name).strip(" .-")
    if not name:
        name = "handoff"
    if not name.lower().endswith(".md"):
        name += ".md"
    stem = Path(name).stem[:80]
    return stem + ".md"


def _confined(directory: Path, leaf: str) -> Path:
    """Join *leaf* onto the resolved *directory*, refusing any escape.

    ``sanitize_filename`` already strips directory components, so this never
    fires today; it is a second barrier so a future edit to the sanitizer
    cannot silently turn this writer into a path traversal.
    """
    candidate = directory / leaf
    if candidate.parent != directory:
        raise RuntimeError(f"Refusing to publish outside the handoff folder: {leaf!r}")
    return candidate


def write_text_unique(
    directory: Path,
    filename: str,
    content: str,
    *,
    encoding: str = "utf-8",
    mode: int = 0o600,
) -> Path:
    """Create a new file without ever replacing or following an existing path.

    A naming helper alone is not enough; two writers can still race for the
    same free name. This function uses ``O_CREAT | O_EXCL`` (and ``O_NOFOLLOW``
    where available) so the loser gets ``FileExistsError`` and tries the next
    suffix instead of clobbering a file or following a symlink.

    Files default to owner-only: handoff content routinely carries API keys
    and private notes, and the app already keeps its data directory and
    databases owner-only.
    """
    # The directory is chosen by the server (for example the configured
    # handoff folder), so it may legitimately live anywhere on disk. The
    # untrusted part is the filename: ``sanitize_filename`` strips every
    # directory component, which keeps the published path inside
    # ``directory`` even when a caller passes ``../../etc/cron.d/x``.
    directory = Path(directory).resolve()
    sanitized_filename = sanitize_filename(filename)
    base = Path(sanitized_filename)
    stem = base.stem
    suffix = base.suffix or ".md"
    descriptor, temporary = tempfile.mkstemp(
        prefix=f".{stem}-",
        suffix=".tmp",
        dir=directory,
    )
    temporary = Path(temporary)
    try:
        clamped_mode = clamp_mode(mode, is_dir=False)
        os.fchmod(descriptor, clamped_mode)
        with os.fdopen(descriptor, "w", encoding=encoding, newline="\n") as handle:
            handle.write(content)
            handle.flush()
            os.fsync(handle.fileno())
        for index in range(1, 1000):
            leaf = sanitized_filename if index == 1 else f"{stem} ({index}){suffix}"
            candidate = _confined(directory, leaf)
            resolved = (directory / leaf).resolve()
            if resolved != directory and directory not in resolved.parents:
                # A planted symlink (or symlinked parent) would take this
                # name outside the folder. Treat it like a collision and try
                # the next suffix instead of following it or failing.
                continue
            try:
                # link() is an atomic no-replace publish. The .tmp file is not
                # discovered as a handoff, so readers never see partial content.
                os.link(temporary, candidate)
            except FileExistsError:
                continue
            except OSError as exc:
                if exc.errno in {errno.EPERM, errno.EOPNOTSUPP, errno.EXDEV}:
                    # Hard links are unavailable on some filesystems. Fall back
                    # to exclusive creation and remove the temporary file.
                    flags = os.O_WRONLY | os.O_CREAT | os.O_EXCL
                    if hasattr(os, "O_NOFOLLOW"):
                        flags |= os.O_NOFOLLOW
                    try:
                        final_fd = os.open(candidate, flags, mode)
                    except FileExistsError:
                        continue
                    except OSError as open_exc:
                        if open_exc.errno != getattr(errno, "ELOOP", None):
                            raise
                        # A symlink appeared (or was planted) at the candidate:
                        # never follow it, try the next suffix instead.
                        continue
                    try:
                        with os.fdopen(final_fd, "w", encoding=encoding, newline="\n") as handle:
                            handle.write(content)
                            handle.flush()
                            os.fsync(handle.fileno())
                    except Exception:
                        try:
                            candidate.unlink()
                        except OSError:
                            pass
                        raise
                    return candidate
                raise
            return candidate
        raise RuntimeError("Could not find a free filename.")
    finally:
        try:
            temporary.unlink(missing_ok=True)
        except OSError:
            pass
