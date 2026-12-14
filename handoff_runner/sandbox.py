"""Filesystem guardrails for Handoff Runner.

The web app only needs a handful of folders: the configured working directory,
the handoff folder, the app's own data, and the models folder.  Everything the
app does on behalf of a request is resolved through the helpers in this module
so a handoff name, a symlink, or a crafted path cannot reach anything else.

Runner processes get a second, best-effort layer: when ``bubblewrap`` is
installed and the sandbox setting is on, the command runs in a mount namespace
that shows the machine read-only and only makes the working directory (plus the
tool's own config folders) writable.
"""
from __future__ import annotations

import os
import shutil
import subprocess
from pathlib import Path
from typing import Any, Iterable, Mapping

from handoff_runner import config

# Config folders autonomous CLIs need to write to while they run.  Everything
# else outside the working directory stays read-only inside the sandbox.
TOOL_WRITABLE_DIRS: dict[str, tuple[str, ...]] = {
    "opencode": (
        "~/.config/opencode",
        "~/.local/share/opencode",
        "~/.local/state/opencode",
        "~/.cache/opencode",
    ),
    "claude": (
        "~/.claude",
        "~/.config/claude",
        "~/.cache/claude",
    ),
    "codex": (
        "~/.codex",
        "~/.config/codex",
        "~/.cache/codex",
    ),
    "aider": (
        "~/.aider",
        "~/.config/aider",
        "~/.cache/aider",
    ),
}

_BWRAP: dict[str, object] = {"checked": False, "binary": "", "usable": False}
_CONTAINER: dict[str, object] = {"checked": False, "inside": False}
_PRLIMIT: dict[str, object] = {"checked": False, "binary": "", "usable": False}


def _detect_container() -> bool:
    """Best-effort check for Docker, Podman, Kubernetes, or LXC."""
    if Path("/.dockerenv").exists() or Path("/run/.containerenv").exists():
        return True
    try:
        cgroup = Path("/proc/1/cgroup").read_text(
            encoding="utf-8", errors="replace"
        ).lower()
    except OSError:
        return False
    return any(
        marker in cgroup
        for marker in ("docker", "podman", "kubepods", "containerd", "lxc")
    )


def in_container() -> bool:
    """Return True when the app runs inside a container (cached).

    Used for the System card's diagnostics; the runner applies the same
    per-command bubblewrap boundary inside containers as on the host.
    """
    if _CONTAINER["checked"]:
        return bool(_CONTAINER["inside"])
    _CONTAINER["checked"] = True
    _CONTAINER["inside"] = _detect_container()
    return bool(_CONTAINER["inside"])



class AccessError(PermissionError):
    """A path escaped the folders the app is allowed to use."""


def canonical(path: str | Path) -> Path:
    """Return the real path, following every symlink."""
    return Path(os.path.realpath(Path(path).expanduser()))


def is_inside(path: str | Path, root: str | Path) -> bool:
    try:
        canonical(path).relative_to(canonical(root))
        return True
    except (ValueError, OSError):
        return False


def ensure_inside(path: str | Path, root: str | Path, *, label: str = "Path") -> Path:
    """Resolve *path* and raise if it is not inside *root*."""
    target = canonical(path)
    if not is_inside(target, root):
        raise AccessError(
            f"{label} is outside the allowed folder ({canonical(root)})."
        )
    return target


def safe_join(root: str | Path, name: str, *, label: str = "Filename") -> Path:
    """Join a single path component to *root*, rejecting traversal and symlinks.

    The returned path is the path under *root* (not its resolved target) so it
    is safe to pass to ``unlink`` without deleting a symlink's destination.
    """
    text = str(name or "")
    if not text or text in {".", ".."} or Path(text).name != text:
        raise AccessError(f"Invalid {label.lower()}.")
    if "\x00" in text:
        raise AccessError(f"Invalid {label.lower()}.")
    root_path = Path(root)
    target = root_path / text
    ensure_inside(target, root_path, label=label)
    return target


def bwrap_available() -> bool:
    """Return True when bubblewrap can actually create a namespace here."""
    if _BWRAP["checked"]:
        return bool(_BWRAP["usable"])
    _BWRAP["checked"] = True
    binary = shutil.which("bwrap")
    if not binary:
        return False
    true_binary = shutil.which("true") or "/bin/true"
    try:
        result = subprocess.run(
            [
                binary,
                "--ro-bind",
                "/",
                "/",
                "--dev-bind",
                "/dev",
                "/dev",
                "--proc",
                "/proc",
                "--",
                true_binary,
            ],
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=10,
            check=False,
        )
        usable = result.returncode == 0
    except (OSError, subprocess.SubprocessError):
        usable = False
    _BWRAP["binary"] = binary if usable else ""
    _BWRAP["usable"] = usable
    return usable


def prlimit_available() -> bool:
    """Return True when ``prlimit`` from util-linux is on PATH (cached)."""
    if _PRLIMIT["checked"]:
        return bool(_PRLIMIT["usable"])
    _PRLIMIT["checked"] = True
    binary = shutil.which("prlimit")
    _PRLIMIT["binary"] = binary or ""
    _PRLIMIT["usable"] = bool(binary)
    return bool(binary)


