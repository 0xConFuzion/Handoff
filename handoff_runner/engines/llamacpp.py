"""Managed llama.cpp server: local model loading, health, and streaming chat."""
from __future__ import annotations

import json
import logging
import os
import re
import shlex
import socket
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.request
from collections import deque
from pathlib import Path
from typing import Any, Callable

from handoff_runner.agent.chat import ChatResult, StreamAssembler
from handoff_runner.agent.timing import TurnTimer
from handoff_runner.envpolicy import allowlisted_environ
from handoff_runner.store import now_iso
from handoff_runner.tasks import (
    kill_process_group,
    process_group_id,
    windows_creation_flags,
)

LOGGER = logging.getLogger(__name__)

ANSI_RE = re.compile(
    r"\x1b(?:\[[0-?]*[ -/]*[@-~]|\][^\x07]*(?:\x07|\x1b\\)|[@-Z\\-_])"
)


# Flags the app owns: extra args must not be able to rebind the server to a
# public interface, change the port, set an API key, or enable a web UI.
BLOCKED_EXTRA_FLAGS = {    "--host", "-h",
    "--port", "-p",
    "--api-key", "--api-key-file",
    "--webui", "--no-webui", "--webui-port",
    "--path",
    "--log-file",
}


def validate_extra_args(tokens: list[str]) -> list[str]:
    """Return the blocked flags found in *tokens* (empty when all are fine)."""
    found: list[str] = []
    for token in tokens:
        flag = token.split("=", 1)[0]
        if flag in BLOCKED_EXTRA_FLAGS and flag not in found:
            found.append(flag)
    return found


class LlamaError(RuntimeError):
    """A model could not be loaded or the server failed."""


class LlamaCancelled(LlamaError):
    """The user stopped the run while the model was starting/inferring."""


class _ServerExited(RuntimeError):
    """The server process exited while loading, possibly retryable."""


def check_port_bindable(port: int) -> None:
    """Fail fast when llama-server could not bind *port* on loopback.

    A dead server that logs ``couldn't bind HTTP server socket`` with
    nothing listening is otherwise a mystery (Windows Hyper-V/WSL excluded
    port ranges and antivirus hooks both fail the bind with the port
    apparently free).  Probing the bind first turns it into an actionable
    error; callers either move to the next bindable port
    (:func:`resolve_server_port`) or surface the message, instead of
    retrying a port the OS will never grant.
    """
    probe = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        probe.bind(("127.0.0.1", port))
    except OSError as exc:
        if exc.errno in (13, 10013):  # EACCES / WSAEACCES
            raise LlamaError(
                f"Port {port} cannot be bound on this machine even though "
                "nothing is listening on it. On Windows this is usually a "
                "Hyper-V/WSL excluded port range (check with "
                "`netsh interface ipv4 show excludedportrange protocol=tcp`) "
                "or antivirus intercepting the bind; on Linux it is usually "
                "a privileged port (<1024). Set another Port in Settings "
                "and retry."
            ) from exc
        if exc.errno in (48, 98, 10048):  # EADDRINUSE / WSAEADDRINUSE
            raise LlamaError(
                f"Port {port} is already in use by another process. Stop it "
                "or set another Port in Settings and retry."
            ) from exc
        raise LlamaError(
            f"Port {port} cannot be bound on this machine: {exc}. Set "
            "another Port in Settings and retry."
        ) from exc
    finally:
        probe.close()


def _port_bindable(port: int) -> bool:
    """True when a loopback bind of *port* succeeds right now."""
    try:
        check_port_bindable(port)
    except LlamaError:
        return False
    return True


def resolve_server_port(start: int, *, tries: int = 100) -> int:
    """Return *start* or the next bindable loopback port after it.

    Blocked ports (Hyper-V/WSL exclusions, antivirus hooks, or a genuinely
    busy port) are skipped instead of failing the start: the server must
    come up with everything on.  Raises :class:`LlamaError` only when a
    whole range refuses to bind, which points at box-wide interception.
    """
    if _port_bindable(start):
        return start
    port = start + 1
    for _ in range(max(0, tries - 1)):
        if _port_bindable(port):
            return port
        port += 1
    raise LlamaError(
        f"Could not bind any port from {start} to {port - 1} on this machine, "
        "even though nothing is listening on them. Something is intercepting "
        "every bind (usually antivirus network filtering): allowlist "
        "llama-server in it, or pick a Port in Settings outside the blocked "
        "range. On Windows, "
        "`netsh interface ipv4 show excludedportrange protocol=tcp` shows "
        "the Hyper-V/WSL reservations."
    )


