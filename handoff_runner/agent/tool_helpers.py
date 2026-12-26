"""Small text/path helpers shared by the tool executor mixins."""
from __future__ import annotations

import fnmatch
from pathlib import Path
from typing import Any, Callable

from handoff_runner.agent.tool_validation import ToolCallError


def _call_with_supported_kwargs(function: Callable[..., Any], kwargs: dict[str, Any]) -> Any:
    """Call *function* with the subset of keyword arguments it accepts."""
    import inspect

    try:
        signature = inspect.signature(function)
    except (TypeError, ValueError):
        return function(**kwargs)
    parameters = signature.parameters
    if any(p.kind is inspect.Parameter.VAR_KEYWORD for p in parameters.values()):
        return function(**kwargs)
    filtered = {key: value for key, value in kwargs.items() if key in parameters}
    return function(**filtered)


def _coerce_line(value: Any, default: int, label: str) -> int:
    if value is None:
        return default
    try:
        return int(value)
    except (TypeError, ValueError) as exc:
        raise ToolCallError(f"{label} must be an integer.") from exc


def _glob_matches(relative: Path, pattern: str) -> bool:
    text = relative.as_posix()
    if fnmatch.fnmatch(text, pattern):
        return True
    if "/" not in pattern and fnmatch.fnmatch(relative.name, pattern):
        return True
    try:
        return relative.match(pattern)
    except (ValueError, TypeError):
        return False


def _relative_label(path: Path, root: Path) -> str:
    try:
        return path.relative_to(root).as_posix()
    except ValueError:
        return str(path)


def _cap_text(text: str, limit: int) -> str:
    if limit <= 0 or len(text) <= limit:
        return text
    return text[:limit] + f"\n… [truncated at {limit} characters]"


def _join_note_and_output(
    note: str | None, output: str, exit_code: int | None
) -> str:
    parts: list[str] = []
    if note:
        parts.append(note)
    elif exit_code is not None:
        parts.append(f"Exited with code {exit_code}")
    if output:
        parts.append(output)
    return "\n".join(parts) if parts else "Command failed."


def _short(text: str, limit: int) -> str:
    text = " ".join(str(text).split())
    return text if len(text) <= limit else text[: limit - 1] + "…"


def _first_line(text: str) -> str:
    return str(text or "").strip().splitlines()[0] if str(text or "").strip() else ""


def _format_duration(ms: int) -> str:
    return f"{ms} ms" if ms < 1000 else f"{ms / 1000:.1f} s"


def _unified_diff(before: str, after: str, label: str) -> str:
    import difflib

    diff = list(
        difflib.unified_diff(
            before.splitlines(),
            after.splitlines(),
            fromfile=f"a/{label}",
            tofile=f"b/{label}",
            lineterm="",
        )
    )
    if len(diff) > 400:
        diff = diff[:400] + ["… [diff truncated]"]
    return "\n".join(diff)
