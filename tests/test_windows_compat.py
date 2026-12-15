"""Windows-compatibility regressions: no Unix-only imports or signals.

`pty`/`termios`, ``os.killpg``/``os.getpgid`` and ``signal.SIGKILL`` do not
exist on Windows. The app must import without them and degrade process
termination to the ``Popen`` handle instead of crashing.
"""
from __future__ import annotations

import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]


class _FakeProc:
    """Minimal Popen stand-in recording terminate/kill calls."""

    def __init__(self) -> None:
        self.pid = 424242
        self.terminated = False
        self.killed = False

    def terminate(self) -> None:
        self.terminated = True

    def kill(self) -> None:
        self.killed = True

    def wait(self, timeout: float | None = None) -> int:
        if self.killed:
            return -9
        if self.terminated:
            return -15
        return 0


def test_runner_imports_without_pty():
    """`import pty` must not kill startup where termios is missing."""
    code = (
        "import sys; sys.modules['pty'] = None; "  # force ImportError
        "from handoff_runner import runner; "
        "assert runner.pty is None, 'pty fallback not applied'; "
        "print('ok')"
    )
    proc = subprocess.run(
        [sys.executable, "-c", code],
        cwd=str(REPO),
        capture_output=True,
        text=True,
        timeout=120,
    )
    assert proc.returncode == 0, proc.stderr[-2000:]
    assert "ok" in proc.stdout


def test_kill_helpers_degrade_without_process_groups(monkeypatch):
    from handoff_runner import tasks

    monkeypatch.setattr(tasks, "_KILLPG", None)
    monkeypatch.setattr(tasks, "_GETPGID", None)
    assert tasks.process_group_id(1234) is None
    assert tasks.kill_process_group(1234) is False
    assert tasks.kill_process_group(1234, kill=True) is False
    # terminate_pids must not raise without killpg/SIGKILL.
    tasks.terminate_pids([424242], pgids=[424243], grace=0)


def test_runner_terminate_falls_back_to_handle(monkeypatch):
    from handoff_runner import runner, tasks

    monkeypatch.setattr(tasks, "_KILLPG", None)
    monkeypatch.setattr(tasks, "_GETPGID", None)
    proc = _FakeProc()
    runner.RunManager._terminate(proc)
    assert proc.terminated


def test_windows_system_paths_pass_through_without_secrets(monkeypatch):
    import os
    import sys

    from handoff_runner import envpolicy

    monkeypatch.setattr(sys, "platform", "win32")
    monkeypatch.setenv("SystemRoot", r"C:\Windows")
    monkeypatch.setenv("TEMP", r"C:\Temp")
    monkeypatch.setenv("HR_TEST_CLOUD_API_KEY", "must-not-leak")
    env = envpolicy.allowlisted_environ()
    assert env.get("SystemRoot") == r"C:\Windows"
    assert env.get("TEMP") == r"C:\Temp"
    assert "HR_TEST_CLOUD_API_KEY" not in env


def test_windows_matching_is_case_insensitive(monkeypatch):
    import os
    import sys

    from handoff_runner import envpolicy

    monkeypatch.setattr(sys, "platform", "win32")
    for key in list(os.environ):
        if key.upper() in {"SYSTEMROOT", "TEMP", "TMP"}:
            monkeypatch.delenv(key, raising=False)
    monkeypatch.setenv("systemroot", r"C:\Windows")
    env = envpolicy.allowlisted_environ()
    assert env.get("systemroot") == r"C:\Windows"


def test_linux_gets_no_windows_passthrough(monkeypatch):
    import sys

    from handoff_runner import envpolicy

    monkeypatch.setattr(sys, "platform", "linux")
    monkeypatch.setenv("SystemRoot", r"C:\Windows")
    env = envpolicy.allowlisted_environ()
    assert "SystemRoot" not in env


def test_windows_creation_flags_zero_off_windows(monkeypatch):
    import sys

    from handoff_runner import tasks

    monkeypatch.setattr(sys, "platform", "linux")
    assert tasks.windows_creation_flags() == 0


def test_windows_creation_flags_detaches_console_group(monkeypatch):
    import subprocess
    import sys

    from handoff_runner import tasks

    monkeypatch.setattr(sys, "platform", "win32")
    monkeypatch.setattr(
        subprocess, "CREATE_NEW_PROCESS_GROUP", 0x00000200, raising=False
    )
    assert tasks.windows_creation_flags() == 0x00000200


def test_windows_creation_flags_degrades_without_constant(monkeypatch):
    import subprocess
    import sys

    from handoff_runner import tasks

    monkeypatch.setattr(sys, "platform", "win32")
    monkeypatch.delattr(subprocess, "CREATE_NEW_PROCESS_GROUP", raising=False)
    assert tasks.windows_creation_flags() == 0


def test_tools_terminate_falls_back_to_handle(monkeypatch):
    from handoff_runner.agent import tools
    from handoff_runner import tasks

    monkeypatch.setattr(tasks, "_KILLPG", None)
    monkeypatch.setattr(tasks, "_GETPGID", None)
    proc = _FakeProc()
    tools._terminate_process(proc)
    assert proc.terminated


def test_mcp_stop_falls_back_to_handle(monkeypatch):
    from handoff_runner.agent.mcp import _StdioClient
    from handoff_runner import tasks

    monkeypatch.setattr(tasks, "_KILLPG", None)
    monkeypatch.setattr(tasks, "_GETPGID", None)
    proc = _FakeProc()
    _StdioClient._stop_process(proc)
    assert proc.terminated