def _bind_failure_guidance(port: int) -> str:
    """Explain a server bind failure using the port's *current* state.

    The preflight check passed moments ago, so a re-probe now separates
    the cases: taken since (a lost race — just retry), refused again
    (OS-level reservation/hook), or still free.  The last one is the
    telling case — the OS grants the port to this app but not to the
    server process, i.e. per-process blocking — and no port change will
    help, so say that instead of sending the operator port-hunting.
    """
    probe = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    try:
        probe.bind(("127.0.0.1", port))
    except OSError as exc:
        if exc.errno in (48, 98, 10048):  # EADDRINUSE / WSAEADDRINUSE
            return (
                f" Port {port} was taken between the check and the launch. "
                "Just retry; if it persists, set another Port in Settings."
            )
        return (
            f" Port {port} cannot be bound on this machine even though "
            "nothing was listening when checked. On Windows this is usually "
            "a Hyper-V/WSL excluded port range (check with "
            "`netsh interface ipv4 show excludedportrange protocol=tcp`) "
            "or antivirus intercepting the bind; on Linux it is usually a "
            "privileged port (<1024). Set another Port in Settings and retry."
        )
    finally:
        probe.close()
    products: list[str] = []
    try:
        from handoff_runner import winsecurity

        products = winsecurity.windows_security_products()
    except Exception:  # noqa: BLE001 - diagnostics must not break the error
        products = []
    if products:
        return (
            f" Port {port} binds fine from the app, but llama-server itself "
            "was refused it seconds later. That split — same port, same "
            "machine, different processes — means something is blocking the "
            "server process specifically. This machine reports these "
            f"security products: {', '.join(products)}. Allowlist "
            "llama-server.exe in each of them (that keeps every protection "
            "on — nothing needs to be turned off). Changing ports will not "
            "help: the port itself is fine."
        )
    return (
        f" Port {port} binds fine from the app, but llama-server itself was "
        "refused it seconds later. That split — same port, same machine, "
        "different processes — means something is blocking the server "
        "process specifically (usually antivirus/EDR network filtering on "
        "an unsigned binary). Changing ports will not help: allowlist "
        "llama-server in your antivirus instead (no need to turn anything "
        "off). Check Windows Security → Protection history for a blocked "
        "llama-server entry to confirm."
    )


# Bounds for the model scan: a hostile or huge tree must not hang the app.
MAX_SCAN_DEPTH = 8
MAX_SCAN_ENTRIES = 20000
MAX_SCAN_MODELS = 500


def _is_enabled(value: Any, default: bool) -> bool:
    """Interpret a settings-style flag (bool, "1"/"0", "on"/"off", ...) liberally."""
    if value is None or (isinstance(value, str) and not value.strip()):
        return default
    if isinstance(value, bool):
        return value
    if isinstance(value, (int, float)):
        return bool(value)
    return str(value).strip().lower() in {"1", "true", "on", "yes"}


def _positive_int(config: dict, key: str) -> int:
    try:
        number = int(str(config.get(key) or "0").strip() or "0")
    except (TypeError, ValueError) as exc:
        raise LlamaError(f"{key} must be a number.") from exc
    return number if number > 0 else 0


