"""Filesystem tools for ``ToolExecutor``: confinement + read/write/edit."""
from __future__ import annotations

import json
import os
import tempfile
from pathlib import Path
from typing import Any, Iterable

from handoff_runner import sandbox
from handoff_runner.agent.tool_helpers import (
    _coerce_line,
    _first_line,
    _format_duration,
    _glob_matches,
    _relative_label,
    _short,
    _unified_diff,
)
from handoff_runner.agent.tool_specs import (
    MAX_LIST_ENTRIES,
    MAX_PATH_LENGTH,
    MAX_READ_BYTES,
    MAX_SEARCH_FILE_BYTES,
    MAX_SEARCH_FILES,
    MAX_SEARCH_MATCHES,
    MAX_WRITE_BYTES,
    SKIP_DIRS,
)
from handoff_runner.agent.tool_validation import ParsedToolCall, ToolCallError, ToolResult
from handoff_runner.values import format_bytes as _format_bytes


class FileOpsMixin:
    """Path confinement plus read/list/search/write/edit file tools."""
    def _emit(
        self,
        kind: str,
        text: str,
        stream: str = "system",
        **fields: Any,
    ) -> None:
        """Report a structured tool line to the runner or the plain log."""
        event: dict[str, Any] = {"kind": kind, "text": text, "stream": stream}
        event.update(fields)
        if self.on_tool_event is not None:
            self.on_tool_event(event)
        else:
            self._log(text, stream)

    def report(self, kind: str, text: str, stream: str = "tool", **fields: Any) -> None:
        """Emit a loop-level tool line (denied, invalid, …)."""
        self._emit(kind, text, stream, **fields)

    def _call_summary(self, parsed: ParsedToolCall) -> str:
        args = parsed.arguments
        mcp_entry = self._mcp_tools().get(parsed.name)
        if mcp_entry is not None:
            try:
                detail = json.dumps(args, ensure_ascii=False)
            except (TypeError, ValueError):
                detail = str(args)
            return _short(
                f"{mcp_entry['source_id']} · {mcp_entry['raw']} · {detail}", 160
            )
        if parsed.name == "run_command":
            return _short(str(args.get("command") or ""), 160)
        if parsed.name == "read_file":
            path = str(args.get("path") or "")
            start, end = args.get("start_line"), args.get("end_line")
            if start is not None or end is not None:
                return f"{path}:{start if start is not None else 1}-{end if end is not None else '…'}"
            return path
        if parsed.name == "search_files":
            query = json.dumps(str(args.get("query") or ""), ensure_ascii=False)
            glob = str(args.get("glob") or "")
            return f"{query} · {glob}" if glob else query
        if parsed.name == "list_dir":
            return str(args.get("path") or ".")
        if parsed.name == "spawn_task":
            return _short(str(args.get("command") or ""), 160)
        if parsed.name in {"task_status", "task_output", "wait_task", "cancel_task"}:
            return str(args.get("task_id") or "")
        return str(args.get("path") or "")

    @classmethod
    def _result_summary(
        cls, parsed: ParsedToolCall, result: ToolResult, elapsed_ms: int
    ) -> str:
        meta = result.metadata or {}
        if result.cancelled:
            return "cancelled"
        if not result.ok:
            detail = str(meta.get("error") or _first_line(result.text) or "failed")
            return f"error · {_short(detail, 140)}"
        parts: list[str] = []
        verb = cls._RESULT_VERBS.get(parsed.name)
        if verb is None and parsed.name.startswith("mcp__"):
            verb = "called"
        if verb:
            parts.append(verb)
        if meta.get("exit_code") is not None:
            parts.append(f"exit {meta['exit_code']}")
        if meta.get("lines") is not None:
            parts.append(f"{meta['lines']} lines")
        if meta.get("entries") is not None:
            parts.append(f"{meta['entries']} entries")
        if meta.get("matches") is not None:
            parts.append(f"{meta['matches']} matches")
        if meta.get("scanned"):
            parts.append(f"{meta['scanned']} files scanned")
        byte_count = meta.get("bytes", result.bytes)
        if byte_count is not None:
            parts.append(_format_bytes(int(byte_count)))
        if meta.get("truncated"):
            parts.append("truncated")
        parts.append(_format_duration(elapsed_ms))
        return " · ".join(part for part in parts if part)

    def _raw_path(self, raw: Any) -> Path:
        if not isinstance(raw, str):
            raise ToolCallError("Path must be a string.")
        text = raw.strip()
        if not text:
            raise ToolCallError("Path must not be empty.")
        if "\x00" in text:
            raise ToolCallError("Path contains a NUL byte.")
        if len(text) > MAX_PATH_LENGTH:
            raise ToolCallError(
                f"Path is too long ({len(text)} characters; limit {MAX_PATH_LENGTH})."
            )
        path = Path(text).expanduser()
        if ".." in path.parts:
            raise ToolCallError("Path must not contain '..'.")
        return path

    def _confine_read(self, raw: Any) -> Path:
        path = self._raw_path(raw)
        if path.is_symlink():
            raise ToolCallError(f"Refusing to follow symlink: {raw}")
        if path.is_absolute():
            candidates = [path]
        else:
            candidates = [self.workdir / path]
            if self.handoff_dir is not None:
                handoff_candidate = self.handoff_dir / path
                if handoff_candidate.exists() or handoff_candidate.is_symlink():
                    candidates.append(handoff_candidate)
        roots = [self.workdir]
        if self.handoff_dir is not None:
            roots.append(self.handoff_dir)
        last_error: Exception | None = None
        first_confined: Path | None = None
        for candidate in candidates:
            try:
                confined = self._confine(candidate, roots, label="Path")
            except sandbox.AccessError as exc:
                last_error = exc
                continue
            if first_confined is None:
                first_confined = confined
            if candidate.exists() or candidate.is_symlink():
                return confined
        if first_confined is not None:
            return first_confined
        if last_error is not None:
            raise last_error
        raise sandbox.AccessError("Path is outside the allowed folder.")

    def _confine_write(self, raw: Any) -> Path:
        path = self._raw_path(raw)
        target = path if path.is_absolute() else self.workdir / path
        if target.is_symlink():
            raise ToolCallError(f"Refusing to follow symlink: {raw}")
        resolved = sandbox.ensure_inside(target, self.workdir, label="Path")
        if self.handoff_dir is not None and sandbox.is_inside(
            resolved, self.handoff_dir
        ):
            raise ToolCallError("The handoff directory is read-only.")
        return resolved

    @staticmethod
    def _confine(path: Path, roots: Iterable[Path], *, label: str) -> Path:
        for root in roots:
            try:
                if sandbox.is_inside(path, root):
                    return sandbox.ensure_inside(path, root, label=label)
            except (OSError, ValueError):
                continue
        raise sandbox.AccessError(f"{label} is outside the allowed folder.")

    # -- file tools -------------------------------------------------------
    def _read_file(
        self,
        path: str,
        start_line: int | None = None,
        end_line: int | None = None,
    ) -> ToolResult:
        target = self._confine_read(path)
        if not target.exists():
            raise ToolCallError(f"No such file: {path}")
        if not target.is_file():
            raise ToolCallError(f"Not a regular file: {path}")
        try:
            size = target.stat().st_size
        except OSError as exc:
            raise ToolCallError(f"Could not stat {path}: {exc}") from exc
        with target.open("rb") as stream:
            raw = stream.read(MAX_READ_BYTES + 1)
        truncated = len(raw) > MAX_READ_BYTES
        text = raw[:MAX_READ_BYTES].decode("utf-8", "replace")
        lines = text.splitlines()

        if start_line is not None or end_line is not None:
            start = _coerce_line(start_line, 1, "start_line")
            end = _coerce_line(end_line, len(lines) or 1, "end_line")
            if start < 1:
                raise ToolCallError("start_line must be at least 1.")
            if end < start:
                raise ToolCallError("end_line must be >= start_line.")
            lines = lines[start - 1 : end]

        result = "\n".join(lines)
        if truncated:
            result += f"\n… [truncated at {MAX_READ_BYTES} bytes]"
        return ToolResult(
            True,
            result,
            bytes=size,
            metadata={
                "path": str(target),
                "lines": len(lines),
                "truncated": truncated,
            },
        )

    def _list_dir(self, path: str) -> ToolResult:
        target = self._confine_read(path or ".")
        if not target.exists():
            raise ToolCallError(f"No such directory: {path}")
        if not target.is_dir():
            raise ToolCallError(f"Not a directory: {path}")
        entries: list[tuple[str, int, str]] = []
        truncated = False
        with os.scandir(target) as iterator:
            for entry in iterator:
                if len(entries) >= MAX_LIST_ENTRIES:
                    truncated = True
                    break
                try:
                    stat = entry.stat(follow_symlinks=False)
                except OSError:
                    continue
                if entry.is_symlink():
                    kind = "l"
                elif entry.is_dir(follow_symlinks=False):
                    kind = "d"
                elif entry.is_file(follow_symlinks=False):
                    kind = "f"
                else:
                    kind = "?"
                entries.append((entry.name, int(stat.st_size), kind))
        entries.sort(key=lambda item: (item[2] != "d", item[0].lower()))
        lines = [f"{kind} {size:>9} {name}" for name, size, kind in entries]
        text = "\n".join(lines)
        if truncated:
            text += f"\n… [truncated at {MAX_LIST_ENTRIES} entries]"
        return ToolResult(
            True,
            text,
            bytes=sum(size for _name, size, _kind in entries),
            metadata={
                "path": str(target),
                "entries": len(entries),
                "truncated": truncated,
            },
        )

    def _search_files(self, query: str, glob: str | None = None) -> ToolResult:
        if not query:
            raise ToolCallError("Search query must not be empty.")
        needle = query.lower()
        matches: list[str] = []
        scanned = 0
        truncated = False
        root = self.workdir
        for directory, dirnames, filenames in os.walk(root, followlinks=False):
            dirnames[:] = sorted(
                name
                for name in dirnames
                if name not in SKIP_DIRS
                and not (Path(directory) / name).is_symlink()
            )
            for filename in sorted(filenames):
                if scanned >= MAX_SEARCH_FILES:
                    truncated = True
                    break
                candidate = Path(directory) / filename
                if candidate.is_symlink():
                    continue
                try:
                    relative = candidate.relative_to(root)
                except ValueError:
                    continue
                if glob and not _glob_matches(relative, glob):
                    continue
                try:
                    if candidate.stat().st_size > MAX_SEARCH_FILE_BYTES:
                        continue
                    text = candidate.read_text(encoding="utf-8", errors="replace")
                except OSError:
                    continue
                scanned += 1
                for number, line in enumerate(text.splitlines(), 1):
                    if needle in line.lower():
                        matches.append(
                            f"{relative.as_posix()}:{number}: {line.strip()[:300]}"
                        )
                        if len(matches) >= MAX_SEARCH_MATCHES:
                            truncated = True
                            break
                if len(matches) >= MAX_SEARCH_MATCHES:
                    break
            if truncated or len(matches) >= MAX_SEARCH_MATCHES:
                break
        if not matches:
            return ToolResult(
                True,
                f"No matches for {query!r}.",
                metadata={"matches": 0, "scanned": scanned},
            )
        text = "\n".join(matches)
        if truncated:
            text += f"\n… [truncated at {MAX_SEARCH_MATCHES} matches]"
        return ToolResult(
            True,
            text,
            metadata={
                "matches": len(matches),
                "scanned": scanned,
                "truncated": truncated,
            },
        )

    def _write_file(self, path: str, content: str) -> ToolResult:
        if self.read_only:
            raise ToolCallError("write_file is not available in read-only mode.")
        target = self._confine_write(path)
        if target.exists() and target.is_dir():
            raise ToolCallError(f"Not a file: {path}")
        data = content.encode("utf-8")
        if len(data) > MAX_WRITE_BYTES:
            raise ToolCallError(
                f"Content is too large ({len(data)} bytes; limit {MAX_WRITE_BYTES})."
            )
        existed = target.exists()
        self._atomic_write(target, content)
        relative = _relative_label(target, self.workdir)
        return ToolResult(
            True,
            f"Wrote {len(data)} bytes to {relative}.",
            bytes=len(data),
            metadata={
                "path": str(target),
                "created": not existed,
                "bytes": len(data),
            },
        )

    def _edit_file(self, path: str, old_text: str, new_text: str) -> ToolResult:
        if self.read_only:
            raise ToolCallError("edit_file is not available in read-only mode.")
        if not old_text:
            raise ToolCallError("old_text must not be empty.")
        target = self._confine_write(path)
        if not target.exists():
            raise ToolCallError(f"No such file: {path}")
        if not target.is_file():
            raise ToolCallError(f"Not a regular file: {path}")
        raw = target.read_bytes()
        if len(raw) > MAX_WRITE_BYTES:
            raise ToolCallError(
                f"File is too large to edit ({len(raw)} bytes; limit {MAX_WRITE_BYTES})."
            )
        text = raw.decode("utf-8", "replace")
        count = text.count(old_text)
        if count == 0:
            raise ToolCallError(f"old_text was not found in {path}.")
        if count > 1:
            raise ToolCallError(
                f"old_text appears {count} times in {path}; make it unique."
            )
        updated = text.replace(old_text, new_text, 1)
        data = updated.encode("utf-8")
        if len(data) > MAX_WRITE_BYTES:
            raise ToolCallError(
                f"Edited file would be too large ({len(data)} bytes; "
                f"limit {MAX_WRITE_BYTES})."
            )
        self._atomic_write(target, updated)
        relative = _relative_label(target, self.workdir)
        diff = _unified_diff(text, updated, relative)
        if self.detail != "quiet":
            for line in diff.splitlines():
                self._emit(
                    "tool_diff",
                    line,
                    name="edit_file",
                    path=relative,
                )
        return ToolResult(
            True,
            f"Edited {relative} ({len(old_text)} → {len(new_text)} chars).",
            bytes=len(data),
            metadata={
                "path": str(target),
                "bytes": len(data),
                "diff": diff,
            },
        )

    def _atomic_write(self, target: Path, text: str) -> None:
        parent = target.parent
        try:
            parent.mkdir(parents=True, exist_ok=True)
        except OSError as exc:
            raise ToolCallError(f"Could not create parent directory: {exc}") from exc
        # A symlinked parent could have appeared after the initial confinement.
        if not sandbox.is_inside(parent, self.workdir):
            raise ToolCallError("Parent directory resolves outside the working directory.")
        handle, temporary = tempfile.mkstemp(
            prefix=f".{target.name}.", suffix=".tmp", dir=str(parent)
        )
        try:
            with os.fdopen(handle, "w", encoding="utf-8", newline="") as stream:
                stream.write(text)
                stream.flush()
                os.fsync(stream.fileno())
            os.replace(temporary, target)
        finally:
            try:
                if os.path.exists(temporary):
                    os.unlink(temporary)
            except OSError:
                pass

