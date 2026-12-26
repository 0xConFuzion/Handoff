"""Environment filtering for subprocesses the app launches on demand.

Agent handoff commands get :func:`allowlisted_environ` through the runner.
Helper subprocesses spawned by the Flask process itself (model listings, the
llama.cpp server, the installer) must get the same treatment so the app's
own environment — API keys, cloud credentials, session material — never
leaks into a child that a handoff can steer.
"""
from __future__ import annotations

import os
import sys

# Environment variables a coding agent legitimately needs. Everything else in
# the parent environment (API keys, tokens, cloud credentials) is withheld.
SECRET_ENV_KEYS = ("HANDOFF_PASSWORD",)
ENV_ALLOWLIST = (
    "PATH", "HOME", "USER", "LOGNAME", "SHELL", "LANG", "LANGUAGE", "LC_ALL",
    "LC_CTYPE", "TERM", "COLORTERM", "TMPDIR", "TZ", "XDG_CONFIG_HOME",
    "XDG_DATA_HOME", "XDG_CACHE_HOME", "XDG_STATE_HOME", "XDG_RUNTIME_DIR",
    "VIRTUAL_ENV", "PYTHONPATH", "PYTHONHOME", "SSL_CERT_FILE",
    "SSL_CERT_DIR", "HTTP_PROXY", "HTTPS_PROXY", "NO_PROXY",
    "http_proxy", "https_proxy", "no_proxy",
    # Path to the single Chromium shipped by the container image; the
    # Playwright MCP server is pointed at it instead of a second browser.
    "PLAYWRIGHT_MCP_EXECUTABLE_PATH",
)

# Non-secret Windows system locations. The child inherits a scrubbed
# environment, but Windows resolves several system paths through the process
# environment itself: provider DLL paths stored as REG_EXPAND_SZ contain
# %SystemRoot%, and TEMP/TMP/USERPROFILE/APPDATA anchor tool caches and temp
# files (Node MCP servers, git, installers). Withholding these breaks
# networking and tooling inside the child while the parent works fine, so
# they always pass through on Windows. They are install paths, never
# credentials, so the secret-withholding guarantee is untouched.
WINDOWS_SYSTEM_PASSTHROUGH = (
    "SystemRoot", "windir", "COMSPEC", "PATHEXT", "TEMP", "TMP",
    "USERPROFILE", "APPDATA", "LOCALAPPDATA", "HOMEDRIVE", "HOMEPATH",
    "PROGRAMDATA", "PUBLIC", "OS",
)


def allowlisted_environ() -> dict[str, str]:
    """Return the parent environment filtered to the agent allowlist."""
    env: dict[str, str] = {}
    for key in ENV_ALLOWLIST:
        value = os.environ.get(key)
        if value is not None:
            env[key] = value
    if sys.platform == "win32":
        # Windows env vars are case-insensitive; match canonically-cased
        # keys against whatever casing the parent process carries.
        upper = {key.upper(): (key, value) for key, value in os.environ.items()}
        for key in WINDOWS_SYSTEM_PASSTHROUGH:
            hit = upper.get(key.upper())
            if hit is not None:
                env[hit[0]] = hit[1]
    # Keep anything the user explicitly exported for handoffs, except
    # credentials named in SECRET_ENV_KEYS.
    for key, value in os.environ.items():
        if key in SECRET_ENV_KEYS:
            continue
        if key.startswith(("HANDOFF_", "OPENCODE_", "LLAMA_")):
            env[key] = value
    return env