def build_server_args(
    config: dict, *, jinja: bool = False, require_files: bool = True
) -> tuple[list[str], Path, Path, int, list[str]]:
    """Build the ``llama-server`` argv for *config*.

    Returns ``(args, binary_path, model_path, port, skipped)``, where
    *skipped* names the first-class flags this build does not support.
    ``config["capabilities"]`` may hold a :class:`ServerCapabilities`;
    ``None`` (the default) means unknown, in which case every flag passes
    through.  Every tuning option follows the same rule: the unset/default
    value omits the flag entirely so older server builds keep working.
    Raises :class:`LlamaError` for values that can never launch (missing
    binary/model, bad numbers, blocked or unsupported extra flags).

    Pass ``require_files=False`` to build the same argv for display when the
    configured binary/model files are not present yet (command previews).
    """
    binary = str(config.get("binary") or "").strip()
    if not binary:
        raise LlamaError(
            "llama-server was not found. Set the binary path in Settings or "
            "install llama.cpp first."
        )
    binary_path = Path(binary).expanduser()
    if require_files and not binary_path.is_file():
        raise LlamaError(f"llama-server not found at: {binary_path}")

    model = str(config.get("model_path") or "").strip()
    if not model:
        raise LlamaError("Choose a GGUF model file in Settings.")
    model_path = Path(model).expanduser()
    if require_files and not model_path.is_file():
        raise LlamaError(f"Model file not found: {model_path}")

    try:
        port = int(config.get("port") or 8090)
        ctx = int(config.get("ctx") or 0)
    except (TypeError, ValueError) as exc:
        raise LlamaError("Port and context size must be numbers.") from exc

    caps = config.get("capabilities")
    skipped: list[str] = []

    args = [
        str(binary_path),
        "-m",
        str(model_path),
        "--host",
        "127.0.0.1",
        "--port",
        str(port),
        "--alias",
        "handoff-local",
    ]
    # /metrics is opt-in on llama-server; token, request, KV-cache and
    # performance telemetry rely on it. Older builds without the flag still
    # run and fall back to the always-on /slots endpoint.
    if caps is None or caps.supports("--metrics"):
        args += ["--metrics"]
    if caps is not None and caps.supports("--no-ui"):
        args += ["--no-ui"]
    else:
        # Older builds only know the deprecated spelling.
        args += ["--no-webui"]
    if ctx > 0:
        args += ["-c", str(ctx)]

    def want(description: str, *aliases: str) -> bool:
        if caps is None or caps.supports(*aliases):
            return True
        if description not in skipped:
            skipped.append(description)
        return False

    gpu_layers = str(config.get("gpu_layers") or "").strip()
    if gpu_layers and gpu_layers.lower() != "auto":
        args += ["-ngl", gpu_layers]
    threads = str(config.get("threads") or "").strip()
    if threads:
        args += ["-t", threads]
    flash = str(config.get("flash_attn") or "auto").strip().lower()
    if flash in ("on", "off") and want("--flash-attn", "-fa", "--flash-attn"):
        if caps is None or caps.takes_value("--flash-attn"):
            args += ["-fa", flash]
        elif flash == "on":
            # Old builds take a bare boolean flag.
            args += ["--flash-attn"]
    kv_k = str(config.get("kv_type_k") or "default").strip().lower()
    if kv_k and kv_k != "default" and want("--cache-type-k", "-ctk", "--cache-type-k"):
        args += ["-ctk", kv_k]
    kv_v = str(config.get("kv_type_v") or "default").strip().lower()
    if kv_v and kv_v != "default" and want("--cache-type-v", "-ctv", "--cache-type-v"):
        args += ["-ctv", kv_v]
    batch = _positive_int(config, "batch_size")
    if batch and want("--batch-size", "-b", "--batch-size"):
        args += ["-b", str(batch)]
    ubatch = _positive_int(config, "ubatch_size")
    if ubatch and want("--ubatch-size", "-ub", "--ubatch-size"):
        args += ["-ub", str(ubatch)]
    parallel = _positive_int(config, "parallel")
    if parallel and want("--parallel", "-np", "--parallel"):
        args += ["-np", str(parallel)]
    extra = str(config.get("extra_args") or "").strip()
    parsed_extra: list[str] = []
    if extra:
        try:
            parsed_extra = shlex.split(extra)
        except ValueError as exc:
            raise LlamaError(f"Could not parse extra llama.cpp arguments: {exc}") from exc
        blocked = validate_extra_args(parsed_extra)
        if blocked:
            raise LlamaError(
                "These extra arguments are not allowed: "
                + ", ".join(blocked)
                + ". The app controls the host, port, API key, and web UI."
            )
    extra_flags = {token.split("=", 1)[0] for token in parsed_extra}
    if jinja and "--jinja" not in extra_flags:
        if caps is not None and not caps.supports("--jinja"):
            raise LlamaError(
                "This llama-server build does not support --jinja. "
                "Set Jinja templates to off or auto, or upgrade llama.cpp."
            )
        args += ["--jinja"]
    reasoning = str(config.get("reasoning") or "auto").strip().lower()
    if reasoning not in {"auto", "on", "off"}:
        raise LlamaError("reasoning must be auto, on, or off.")
    if reasoning != "auto" and want("--reasoning", "--reasoning", "-rea"):
        args += ["--reasoning", reasoning]

    effort = str(config.get("reasoning_effort") or "default").strip().lower()
    if effort not in {"default", "minimal", "low", "medium", "high", "xhigh", "max"}:
        raise LlamaError(
            "reasoning_effort must be one of: default, minimal, low, medium, high, xhigh, max."
        )
    if effort != "default" and want("--reasoning-effort", "--reasoning-effort"):
        args += ["--reasoning-effort", effort]

    raw_budget = config.get("reasoning_budget")
    if raw_budget is not None and str(raw_budget).strip() != "":
        try:
            budget = int(str(raw_budget).strip())
        except (TypeError, ValueError) as exc:
            raise LlamaError("reasoning_budget must be an integer.") from exc
        if budget < -1:
            raise LlamaError(
                "reasoning_budget must be -1 (unrestricted) or a non-negative token count."
            )
        if budget != -1 and want("--reasoning-budget", "--reasoning-budget"):
            args += ["--reasoning-budget", str(budget)]

    reasoning_format = str(config.get("reasoning_format") or "auto").strip().lower()
    if reasoning_format not in {"auto", "none", "deepseek", "deepseek-legacy"}:
        raise LlamaError(
            "reasoning_format must be one of: auto, none, deepseek, deepseek-legacy."
        )
    if reasoning_format != "auto" and want("--reasoning-format", "--reasoning-format"):
        args += ["--reasoning-format", reasoning_format]

    mmap_on = _is_enabled(config.get("mmap"), True)
    mlock_on = _is_enabled(config.get("mlock"), False)
    if caps is not None and caps.supports("--load-mode"):
        # Newer builds fold mmap/mlock into --load-mode.
        if not mmap_on:
            args += ["--load-mode", "none"]
        elif mlock_on:
            args += ["--load-mode", "mmap+mlock"]
    else:
        if not mmap_on and want("--no-mmap", "--no-mmap"):
            args += ["--no-mmap"]
        if mlock_on and want("--mlock", "--mlock"):
            args += ["--mlock"]
    split_mode = str(config.get("split_mode") or "default").strip().lower()
    if split_mode and split_mode != "default" and want("--split-mode", "-sm", "--split-mode"):
        args += ["-sm", split_mode]
    tensor_split = str(config.get("tensor_split") or "").strip()
    if tensor_split and want("--tensor-split", "-ts", "--tensor-split"):
        args += ["-ts", tensor_split]
    main_gpu = _positive_int(config, "main_gpu")
    if main_gpu and want("--main-gpu", "-mg", "--main-gpu"):
        args += ["-mg", str(main_gpu)]
    cache_reuse = _positive_int(config, "cache_reuse")
    if cache_reuse and want("--cache-reuse", "--cache-reuse"):
        args += ["--cache-reuse", str(cache_reuse)]
    if caps is not None:
        unknown = []
        for token in parsed_extra:
            if not token.startswith("-") or token in ("-", "--"):
                continue
            if re.match(r"^-\d", token):
                continue  # negative-number value, not a flag
            flag = token.split("=", 1)[0]
            if not caps.supports(flag) and flag not in unknown:
                unknown.append(flag)
        if unknown:
            raise LlamaError(
                "This llama-server build does not support: "
                + ", ".join(unknown)
                + ". Remove them from extra args or upgrade llama.cpp."
            )
    args += parsed_extra
    return args, binary_path, model_path, port, skipped


