"""Tests for the "Sandbox & limits" settings category.

The limits are ordinary settings: they must exist with safe defaults, be
grouped under the ``sandbox`` schema section, and validate at the API edge.
Enforcement (bubblewrap / prlimit argv) is covered in the same file by the
Phase 2 tests below.
"""
from __future__ import annotations

import shutil
from types import SimpleNamespace

import pytest

from handoff_runner import config, sandbox
from handoff_runner.runner import RunManager, RunnerError
from handoff_runner.web.settings_schema import (
    BOOLEAN_SETTINGS,
    NUMERIC_SETTINGS,
    SETTINGS_SCHEMA,
)

SANDBOX_NUMERIC = {
    "sandbox_memory_limit_mb",
    "sandbox_max_file_size_mb",
    "sandbox_cpu_seconds",
    "sandbox_max_procs",
    "sandbox_max_open_files",
    "sandbox_tmpfs_size_mb",
}

SANDBOX_BOOLEAN = {"sandbox_runs", "sandbox_unshare_pid"}

SANDBOX_SECTION_KEYS = SANDBOX_NUMERIC | SANDBOX_BOOLEAN | {
    "sandbox_unshare_net",
    "per_file_timeout",
}


def test_sandbox_defaults_exist_and_are_off(monkeypatch):
    """A fresh install stays exactly as permissive as before the category."""
    monkeypatch.setattr(config, "detect_clis", lambda: [])
    defaults = config.default_settings()
    for key in SANDBOX_NUMERIC:
        assert defaults[key] == "0", key
    assert defaults["sandbox_unshare_net"] == "off"
    assert defaults["sandbox_unshare_pid"] == "0"
    # Confinement stays on by default, matching the pre-existing behaviour.
    assert defaults["sandbox_runs"] == "1"


def test_sandbox_settings_share_one_section():
    by_key = {field["key"]: field for field in SETTINGS_SCHEMA}
    sections = {
        key: by_key[key]["section"]
        for key in SANDBOX_SECTION_KEYS
        if key in by_key
    }
    assert set(sections) == SANDBOX_SECTION_KEYS
    assert set(sections.values()) == {"sandbox"}


def test_sandbox_numeric_limits_have_sane_ranges():
    by_key = {field["key"]: field for field in SETTINGS_SCHEMA}
    for key in SANDBOX_NUMERIC:
        field = by_key[key]
        assert field["type"] == "integer", key
        low, high = NUMERIC_SETTINGS[key]
        assert low == 0, f"{key} must allow 0 (disabled)"
        assert high > 0, key
        assert field["unit"], f"{key} needs a unit label"


def test_sandbox_network_modes_are_validated_options():
    field = next(
        field
        for field in SETTINGS_SCHEMA
        if field["key"] == "sandbox_unshare_net"
    )
    assert field["type"] == "select"
    assert field["options"] == ["off", "plan_only", "all_runs"]
    # A three-value mode must never be coerced to 0/1 on save.
    assert "sandbox_unshare_net" not in BOOLEAN_SETTINGS


def test_sandbox_pid_isolation_is_boolean():
    assert "sandbox_unshare_pid" in BOOLEAN_SETTINGS
    assert "sandbox_unshare_pid" not in NUMERIC_SETTINGS


# -- enforcement --------------------------------------------------------------

def _prlimit_available(monkeypatch, usable: bool = True) -> None:
    binary = "/usr/bin/prlimit" if usable else ""
    monkeypatch.setattr(
        sandbox, "_PRLIMIT", {"checked": True, "binary": binary, "usable": usable}
    )


def _bwrap_available(monkeypatch) -> None:
    binary = shutil.which("bwrap")
    if not binary:
        pytest.skip("bubblewrap is not installed")
    monkeypatch.setattr(
        sandbox, "_BWRAP", {"checked": True, "binary": binary, "usable": True}
    )


def test_limits_from_options_ignores_off_and_garbage():
    limits = sandbox.limits_from_options(
        {
            "sandbox_memory_limit_mb": "512",
            "sandbox_max_file_size_mb": 100,
            "sandbox_cpu_seconds": "0",
            "sandbox_max_procs": "",
            "sandbox_max_open_files": "not-a-number",
        }
    )
    assert limits == {"as_mb": 512, "fsize_mb": 100}


