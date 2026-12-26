"""Shared small-value helpers used across the core and built-in plugins.

Stdlib-only on purpose: every module (and plugin) can import these without
creating import cycles. The semantics here were consolidated from identical
copies that previously lived in ``alerts``, ``store``, ``diagnostics``,
``plugin_registry``, ``performance.collector``, ``task_import``, ``runner``,
and ``agent.tools``. Helpers whose local variants genuinely differed
(timezone handling, clamping, slug fallback) are unified behind explicit
parameters instead of being silently merged.
"""
from __future__ import annotations

import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

_TRUTHY_VALUES = frozenset({"1", "true", "on", "yes"})

_SLUG_RE = re.compile(r"[^A-Za-z0-9._-]+")


def truthy(value: Any) -> bool:
    """Interpret a settings string as a boolean ('1'/'true'/'on'/'yes')."""
    return str(value).strip().lower() in _TRUTHY_VALUES


def number(value: Any, default: float) -> float:
    """Coerce ``value`` to float, falling back to ``default``."""
    try:
        return float(value)
    except (TypeError, ValueError):
        return default


def clamped_number(value: Any, default: float, low: float, high: float) -> float:
    """Coerce to float (or ``default``) and clamp into ``[low, high]``."""
    try:
        parsed = float(value)
    except (TypeError, ValueError):
        return default
    return max(low, min(high, parsed))


def slugify(value: Any, limit: int = 60, *, fallback: str = "task", use_stem: bool = False) -> str:
    """Slugify a filename/title: non-word runs become '-', edges trimmed.

    ``use_stem`` drops any directory/extension first (runner handoff names);
    ``fallback`` is used when nothing slug-safe remains.
    """
    text = Path(str(value or "")).stem if use_stem else str(value or "")
    slug = _SLUG_RE.sub("-", text).strip("._-")
    return (slug or fallback)[:limit]


def format_bytes(value: int | float) -> str:
    """Human-readable byte count (B is whole, larger units one decimal)."""
    amount = float(value)
    for unit in ("B", "KB", "MB", "GB", "TB"):
        if amount < 1024 or unit == "TB":
            return f"{amount:.0f} {unit}" if unit == "B" else f"{amount:.1f} {unit}"
        amount /= 1024
    return f"{amount:.1f} TB"  # unreachable; keeps type checkers happy


def now_iso_utc() -> str:
    """Current UTC time as an ISO-8601 string (seconds precision)."""
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def now_iso_local() -> str:
    """Current local time as an ISO-8601 string (seconds precision)."""
    return datetime.now().astimezone().isoformat(timespec="seconds")