def build_sampling_params(
    *,
    seed: int = -1,
    top_k: int = 0,
    top_p: float = 1.0,
    repeat_penalty: float = 1.0,
) -> dict[str, Any]:
    """Return the non-default sampling fields for a chat payload."""
    params: dict[str, Any] = {}
    try:
        seed_number = int(seed)
    except (TypeError, ValueError):
        seed_number = -1
    if seed_number >= 0:
        params["seed"] = seed_number
    try:
        top_k_number = int(top_k)
    except (TypeError, ValueError):
        top_k_number = 0
    if top_k_number > 0:
        params["top_k"] = top_k_number
    try:
        top_p_number = float(top_p)
    except (TypeError, ValueError):
        top_p_number = 1.0
    if top_p_number < 1.0:
        params["top_p"] = top_p_number
    try:
        repeat_number = float(repeat_penalty)
    except (TypeError, ValueError):
        repeat_number = 1.0
    if repeat_number != 1.0:
        params["repeat_penalty"] = repeat_number
    return params


FLAG_RE = re.compile(r"(?:^|[\s,\[])(-{1,2}[A-Za-z][A-Za-z0-9_-]*)")


class ServerCapabilities:
    """Flag set parsed from ``llama-server --help`` output."""

    def __init__(self, flags, help_text: str = "") -> None:
        self.flags = frozenset(flags)
        self.help_text = help_text

    @classmethod
    def from_help(cls, text: str) -> "ServerCapabilities":
        return cls(FLAG_RE.findall(text or ""), text or "")

    def supports(self, *aliases: str) -> bool:
        """Whether any spelling of a flag appears in the help output."""
        return any(alias in self.flags for alias in aliases)

    def takes_value(self, long_flag: str) -> bool:
        """Whether *long_flag* takes a value in this build.

        Any help line showing a value form (``[...]``, ``<...>`` or an
        uppercase metavariable such as ``N``) counts.  Used for flags whose
        shape changed across releases, like ``--flash-attn``.
        """
        for line in self.help_text.splitlines():
            if long_flag not in line:
                continue
            rest = line.split(long_flag, 1)[1].strip(" \t,")
            if not rest:
                continue
            if rest[0] in "[<=(":
                return True
            token = rest.split()[0].strip(",;")
            if token and token.isupper() and any(ch.isalpha() for ch in token):
                return True
        return False


_capabilities_cache: dict[tuple[str, float, int], ServerCapabilities | None] = {}
_capabilities_lock = threading.Lock()


def _capabilities_key(binary: Path) -> tuple[str, float, int] | None:
    try:
        stat = binary.stat()
    except OSError:
        return None
    return (str(binary), stat.st_mtime, stat.st_size)


def _server_env(binary_path: Path) -> dict[str, str]:
    # The server is a helper launched by the privileged Flask process, so
    # it gets the same scrubbed environment as agent commands: the app's
    # API keys and cloud credentials stay in the parent.
    child_env = {**allowlisted_environ(), "PYTHONUNBUFFERED": "1"}
    library_dir = str(binary_path.parent)
    if os.name == "posix":
        key = "DYLD_LIBRARY_PATH" if sys.platform == "darwin" else "LD_LIBRARY_PATH"
        existing = child_env.get(key, "")
        child_env[key] = library_dir + (os.pathsep + existing if existing else "")
    return child_env


def probe_capabilities(binary: Path) -> ServerCapabilities | None:
    """Parse ``<binary> --help`` once per binary version.

    The result is cached by path, mtime, and size.  Returns ``None`` when
    the probe fails (unknown capabilities: callers pass every flag through
    with a warning instead of blocking the run).
    """
    key = _capabilities_key(binary)
    if key is None:
        return None
    with _capabilities_lock:
        if key in _capabilities_cache:
            return _capabilities_cache[key]
    caps: ServerCapabilities | None = None
    try:
        completed = subprocess.run(
            [str(binary), "--help"],
            capture_output=True,
            text=True,
            timeout=15,
            env=_server_env(binary),
        )
        text = (completed.stdout or "") + "\n" + (completed.stderr or "")
        if text.strip():
            caps = ServerCapabilities.from_help(text)
    except Exception:  # noqa: BLE001 - a failed probe must not fail the run
        caps = None
    with _capabilities_lock:
        _capabilities_cache[key] = caps
    return caps


def cached_server_capabilities(binary: str) -> ServerCapabilities | None:
    """Cache-only capabilities lookup (never spawns the binary)."""
    if not binary:
        return None
    path = Path(binary).expanduser()
    key = _capabilities_key(path)
    if key is None:
        return None
    with _capabilities_lock:
        return _capabilities_cache.get(key)


