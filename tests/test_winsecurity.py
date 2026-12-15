"""Windows security-product detection (best-effort diagnostics)."""
from __future__ import annotations

import sys

from handoff_runner import winsecurity


def test_non_windows_returns_empty(monkeypatch):
    monkeypatch.setattr(sys, "platform", "linux")
    assert winsecurity.windows_security_products() == []


def _run_kwargs(monkeypatch, stdout: str, returncode: int = 0):
    calls: list[list[str]] = []

    class _Proc:
        def __init__(self, out: str, code: int) -> None:
            self.stdout = out
            self.returncode = code

    def fake_run(query, **kwargs):
        calls.append(query)
        return _Proc(stdout, returncode)

    import subprocess

    monkeypatch.setattr(subprocess, "run", fake_run)
    monkeypatch.setattr(sys, "platform", "win32")
    return calls


def test_parses_powershell_cim_output(monkeypatch):
    _run_kwargs(monkeypatch, "Windows Defender\r\nESET Security\r\nWindows Firewall\r\n")
    assert winsecurity.windows_security_products() == [
        "Windows Defender",
        "ESET Security",
        "Windows Firewall",
    ]


def test_wmic_list_format_is_parsed(monkeypatch):
    import subprocess

    seen: list[list[str]] = []

    class _Proc:
        stdout = ""
        returncode = 1

    class _WmicProc:
        stdout = "DisplayName  \r\nWindows Defender  \r\n"
        returncode = 0

    def fake_run(query, **kwargs):
        seen.append(query)
        if query[0] == "wmic":
            return _WmicProc()
        return _Proc()

    monkeypatch.setattr(subprocess, "run", fake_run)
    monkeypatch.setattr(sys, "platform", "win32")
    assert winsecurity.windows_security_products() == ["Windows Defender"]
    assert seen[0][0] == "powershell"
    assert seen[1][0] == "wmic"


def test_failures_degrade_to_empty(monkeypatch):
    import subprocess
    import sys

    def boom(*args, **kwargs):
        raise OSError("no powershell here")

    monkeypatch.setattr(subprocess, "run", boom)
    monkeypatch.setattr(sys, "platform", "win32")
    assert winsecurity.windows_security_products() == []