def test_build_prlimit_prefix_converts_mb_and_orders_flags(monkeypatch):
    _prlimit_available(monkeypatch)
    prefix = sandbox.build_prlimit_prefix(
        {"as_mb": 256, "fsize_mb": 10, "cpu_s": 60, "nproc": 128, "nofile": 1024}
    )
    assert prefix == [
        "prlimit",
        "--as=268435456",
        "--fsize=10485760",
        "--cpu=60",
        "--nproc=128",
        "--nofile=1024",
        "--core=0",
        "--",
    ]


def test_build_prlimit_prefix_is_empty_when_every_limit_is_off(monkeypatch):
    _prlimit_available(monkeypatch, usable=False)
    # No limits configured: prlimit is not needed and not invoked.
    assert sandbox.build_prlimit_prefix({}) == []
    assert sandbox.build_prlimit_prefix(None) == []


def test_build_prlimit_prefix_refuses_without_prlimit(monkeypatch):
    _prlimit_available(monkeypatch, usable=False)
    with pytest.raises(sandbox.SandboxUnavailable):
        sandbox.build_prlimit_prefix({"fsize_mb": 5})


def test_limit_argv_leaves_argv_alone_when_no_limits(monkeypatch):
    _prlimit_available(monkeypatch, usable=False)
    assert sandbox.limit_argv(["echo", "hi"], {}) == ["echo", "hi"]


def test_resolve_unshare_net_modes(monkeypatch):
    monkeypatch.delenv("HANDOFF_UNSHARE_NET", raising=False)
    assert sandbox.resolve_unshare_net({"sandbox_unshare_net": "off"}) is False
    assert (
        sandbox.resolve_unshare_net(
            {"sandbox_unshare_net": "plan_only"}, read_only=True
        )
        is True
    )
    assert (
        sandbox.resolve_unshare_net(
            {"sandbox_unshare_net": "plan_only"}, read_only=False, engine="cli"
        )
        is False
    )
    assert (
        sandbox.resolve_unshare_net(
            {"sandbox_unshare_net": "all_runs"}, read_only=False
        )
        is True
    )
    # Legacy environment flag still isolates read-only passes.
    monkeypatch.setenv("HANDOFF_UNSHARE_NET", "1")
    assert (
        sandbox.resolve_unshare_net({"sandbox_unshare_net": "off"}, read_only=True)
        is True
    )
    assert (
        sandbox.resolve_unshare_net({"sandbox_unshare_net": "off"}, read_only=False)
        is False
    )


def _wrap(monkeypatch, tmp_path, **kwargs):
    _bwrap_available(monkeypatch)
    workdir = tmp_path / "work"
    workdir.mkdir(exist_ok=True)
    return sandbox.wrap_command(["true"], workdir=workdir, **kwargs)


def test_wrap_command_caps_private_tmp(monkeypatch, tmp_path):
    argv = _wrap(monkeypatch, tmp_path, tmpfs_size_mb=128)
    assert argv is not None
    index = argv.index("--size")
    assert argv[index + 1] == str(128 * 1024 * 1024)
    assert argv[index + 2] == "--tmpfs"
    assert argv[index + 3] == "/tmp"


def test_wrap_command_omits_tmpfs_size_when_zero(monkeypatch, tmp_path):
    argv = _wrap(monkeypatch, tmp_path, tmpfs_size_mb=0)
    assert argv is not None
    assert "--size" not in argv


def test_wrap_command_adds_pid_namespace_only_when_asked(monkeypatch, tmp_path):
    assert "--unshare-pid" not in _wrap(monkeypatch, tmp_path)
    assert "--unshare-pid" in _wrap(monkeypatch, tmp_path, unshare_pid=True)


# -- _prepare_launch composition ---------------------------------------------

def _launch(monkeypatch, tmp_path, options, *, read_only=False, engine="cli"):
    _bwrap_available(monkeypatch)
    _prlimit_available(monkeypatch)
    workdir = tmp_path / "work"
    workdir.mkdir(exist_ok=True)
    file_path = tmp_path / "handoff.md"
    file_path.write_text("# hi\n", encoding="utf-8")
    manager = SimpleNamespace(_run=None)
    item = {"id": 1, "filename": "handoff.md"}
    return RunManager._prepare_launch(
        manager,
        item,
        "echo hi",
        workdir,
        file_path,
        engine,
        options,
        read_only,
    )