def cached_capabilities(binary: str) -> list[str] | None:
    """Cache-only capability lookup for status payloads (never spawns)."""
    if not binary:
        return None
    path = Path(binary).expanduser()
    key = _capabilities_key(path)
    if key is None:
        return None
    with _capabilities_lock:
        caps = _capabilities_cache.get(key)
    return sorted(caps.flags) if caps is not None else None


def _bounded_gguf_walk(root: Path):
    """Yield GGUF paths under *root*, bounded by depth and entry count."""
    visited = 0
    stack: list[tuple[Path, int]] = [(root, 0)]
    while stack:
        current, depth = stack.pop()
        try:
            entries = list(current.iterdir())
        except OSError:
            continue
        for entry in entries:
            visited += 1
            if visited > MAX_SCAN_ENTRIES:
                return
            try:
                if entry.is_dir() and not entry.is_symlink():
                    if depth < MAX_SCAN_DEPTH:
                        stack.append((entry, depth + 1))
                elif entry.suffix.lower() == ".gguf" and entry.is_file():
                    yield entry
            except OSError:
                continue


# Cache for configured-root scans (SEC-28): root -> (mtime snapshot, models).
# Prevents repeated full-tree walks on every /api/models poll.
_SCAN_CACHE: dict[str, tuple[float, list[dict]]] = {}
_SCAN_CACHE_TTL = 30.0
_SCAN_CACHE_LOCK = threading.Lock()


def scan_models(*directories: str | Path) -> list[dict]:
    """Find GGUF files in the given directories (recursive, de-duplicated).

    Bounded by depth/entry/model caps and skips symlinked directories so a
    hostile or huge tree cannot hang the app (SEC-28). Results for a fixed
    set of configured roots are cached briefly to avoid re-walking on
    every status poll.
    """
    roots: list[str] = []
    for directory in directories:
        if not directory:
            continue
        root = Path(directory).expanduser()
        if not root.is_dir():
            continue
        try:
            roots.append(str(root.resolve()))
        except OSError:
            continue
    roots = sorted(set(roots))
    if not roots:
        return []
    cache_key = "\x00".join(roots)
    now = time.monotonic()
    with _SCAN_CACHE_LOCK:
        cached = _SCAN_CACHE.get(cache_key)
        if cached and now - cached[0] < _SCAN_CACHE_TTL:
            return [dict(item) for item in cached[1]]
    seen: set[str] = set()
    models: list[dict] = []
    for resolved in roots:
        root = Path(resolved)
        for path in _bounded_gguf_walk(root):
            key = str(path.resolve())
            if key in seen or not path.is_file():
                continue
            seen.add(key)
            try:
                stat = path.stat()
            except OSError:
                continue
            models.append(
                {
                    "path": str(path),
                    "name": path.name,
                    "directory": str(path.parent),
                    "size": stat.st_size,
                    "modified": stat.st_mtime,
                }
            )
            if len(models) >= MAX_SCAN_MODELS:
                break
        if len(models) >= MAX_SCAN_MODELS:
            break
    models.sort(key=lambda item: item["name"].lower())
    with _SCAN_CACHE_LOCK:
        _SCAN_CACHE[cache_key] = (now, [dict(item) for item in models])
    return models


def describe_model_file(path: str | Path) -> dict | None:
    """Describe one GGUF file directly without scanning its parent (SEC-28)."""
    try:
        candidate = Path(path).expanduser()
        if not candidate.is_file() or candidate.suffix.lower() != ".gguf":
            return None
        stat = candidate.stat()
    except OSError:
        return None
    resolved = candidate.resolve() if hasattr(candidate, "resolve") else candidate
    return {
        "path": str(candidate),
        "name": candidate.name,
        "directory": str(candidate.parent),
        "size": stat.st_size,
        "modified": stat.st_mtime,
        "resolved": str(resolved),
    }


