"""Pure helpers for the runner: line cleaning, secret redaction, path/slug
utilities, and sandbox-option parsing.

Extracted from ``handoff_runner.runner`` so the execution mixin and the log
writer can share them without importing the manager module (which would be
circular). ``runner.py`` re-exports these names, so existing imports from
``handoff_runner.runner`` keep working.
"""
from __future__ import annotations

import os
import re
import shlex
from pathlib import Path
from typing import Any

from handoff_runner import config
from handoff_runner.values import slugify

try:
    import pty
except ImportError:  # Windows has no pty/termios; PTY output stays off
    pty = None  # type: ignore[assignment]

ANSI_RE = re.compile(
    r"\x1b(?:\[[0-?]*[ -/]*[@-~]|\][^\x07]*(?:\x07|\x1b\\)|[@-Z\\-_])"
)
MAX_LINE_LENGTH = 4000


MAX_MODEL_LENGTH = 200

ENGINE_LABELS = {
    "preview": "Preview",
    "opencode": "OpenCode",
    "cli": "Custom CLI",
    "local": "Local llama.cpp",
    "api": "Local API",
}


class RunnerError(RuntimeError):
    """Raised when a run cannot be started or configured."""


class RunnerConflict(RunnerError):
    """A run or backup restore already holds the workdir operation gate."""

def _clean_line(text: str) -> str:
    text = ANSI_RE.sub("", text).replace("\x00", "")
    if len(text) > MAX_LINE_LENGTH:
        text = text[:MAX_LINE_LENGTH] + " …"
    return text


def _clean_pty_line(text: str) -> str:
    """Collapse PTY CRLF endings and carriage-return redraws."""
    text = text.rstrip("\r")
    if "\r" in text:
        text = text.rsplit("\r", 1)[-1]
    return text


_ENV_ASSIGN = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*=")


def _slug(name: str) -> str:
    return slugify(name, fallback="handoff", use_stem=True)


def _unique_path(directory: Path, filename: str) -> Path:
    candidate = directory / filename
    if not candidate.exists() and not candidate.is_symlink():
        return candidate
    stem = Path(filename).stem
    suffix = Path(filename).suffix or ".md"
    for index in range(2, 1000):
        candidate = directory / f"{stem}-{index}{suffix}"
        if not candidate.exists() and not candidate.is_symlink():
            return candidate
    raise OSError("Could not find a free filename for the planned handoff.")


def _substep_prompt_path(run_id: int, item_id: int) -> Path:
    """Return the app-owned prompt file for one child step of a run."""
    return config.DATA_DIR / "substeps" / f"run-{run_id}" / f"item-{item_id}.md"


def _write_private_text(path: Path, text: str) -> None:
    """Write UTF-8 text as owner-only, refusing to follow a symlink."""
    flags = os.O_WRONLY | os.O_CREAT | os.O_TRUNC
    if hasattr(os, "O_NOFOLLOW"):
        flags |= os.O_NOFOLLOW
    fd = os.open(path, flags, 0o600)
    try:
        if hasattr(os, "fchmod"):
            os.fchmod(fd, 0o600)
        with os.fdopen(fd, "w", encoding="utf-8", newline="") as handle:
            fd = -1  # the file object now owns the descriptor
            handle.write(text)
    finally:
        if fd >= 0:
            try:
                os.close(fd)
            except OSError:
                pass


# Environment variables a coding agent legitimately needs. The policy itself
# lives in ``handoff_runner.envpolicy`` (imported above and re-exported here)
# so helper subprocesses outside the runner — opencode model listings, the
# llama.cpp server, the installer — can share the same filtering.


REDACTED = "••••••"


