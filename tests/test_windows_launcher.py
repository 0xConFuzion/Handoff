"""Regression tests for the Windows launcher (run.bat).

cmd.exe is not available on CI, so these assert the static contract: the
file exists with CRLF line endings, picks a new-enough interpreter via the
`py` launcher, provisions the venv, installs requirements, forwards CLI
args to app.py, and pauses on failure for double-click users.
"""
from __future__ import annotations

from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
LAUNCHER = REPO / "run.bat"


def _text() -> str:
    raw = LAUNCHER.read_bytes()
    assert b"\r\n" in raw, "run.bat must use CRLF line endings for cmd.exe"
    stripped = raw.replace(b"\r\n", b"")
    assert b"\n" not in stripped and b"\r" not in stripped, (
        "run.bat must not contain bare-LF or bare-CR lines"
    )
    return raw.decode("utf-8")


def test_launcher_exists_with_crlf():
    assert LAUNCHER.is_file()
    _text()


def test_launcher_provisions_interpreter_and_env():
    text = _text()
    assert "py -3" in text  # prefer the Python launcher over the Store shim
    assert "sys.version_info >= (3, 10)" in text
    assert ".venv" in text and "-m venv .venv" in text
    assert "requirements.txt" in text


def test_launcher_runs_app_and_forwards_args():
    text = _text()
    assert "app.py %*" in text


def test_launcher_pauses_on_failure():
    text = _text()
    # Double-click users get a window that stays open on errors.
    assert text.count("pause") >= 2