class LlamaServer:
    """Owns a llama-server child process and talks to its OpenAI-style API."""

    def __init__(
        self,
        publish: Callable[[str, Any], None],
        *,
        line_sink: Callable[[str], None] | None = None,
    ) -> None:
        self._publish = publish
        self._line_sink = line_sink
        self._lock = threading.RLock()
        self._lifecycle = threading.Lock()
        self._proc: subprocess.Popen | None = None
        self._reader: threading.Thread | None = None
        self._state = "stopped"  # stopped | loading | running | stopping | error
        self._message = ""
        self._error = ""
        self._model = ""
        self._binary = ""
        self._port: int | None = None
        self._logs: deque[str] = deque(maxlen=400)
        self._stopping = False

    # -- status -----------------------------------------------------------
    def _status_locked(self) -> dict:
        return {
            "state": self._state,
            "message": self._message,
            "error": self._error,
            "model": self._model,
            "binary": self._binary,
            "port": self._port,
            "pid": self._proc.pid if self._proc else None,
            "logs": list(self._logs)[-30:],
            "capabilities": cached_capabilities(self._binary),
        }

    def status(self) -> dict:
        with self._lock:
            return self._status_locked()

    def _publish_status(self) -> None:
        with self._lock:
            snapshot = self._status_locked()
        self._publish("llama", snapshot)

    def _set_state(self, state: str, message: str = "", error: str = "") -> None:
        with self._lock:
            self._state = state
            self._message = message
            self._error = error
        self._publish_status()

    def _append_log(self, text: str) -> None:
        text = ANSI_RE.sub("", text).replace("\x00", "").rstrip()
        if not text:
            return
        text = text[:2000]
        with self._lock:
            self._logs.append(text)
        self._publish("llama_log", {"text": text, "ts": now_iso()})
        if self._line_sink is not None:
            try:
                self._line_sink(text)
            except Exception:  # logging must not stop the server
                LOGGER.debug("llama-server line sink failed", exc_info=True)

    # -- lifecycle --------------------------------------------------------
    def ensure_running(self, config: dict, stop_event: threading.Event | None = None) -> dict:
        """Load the configured model if needed, returning the current status."""
        binary = str(config.get("binary") or "").strip()
        model = str(config.get("model_path") or "").strip()
        port = int(config.get("port") or 8090)

        def _reusable() -> tuple[bool, int]:
            # A healthy running server is reused even when its (auto-picked)
            # port differs from the requested one, as long as the requested
            # port is still unbindable: restarting would just move aside
            # again.  A requested port that works again wins, so an explicit
            # Settings change still takes effect.
            with self._lock:
                running = (
                    self._state == "running"
                    and self._binary == binary
                    and self._model == model
                )
                current = self._port
            if not running or not current:
                return False, 0
            if current == port or not _port_bindable(port):
                return True, current
            return False, 0

        reuse, live_port = _reusable()
        if reuse:
            health_url = f"http://127.0.0.1:{live_port}/health"
            if self._health(health_url):
                return self.status()

        with self._lifecycle:
            # Another caller may have loaded it while we waited for the lock.
            reuse, live_port = _reusable()
            if reuse:
                health_url = f"http://127.0.0.1:{live_port}/health"
                if self._health(health_url):
                    return self.status()
            self._stop_locked()
            self._start_locked(config, stop_event)
        return self.status()

    def _start_locked(
        self, config: dict, stop_event: threading.Event | None = None
    ) -> None:
        stop_event = stop_event or threading.Event()
        try:
            requested = int(config.get("port") or 8090)
        except (TypeError, ValueError):
            requested = 0
        if requested:
            picked = resolve_server_port(requested)
            if picked != requested:
                self._append_log(
                    f"Port {requested} is not bindable on this machine; "
                    f"serving on {picked} instead. Set Port to {picked} in "
                    "Settings to keep it."
                )
            config = {**config, "port": picked}
        binary_probe = Path(str(config.get("binary") or "").strip()).expanduser()
        caps = probe_capabilities(binary_probe) if binary_probe.is_file() else None
        if binary_probe.is_file() and caps is None:
            self._append_log(
                "Could not read llama-server capabilities; passing all flags through."
            )
        work_config = {**config, "capabilities": caps}
        jinja_mode = str(config.get("jinja") or "auto").strip().lower()
        if jinja_mode == "on":
            attempts = [True]
        elif jinja_mode == "off":
            attempts = [False]
        elif caps is not None and not caps.supports("--jinja"):
            self._append_log(
                "This llama-server build does not support --jinja; starting without it."
            )
            attempts = [False]
        else:
            # auto: try with Jinja templates first, fall back without them.
            attempts = [True, False]

        for attempt, use_jinja in enumerate(attempts):
            args, binary_path, model_path, port, skipped = build_server_args(
                work_config, jinja=use_jinja
            )
            if attempt == 0 and skipped:
                self._append_log(
                    "llama-server build does not support "
                    + ", ".join(skipped)
                    + "; ignoring."
                )
            if attempt > 0:
                self._append_log("Retrying without --jinja…")
            try:
                self._spawn_and_wait(
                    args, binary_path, model_path, port, config, stop_event
                )
            except _ServerExited as exc:
                # A bind failure is environmental, not Jinja-related: retrying
                # without --jinja only repeats the same refusal with the same
                # port, so surface the guidance immediately instead.
                if attempt < len(attempts) - 1 and "couldn't bind" not in str(exc):
                    self._stop_locked()
                    continue
                raise LlamaError(str(exc)) from exc
            if attempt > 0:
                self._append_log(
                    "This build failed with --jinja; running without it. "
                    "Native tool calls are unavailable."
                )
            return

    def _spawn_and_wait(
        self,
        args: list[str],
        binary_path: Path,
        model_path: Path,
        port: int,
        config: dict,
        stop_event: threading.Event,
    ) -> None:

        with self._lock:
            self._logs.clear()
            self._model = str(model_path)
            self._binary = str(binary_path)
            self._port = port
            self._error = ""
            self._stopping = False
            self._state = "loading"
            self._message = f"Loading {model_path.name}…"
        self._publish_status()
        self._append_log(f"$ {shlex.join(args)}")

        child_env = _server_env(binary_path)

        try:
            proc = subprocess.Popen(
                args,
                cwd=str(model_path.parent),
                stdin=subprocess.DEVNULL,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
                encoding="utf-8",
                errors="replace",
                bufsize=1,
                start_new_session=True,
                creationflags=windows_creation_flags(),
                env=child_env,
            )
        except OSError as exc:
            self._set_state("error", f"Could not launch llama-server: {exc}", str(exc))
            raise LlamaError(f"Could not launch llama-server: {exc}") from exc

        with self._lock:
            self._proc = proc
        self._reader = threading.Thread(
            target=self._read_output, args=(proc,), daemon=True, name="llama-server-log"
        )
        self._reader.start()

        health_url = f"http://127.0.0.1:{port}/health"
        deadline = time.monotonic() + float(config.get("load_timeout") or 900)
        while True:
            if stop_event.is_set():
                self._stop_locked()
                raise LlamaCancelled("Stopped while loading the model.")
            if proc.poll() is not None:
                # The reader thread may still be draining the final lines;
                # join it first so the failure message sees the whole output
                # instead of whatever won the race (a bind failure diagnosed
                # from the last 3 lines alone would be flaky).
                with self._lock:
                    reader = self._reader
                if reader is not None and reader.is_alive():
                    reader.join(timeout=5)
                detail = self._recent_logs()
                message = f"llama-server exited with code {proc.returncode}"
                if detail:
                    message += f": {detail}"
                with self._lock:
                    ever_logged = " ".join(self._logs)
                if "couldn't bind" in ever_logged:
                    message += _bind_failure_guidance(port)
                self._set_state("error", message, message)
                raise _ServerExited(message)
            if self._health(health_url):
                self._set_state(
                    "running", f"{model_path.name} ready on port {port}"
                )
                return
            if time.monotonic() > deadline:
                self._stop_locked()
                message = "Timed out waiting for llama-server to load the model."
                self._set_state("error", message, message)
                raise LlamaError(message)
            time.sleep(0.5)

    def _recent_logs(self, count: int = 3) -> str:
        with self._lock:
            return " | ".join(list(self._logs)[-count:])

    def stop(self) -> None:
        with self._lifecycle:
            self._stop_locked()

    def _stop_locked(self) -> None:
        with self._lock:
            proc = self._proc
            self._stopping = True
            if proc is None:
                if self._state in {"loading", "running", "stopping", "error"}:
                    self._state = "stopped"
                    self._message = ""
                self._publish_status()
                return
            self._state = "stopping"
            self._message = "Stopping local model…"
        self._publish_status()

        pgid = process_group_id(proc.pid)
        if pgid is None or not kill_process_group(pgid):
            try:
                proc.terminate()
            except Exception:  # noqa: BLE001 - best-effort: process may already be gone
                pass
        try:
            proc.wait(timeout=10)
        except Exception:  # noqa: BLE001 - wait timed out or process gone; escalate to kill
            pgid = process_group_id(proc.pid)
            if pgid is None or not kill_process_group(pgid, kill=True):
                try:
                    proc.kill()
                except Exception:  # noqa: BLE001 - best-effort: process may already be gone
                    pass
            try:
                proc.wait(timeout=5)
            except Exception:  # noqa: BLE001 - still exiting after kill; nothing more to do
                pass

        if self._reader is not None:
            try:
                self._reader.join(timeout=2)
            except RuntimeError:
                pass
            self._reader = None
        with self._lock:
            self._proc = None
            self._state = "stopped"
            self._message = ""
            self._error = ""
            self._port = None
            self._stopping = False
        self._publish_status()

    def shutdown(self) -> None:
        self.stop()

    # -- inference --------------------------------------------------------
    def chat_stream(
        self,
        content: str = "",
        *,
        system_prompt: str = "",
        temperature: float = 0.3,
        max_tokens: int = 4096,
        seed: int = -1,
        top_k: int = 0,
        top_p: float = 1.0,
        repeat_penalty: float = 1.0,
        stop_event: threading.Event | None = None,
        on_chunk: Callable[[str], None] | None = None,
        on_reasoning: Callable[[str], None] | None = None,
        messages: list[dict[str, Any]] | None = None,
        tools: list[dict[str, Any]] | None = None,
        tool_choice: str | dict[str, Any] | None = None,
        timeout: float = 3600,
    ) -> ChatResult:
        with self._lock:
            if self._state != "running" or not self._port:
                raise LlamaError("The local model is not running.")
            port = self._port

        if messages is None:
            payload_messages: list[dict[str, Any]] = []
            if system_prompt.strip():
                payload_messages.append(
                    {"role": "system", "content": system_prompt.strip()}
                )
            payload_messages.append({"role": "user", "content": content})
        else:
            payload_messages = [dict(message) for message in messages]

        payload: dict[str, Any] = {
            "model": "handoff-local",
            "messages": payload_messages,
            "stream": True,
            "temperature": float(temperature),
        }
        if max_tokens and max_tokens > 0:
            payload["max_tokens"] = int(max_tokens)
        payload.update(
            build_sampling_params(
                seed=seed,
                top_k=top_k,
                top_p=top_p,
                repeat_penalty=repeat_penalty,
            )
        )
        tools_sent = bool(tools)
        if tools_sent:
            payload["tools"] = list(tools or [])
            payload["tool_choice"] = tool_choice or "auto"

        def send() -> Any:
            request = urllib.request.Request(
                f"http://127.0.0.1:{port}/v1/chat/completions",
                data=json.dumps(payload).encode("utf-8"),
                headers={
                    "Content-Type": "application/json",
                    "Accept": "text/event-stream",
                },
                method="POST",
            )
            return urllib.request.urlopen(request, timeout=timeout)

        timer = TurnTimer()
        tools_unsupported = False
        try:
            response = send()
        except urllib.error.HTTPError as exc:
            if tools_sent and exc.code == 400:
                try:
                    exc.read()
                except Exception:  # noqa: BLE001 - retry is the point
                    pass
                payload.pop("tools", None)
                payload.pop("tool_choice", None)
                tools_unsupported = True
                try:
                    response = send()
                except urllib.error.HTTPError as retry_exc:
                    body = retry_exc.read().decode("utf-8", "replace")[:600]
                    raise LlamaError(
                        f"llama-server returned HTTP {retry_exc.code}: {body}"
                    ) from retry_exc
                except (urllib.error.URLError, TimeoutError, OSError) as retry_exc:
                    raise LlamaError(
                        f"Lost connection to llama-server: {retry_exc}"
                    ) from retry_exc
            else:
                body = exc.read().decode("utf-8", "replace")[:600]
                raise LlamaError(
                    f"llama-server returned HTTP {exc.code}: {body}"
                ) from exc
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            if stop_event is not None and stop_event.is_set():
                raise LlamaCancelled("Stopped by user") from exc
            raise LlamaError(f"Lost connection to llama-server: {exc}") from exc

        assembler = StreamAssembler(on_first_output=timer.mark)
        try:
            with response:
                content_type = ""
                headers = getattr(response, "headers", None)
                if headers is not None:
                    content_type = str(headers.get("Content-Type") or "")
                json_body = (
                    "application/json" in content_type
                    and "event-stream" not in content_type
                    and "ndjson" not in content_type
                )
                if json_body:
                    body = response.read().decode("utf-8", "replace")
                    if stop_event is not None and stop_event.is_set():
                        raise LlamaCancelled("Stopped by user")
                    try:
                        event = json.loads(body)
                    except json.JSONDecodeError:
                        for line in body.splitlines():
                            self._consume_stream_line(
                                assembler, line, stop_event, on_chunk, on_reasoning
                            )
                    else:
                        piece = assembler.consume(event)
                        if assembler.reasoning_delta and on_reasoning is not None:
                            on_reasoning(assembler.reasoning_delta)
                        if piece and on_chunk is not None:
                            on_chunk(piece)
                else:
                    for raw in response:
                        if stop_event is not None and stop_event.is_set():
                            raise LlamaCancelled("Stopped by user")
                        self._consume_stream_line(
                            assembler,
                            raw.decode("utf-8", "replace"),
                            stop_event,
                            on_chunk,
                            on_reasoning,
                        )
            if stop_event is not None and stop_event.is_set():
                raise LlamaCancelled("Stopped by user")
            result = assembler.result()
            result.tools_unsupported = tools_unsupported
            result.timing = timer.summary(result.usage, assembler.server_timings())
            return result
        except LlamaCancelled:
            raise
        except LlamaError:
            raise
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", "replace")[:600]
            raise LlamaError(f"llama-server returned HTTP {exc.code}: {body}") from exc
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            if stop_event is not None and stop_event.is_set():
                raise LlamaCancelled("Stopped by user") from exc
            raise LlamaError(f"Lost connection to llama-server: {exc}") from exc

    @staticmethod
    def _consume_stream_line(
        assembler: StreamAssembler,
        line: str,
        stop_event: threading.Event | None,
        on_chunk: Callable[[str], None] | None,
        on_reasoning: Callable[[str], None] | None = None,
    ) -> None:
        if stop_event is not None and stop_event.is_set():
            raise LlamaCancelled("Stopped by user")
        line = line.strip()
        if not line or line.startswith(":"):
            return
        if line.startswith("data:"):
            chunk = line[5:].strip()
        else:
            chunk = line
        if chunk == "[DONE]":
            return
        try:
            event = json.loads(chunk)
        except json.JSONDecodeError:
            return
        piece = assembler.consume(event)
        if assembler.reasoning_delta and on_reasoning is not None:
            on_reasoning(assembler.reasoning_delta)
        if piece and on_chunk is not None:
            on_chunk(piece)

    @staticmethod
    def _health(url: str) -> bool:
        try:
            with urllib.request.urlopen(url, timeout=2) as response:
                return 200 <= response.status < 300
        except urllib.error.HTTPError as exc:
            return exc.code == 200
        except Exception:  # noqa: BLE001 - any probe failure simply means not healthy
            return False

    def _read_output(self, proc: subprocess.Popen) -> None:
        stream = proc.stdout
        if stream is not None:
            try:
                for line in stream:
                    self._append_log(line)
            except Exception:  # diagnostics must not stop the server
                LOGGER.warning("Could not read llama-server output", exc_info=True)
            finally:
                try:
                    stream.close()
                except Exception:  # noqa: BLE001 - best-effort close
                    pass
        if self._stopping:
            return
        with self._lock:
            if self._state not in {"loading", "running"}:
                return
        try:
            code = proc.wait(timeout=3)
        except Exception:  # noqa: BLE001 - server still exiting; nothing to report
            return
        message = f"llama-server stopped unexpectedly (exit code {code})."
        self._append_log(message)
        self._set_state("error", message, message)