def _collect_secrets(options: dict[str, Any], registry: Any) -> tuple[str, ...]:
    """Collect secret values that must never reach logs or history."""
    values: set[str] = set()
    api_key = str(options.get("api_key") or "").strip()
    if api_key:
        values.add(api_key)
    plugin_config = options.get("plugin_config") or {}
    if registry is not None and isinstance(plugin_config, dict):
        for key in registry.secret_keys():
            parts = str(key).split(".")
            if len(parts) < 3 or parts[0] != "plugin":
                continue
            plugin_id, field = parts[1], ".".join(parts[2:])
            raw = str((plugin_config.get(plugin_id) or {}).get(field) or "").strip()
            if raw:
                values.add(raw)
                # Secret KEY=VALUE blocks (stdio env or extra headers) hide one
                # credential per line; redact the values, and the token part of
                # Authorization-style values, not only the whole block.
                if re.search(r"(?m)^[A-Za-z][A-Za-z0-9_.-]*=", raw):
                    for line in raw.splitlines():
                        _name, separator, value = line.partition("=")
                        value = value.strip()
                        if not separator or not value:
                            continue
                        values.add(value)
                        scheme, _, token = value.partition(" ")
                        if scheme.lower() in {"bearer", "basic", "token"} and token.strip():
                            values.add(token.strip())
    # Longest first so a secret that contains another is fully masked.
    return tuple(sorted(values, key=len, reverse=True))


def _redact(text: str, secrets: tuple[str, ...]) -> str:
    if text:
        # Generic token-like substrings (SEC-11): even when the exact secret
        # value is unknown (e.g. a token baked into a command template), a
        # token-shaped value in a stored label must not reach run history.
        # Keep this conservative: long base64/hex blobs and known prefixes.
        text = re.sub(
            r"(?i)\b(ghp_[A-Za-z0-9]{8,}|gho_[A-Za-z0-9]{8,}|github_pat_[A-Za-z0-9_]{8,}|"
            r"xox[baprs]-[A-Za-z0-9-]{8,}|sk-[A-Za-z0-9]{8,}|"
            r"Bearer\s+[A-Za-z0-9\-._~+/=]{8,})",
            REDACTED,
            text,
        )
        text = re.sub(
            r"(?i)(api[_-]?key|token|secret|password)(\s*[:=]\s*)([A-Za-z0-9\-._~+/=]{8,})",
            lambda m: f"{m.group(1)}{m.group(2)}{REDACTED}",
            text,
        )
    if not secrets or not text:
        return text
    for secret in secrets:
        if len(secret) >= 4 and secret in text:
            text = text.replace(secret, REDACTED)
    return text


def _llama_log_settings(settings: dict[str, Any]) -> tuple[bool, int]:
    """Return (always enabled, per-run line cap) for llama.cpp history capture.

    llama-server output is always persisted with the active run; hiding the
    Live output log window is a display preference only. Older installs may
    still have a ``llama_log_history`` toggle stored, which is ignored.
    """
    try:
        cap = int(str(settings.get("llama_log_max_lines") or 5000))
    except (TypeError, ValueError):
        cap = 5000
    # The settings API enforces these bounds, but imported or migrated values
    # can bypass it: never let a stored value disable capture or blow up the
    # per-run history.
    return True, max(100, min(cap, 100_000))


def _tool_name(command: str) -> str:
    """Best-effort name of the program a shell command will launch."""
    try:
        tokens = shlex.split(command)
    except ValueError:
        return ""
    for token in tokens:
        if _ENV_ASSIGN.match(token):
            continue
        return Path(token).name
    return ""


def _sandbox_enabled(value: Any) -> bool:
    """Is confinement on? Fail-closed: only explicit falsy values turn it off.

    ``bool("0")`` is True, so a naive truthiness check would confine when the
    setting holds the string "0" — safe but wrong — and worse, a naive
    allowlist check would *unconfine* on any unknown string. Unknown values
    keep confinement on; only 0/false/no/off/blank turn it off.
    """
    if isinstance(value, bool):
        return value
    if value is None:
        return True
    text = str(value).strip().lower()
    if text in {"0", "false", "no", "off", "none", ""}:
        return False
    return True


def _int_option(value: Any) -> int:
    try:
        return max(0, int(float(str(value).strip() or "0")))
    except (TypeError, ValueError, OverflowError):
        return 0