class SandboxUnavailable(RuntimeError):
    """A requested confinement layer cannot be built on this host."""


#: Setting key → ``prlimit`` limit name.  Every value is an integer; 0 or an
#: empty value means "leave the current limit alone".
LIMIT_KEYS: dict[str, str] = {
    "sandbox_memory_limit_mb": "as_mb",
    "sandbox_max_file_size_mb": "fsize_mb",
    "sandbox_cpu_seconds": "cpu_s",
    "sandbox_max_procs": "nproc",
    "sandbox_max_open_files": "nofile",
}


def _coerce_limit(value: Any) -> int:
    """Floor a stored limit to a non-negative int; garbage becomes 0 (off).

    Float strings ("512.5") are floored instead of dropped so a sloppy value
    fails toward enforcement, never toward silently unlimited.
    """
    try:
        return max(0, int(float(str(value).strip() or "0")))
    except (TypeError, ValueError, OverflowError):
        return 0


def limits_from_options(options: Mapping[str, Any]) -> dict[str, int]:
    """Collect the configured resource limits from run options.

    Unset, blank, non-numeric and non-positive values are dropped, so a bad
    stored value can never silently tighten a run to something unusable.
    """
    limits: dict[str, int] = {}
    for key, name in LIMIT_KEYS.items():
        value = _coerce_limit(options.get(key) or "0")
        if value > 0:
            limits[name] = value
    return limits


def build_prlimit_prefix(limits: Mapping[str, int] | None) -> list[str]:
    """Return a ``prlimit`` argv prefix for *limits* (empty when all off).

    ``prlimit`` applies each ``RLIMIT_*`` to the process it execs, so the
    limits are inherited by everything the agent starts.  ``RLIMIT_CORE`` is
    always zeroed once any limit is active: a crashed agent should not drop
    a core file into (or outside) the working directory.

    Raises :class:`SandboxUnavailable` when limits are requested but the
    ``prlimit`` binary is missing, instead of silently running unconfined.
    """
    values = dict(limits or {})
    args: list[str] = []
    as_mb = _coerce_limit(values.get("as_mb"))
    fsize_mb = _coerce_limit(values.get("fsize_mb"))
    cpu_s = _coerce_limit(values.get("cpu_s"))
    nproc = _coerce_limit(values.get("nproc"))
    nofile = _coerce_limit(values.get("nofile"))
    if as_mb:
        args.append(f"--as={as_mb * 1024 * 1024}")
    if fsize_mb:
        args.append(f"--fsize={fsize_mb * 1024 * 1024}")
    if cpu_s:
        args.append(f"--cpu={cpu_s}")
    if nproc:
        args.append(f"--nproc={nproc}")
    if nofile:
        args.append(f"--nofile={nofile}")
    if not args:
        return []
    if not prlimit_available():
        raise SandboxUnavailable(
            "Resource limits need the prlimit tool (util-linux); install it "
            "or set the limits back to 0."
        )
    return ["prlimit", *args, "--core=0", "--"]


def describe_limits(limits: Mapping[str, int] | None) -> str:
    """Human-readable one-line summary of active limits for the run log."""
    values = dict(limits or {})
    parts: list[str] = []
    if _coerce_limit(values.get("as_mb")):
        parts.append(f"memory {_coerce_limit(values['as_mb'])} MB")
    if _coerce_limit(values.get("fsize_mb")):
        parts.append(f"file size {_coerce_limit(values['fsize_mb'])} MB")
    if _coerce_limit(values.get("cpu_s")):
        parts.append(f"CPU {_coerce_limit(values['cpu_s'])} s")
    if _coerce_limit(values.get("nproc")):
        parts.append(f"{_coerce_limit(values['nproc'])} processes")
    if _coerce_limit(values.get("nofile")):
        parts.append(f"{_coerce_limit(values['nofile'])} open files")
    return ", ".join(parts)


def limit_argv(argv: list[str], options: Mapping[str, Any]) -> list[str]:
    """Prefix *argv* with the configured ``prlimit`` limits, if any."""
    prefix = build_prlimit_prefix(limits_from_options(options))
    return [*prefix, *argv] if prefix else list(argv)


def resolve_unshare_net(
    options: Mapping[str, Any], *, read_only: bool = False, engine: str = ""
) -> bool:
    """Resolve the network-isolation mode for one command.

    ``off`` (the default) keeps the host network, ``plan_only`` isolates
    read-only planning and preview passes, and ``all_runs`` isolates every
    command.  The legacy ``HANDOFF_UNSHARE_NET=1`` environment flag still
    works for read-only passes so existing deployments keep their behaviour.
    """
    mode = str(options.get("sandbox_unshare_net") or "off").strip().lower()
    if mode in {"all_runs", "always", "on", "1", "true"}:
        return True
    if mode in {"plan_only", "plan"}:
        return bool(read_only) or engine == "preview"
    if mode in {"off", "none", "no", "0", "false", ""}:
        return (
            os.environ.get("HANDOFF_UNSHARE_NET", "0").strip() == "1"
            and (read_only or engine == "preview")
        )
    return False