def test_prepare_launch_puts_prlimit_in_front_of_bwrap(monkeypatch, tmp_path):
    _env, launch, launch_options = _launch(
        monkeypatch,
        tmp_path,
        {
            "sandbox_runs": "1",
            "sandbox_memory_limit_mb": "256",
            "sandbox_max_file_size_mb": "5",
        },
    )
    assert launch_options == {"shell": False}
    assert launch[0] == "prlimit"
    assert "--as=268435456" in launch
    assert "--fsize=5242880" in launch
    assert launch[launch.index("--") + 1].endswith("bwrap")
    # The wrapped shell command is still the final argument block.
    assert "echo hi" in launch


def test_prepare_launch_applies_limits_without_sandbox(monkeypatch, tmp_path):
    _env, launch, launch_options = _launch(
        monkeypatch,
        tmp_path,
        {"sandbox_runs": "0", "sandbox_cpu_seconds": "30"},
    )
    assert launch_options == {"shell": False}
    assert launch[0] == "prlimit"
    assert "--cpu=30" in launch
    assert launch[-2:] == ["-c", "echo hi"]
    assert launch[-3].endswith("bash") or launch[-3].endswith("sh")


def test_prepare_launch_refuses_limits_without_prlimit(monkeypatch, tmp_path):
    _bwrap_available(monkeypatch)
    _prlimit_available(monkeypatch, usable=False)
    workdir = tmp_path / "work"
    workdir.mkdir()
    file_path = tmp_path / "handoff.md"
    file_path.write_text("# hi\n", encoding="utf-8")
    manager = SimpleNamespace(_run=None)
    with pytest.raises(RunnerError):
        RunManager._prepare_launch(
            manager,
            {"id": 1, "filename": "handoff.md"},
            "echo hi",
            workdir,
            file_path,
            "cli",
            {"sandbox_runs": "1", "sandbox_memory_limit_mb": "128"},
            False,
        )


# -- audit hardening (fail-closed parsing, float-tolerant limits) -------------

def test_string_zero_disables_sandbox_fail_open_direction(monkeypatch, tmp_path):
    """Regression: bool("0") is True — string "0" must mean confinement OFF."""
    from handoff_runner.runner import _sandbox_enabled
    from handoff_runner.agent.tools import _sandbox_setting_enabled

    for falsy in ("0", "false", "False", "no", "off", "OFF", "", "  "):
        assert _sandbox_enabled(falsy) is False
        assert _sandbox_setting_enabled(falsy) is False
    for truthy in (True, "1", "true", "yes", "on", 1, "anything-unknown"):
        assert _sandbox_enabled(truthy) is True
        assert _sandbox_setting_enabled(truthy) is True
    # Unknown strings stay confined (fail-closed), never silently unconfined.


def test_prepare_launch_string_false_disables_sandbox(monkeypatch, tmp_path):
    _bwrap_available(monkeypatch)
    _prlimit_available(monkeypatch)
    workdir = tmp_path / "work"
    workdir.mkdir(exist_ok=True)
    file_path = tmp_path / "handoff.md"
    file_path.write_text("# hi\n", encoding="utf-8")
    manager = SimpleNamespace(_run=None)
    # No limits, sandbox_runs="false" → plain shell launch, no bwrap/prlimit.
    _env, launch, launch_options = RunManager._prepare_launch(
        manager,
        {"id": 1, "filename": "handoff.md"},
        "echo hi",
        workdir,
        file_path,
        "cli",
        {"sandbox_runs": "false"},
        False,
    )
    assert launch_options["shell"] is True
    assert launch == "echo hi"


def test_float_string_limits_are_floored_not_dropped(monkeypatch):
    _prlimit_available(monkeypatch)
    assert sandbox.limits_from_options({"sandbox_cpu_seconds": "30.9"}) == {"cpu_s": 30}
    assert sandbox.limits_from_options({"sandbox_memory_limit_mb": "inf"}) == {}
    # Absurd values fail closed (passed to prlimit, which refuses) rather
    # than silently running unlimited.
    huge = sandbox.limits_from_options({"sandbox_max_procs": "1e100"})
    assert huge["nproc"] > 16_384


def test_build_prlimit_prefix_never_raises_valueerror(monkeypatch):
    _prlimit_available(monkeypatch)
    # Garbage direct input coerces to off/empty instead of crashing the run.
    assert sandbox.build_prlimit_prefix({"as_mb": "garbage"}) == []
    assert sandbox.build_prlimit_prefix({"cpu_s": "inf"}) == []