def wrap_command(
    argv: list[str],
    *,
    workdir: str | Path,
    engine: str = "cli",
    tool: str = "",
    read_only: bool = False,
    protected_paths: Iterable[str | Path] = (),
    unshare_net: bool = False,
    unshare_pid: bool = False,
    tmpfs_size_mb: int = 0,
) -> list[str] | None:
    """Wrap *argv* in a bubblewrap sandbox with a controlled workdir.

    Returns ``None`` when bubblewrap is unavailable, the working directory is a
    filesystem root (never turn the whole disk writable), or the sandbox cannot
    be built.  Callers should fall back to running the command unwrapped.
    """
    if not bwrap_available():
        return None

    workdir_path = canonical(workdir)
    try:
        root = Path(workdir_path.anchor)
    except (OSError, ValueError):
        return None
    if not workdir_path.is_dir() or workdir_path == root:
        return None

    binary = str(_BWRAP["binary"])
    args = [
        binary,
        "--die-with-parent",
        # A read-only view of the host: binaries, libraries, config, devices.
        "--ro-bind",
        "/",
        "/",
        "--dev-bind",
        "/dev",
        "/dev",
        "--proc",
        "/proc",
        # Scratch space stays writable but is thrown away with the process.
        # ``--size`` only applies to the next ``--tmpfs`` argument and is
        # present in bubblewrap 0.5+.
    ]
    try:
        tmpfs_mb = max(0, int(float(tmpfs_size_mb or 0)))
    except (TypeError, ValueError, OverflowError):
        tmpfs_mb = 0
    if tmpfs_mb > 0:
        args += ["--size", str(tmpfs_mb * 1024 * 1024)]
    args += ["--tmpfs", "/tmp"]

    # Planning sessions get the working directory read-only; code sessions get
    # it writable.  The explicit bind also keeps it visible when it lives under
    # /tmp, which is replaced by a private tmpfs above.
    if read_only:
        args += ["--ro-bind", str(workdir_path), str(workdir_path)]
    else:
        args += ["--bind", str(workdir_path), str(workdir_path)]

    # The application's own code and bundled plugins are administrator-owned.
    # The default project layout puts the app inside the working directory, so
    # without these the run could rewrite the very process that supervises it
    # (plugin imports, settings defaults, shipped templates).  The binds come
    # after the workdir bind so they also win there; a run whose workdir sits
    # under an app folder keeps the writable workdir visible.
    for name in ("plugins", "handoff_runner", "templates", "static"):
        path = config.BASE_DIR / name
        if not path.exists() or path == workdir_path:
            continue
        if is_inside(workdir_path, path):
            continue
        args += ["--ro-bind", str(path), str(path)]

    # Give the tool a writable home for its own config, even on a fresh install
    # where the folder does not exist yet.  Unknown custom commands get none:
    # they can still write inside the working directory.
    # SEC-21: during read-only planning the tool config is mounted read-only
    # (or omitted when missing) so a planning pass cannot persist state
    # through the tool's home directory; code passes keep the writable bind.
    tool_key = tool if tool in TOOL_WRITABLE_DIRS else engine
    for relative in TOOL_WRITABLE_DIRS.get(tool_key, ()):
        path = Path(relative).expanduser()
        if read_only:
            try:
                if path.exists():
                    args += ["--ro-bind", str(path), str(path)]
                # Missing config dirs are simply not bound in read-only
                # mode: the tool sees an empty read-only view instead of a
                # fresh writable home.
            except OSError:
                continue
            continue
        try:
            path.mkdir(parents=True, exist_ok=True)
        except OSError:
            if path.exists():
                args += ["--bind", str(path), str(path)]
            continue
        args += ["--bind", str(path), str(path)]

    # Keep source handoffs and backups read-only even when they live inside the
    # working directory (the default layout puts both under the project).  The
    # explicit bind also makes them visible when they sit under /tmp, which the
    # sandbox replaces with a private tmpfs.
    seen: set[Path] = set()
    for raw in protected_paths:
        try:
            path = canonical(raw)
        except OSError:
            continue
        if path in seen or path == workdir_path or not path.exists():
            continue
        if is_inside(workdir_path, path):
            # The protected folder contains the working directory; making it
            # read-only would break the run.
            continue
        seen.add(path)
        args += ["--ro-bind", str(path), str(path)]

    # SEC-8: optional network isolation for plan/preview passes. Best-effort:
    # when the caller asks for it we add --unshare-net so a read-only
    # planning pass cannot reach the network from inside the sandbox.
    if unshare_net:
        args += ["--unshare-net"]

    # SEC: optional PID namespace so an agent only sees its own processes.
    if unshare_pid:
        args += ["--unshare-pid"]

    args += ["--chdir", str(workdir_path), "--", *argv]
    return args
