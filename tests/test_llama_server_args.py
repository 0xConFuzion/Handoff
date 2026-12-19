"""Unit tests for llama-server argv building, sampling payloads, and jinja fallback."""
from __future__ import annotations

import pytest

from handoff_runner.engines import llamacpp
from handoff_runner.engines.llamacpp import (
    LlamaError,
    LlamaServer,
    _ServerExited,
    build_sampling_params,
    build_server_args,
)


@pytest.fixture
def cfg(tmp_path):
    binary = tmp_path / "llama-server"
    binary.write_text("#!/bin/sh\n")
    model = tmp_path / "model.gguf"
    model.write_bytes(b"gguf")
    return {"binary": str(binary), "model_path": str(model)}


def base_argv(cfg):
    args, _binary, _model, port, _skipped = build_server_args(cfg)
    return args


def test_defaults_omit_all_tuning_flags(cfg):
    args = base_argv(cfg)
    for flag in (
        "-fa", "-ctk", "-ctv", "-b", "-ub", "-np", "--jinja",
        "--no-mmap", "--mlock", "-sm", "-ts", "-mg", "--cache-reuse",
    ):
        assert flag not in args
    assert "--metrics" in args
    assert "--no-webui" in args


def test_metrics_flag_is_only_passed_when_supported(cfg):
    from handoff_runner.engines.llamacpp import ServerCapabilities

    cfg["capabilities"] = ServerCapabilities.from_help("--help --no-ui --metrics")
    args, _binary, _model, _port, _skipped = build_server_args(cfg)
    assert "--metrics" in args

    cfg["capabilities"] = ServerCapabilities.from_help("--help --no-ui")
    args, _binary, _model, _port, _skipped = build_server_args(cfg)
    assert "--metrics" not in args


def test_full_tuning_flags(cfg):
    cfg.update(
        {
            "ctx": 4096,
            "gpu_layers": "99",
            "threads": "8",
            "flash_attn": "on",
            "kv_type_k": "q8_0",
            "kv_type_v": "q4_0",
            "batch_size": "512",
            "ubatch_size": "256",
            "parallel": "2",
            "mmap": "0",
            "mlock": "1",
            "split_mode": "layer",
            "tensor_split": "3,1",
            "main_gpu": "1",
            "cache_reuse": "256",
        }
    )
    args, _binary, _model, port, _skipped = build_server_args(cfg, jinja=True)
    assert port == 8090
    for expected in [
        "-c", "4096", "-ngl", "99", "-t", "8",
        "-fa", "on", "-ctk", "q8_0", "-ctv", "q4_0",
        "-b", "512", "-ub", "256", "-np", "2", "--jinja",
        "--no-mmap", "--mlock", "-sm", "layer", "-ts", "3,1",
        "-mg", "1", "--cache-reuse", "256",
    ]:
        assert expected in args


def test_flash_off_and_defaults(cfg):
    cfg.update({"flash_attn": "off", "kv_type_k": "default", "split_mode": "default"})
    args = base_argv(cfg)
    assert "-fa" in args and "off" in args
    assert "-ctk" not in args
    assert "-sm" not in args


def test_mmap_mlock_defaults(cfg):
    cfg.update({"mmap": "1", "mlock": "0"})
    args = base_argv(cfg)
    assert "--no-mmap" not in args
    assert "--mlock" not in args


def test_bad_numbers_rejected(cfg):
    cfg.update({"batch_size": "lots"})
    with pytest.raises(LlamaError):
        build_server_args(cfg)


def test_missing_files_rejected(tmp_path):
    with pytest.raises(LlamaError):
        build_server_args({"binary": "", "model_path": ""})
    with pytest.raises(LlamaError):
        build_server_args(
            {"binary": str(tmp_path / "nope"), "model_path": str(tmp_path / "nope2")}
        )


def test_blocked_extra_args_still_rejected(cfg):
    cfg.update({"extra_args": "--port 1234"})
    with pytest.raises(LlamaError, match="not allowed"):
        build_server_args(cfg)


def test_sampling_defaults_empty():
    assert build_sampling_params() == {}


def test_sampling_fields():
    params = build_sampling_params(seed=42, top_k=40, top_p=0.9, repeat_penalty=1.1)
    assert params == {"seed": 42, "top_k": 40, "top_p": 0.9, "repeat_penalty": 1.1}


def _server():
    return LlamaServer(publish=lambda *args: None)


def test_jinja_auto_falls_back_without_jinja(cfg, monkeypatch):
    cfg["jinja"] = "auto"
    server = _server()
    calls = []

    def fake_spawn(args, _binary, _model, _port, _config, _stop):
        calls.append(list(args))
        if len(calls) == 1:
            raise _ServerExited("boom")

    monkeypatch.setattr(server, "_spawn_and_wait", fake_spawn)
    server._start_locked(cfg)
    assert len(calls) == 2
    assert "--jinja" in calls[0]
    assert "--jinja" not in calls[1]


def test_jinja_on_does_not_retry(cfg, monkeypatch):
    cfg["jinja"] = "on"
    server = _server()

    def fake_spawn(*_args, **_kwargs):
        raise _ServerExited("boom")

    monkeypatch.setattr(server, "_spawn_and_wait", fake_spawn)
    with pytest.raises(LlamaError, match="boom"):
        server._start_locked(cfg)


def test_jinja_off_never_passes_flag(cfg, monkeypatch):
    cfg["jinja"] = "off"
    server = _server()
    calls = []

    def fake_spawn(args, *_args, **_kwargs):
        calls.append(list(args))

    monkeypatch.setattr(server, "_spawn_and_wait", fake_spawn)
    server._start_locked(cfg)
    assert len(calls) == 1
    assert "--jinja" not in calls[0]


def _free_port() -> int:
    import socket as _socket

    probe = _socket.socket(_socket.AF_INET, _socket.SOCK_STREAM)
    try:
        probe.bind(("127.0.0.1", 0))
        return int(probe.getsockname()[1])
    finally:
        probe.close()


def test_check_port_bindable_free_port():
    from handoff_runner.engines.llamacpp import check_port_bindable

    check_port_bindable(_free_port())  # must not raise


def test_check_port_bindable_in_use():
    import socket as _socket

    from handoff_runner.engines.llamacpp import check_port_bindable

    holder = _socket.socket(_socket.AF_INET, _socket.SOCK_STREAM)
    try:
        holder.bind(("127.0.0.1", 0))
        port = int(holder.getsockname()[1])
        with pytest.raises(LlamaError, match="already in use"):
            check_port_bindable(port)
    finally:
        holder.close()


def test_check_port_bindable_denied_maps_to_actionable_error(monkeypatch):
    import errno
    import socket as _socket

    from handoff_runner.engines import llamacpp as engine

    for denied in (errno.EACCES, 10013):  # POSIX + Windows (WSAEACCES)
        class _DeniedSocket:
            def bind(self, _address):
                raise OSError(denied, "permission denied")

            def close(self):
                pass

        monkeypatch.setattr(_socket, "socket", lambda *args, **kwargs: _DeniedSocket())
        with pytest.raises(LlamaError, match="nothing is listening"):
            engine.check_port_bindable(8090)


def test_start_locked_moves_aside_from_busy_port(cfg, monkeypatch):
    import socket as _socket

    holder = _socket.socket(_socket.AF_INET, _socket.SOCK_STREAM)
    try:
        holder.bind(("127.0.0.1", 0))
        busy = int(holder.getsockname()[1])
        cfg["port"] = busy
        server = _server()
        seen = []

        def fake_spawn(args, *_args, **_kwargs):
            seen.append(list(args))

        monkeypatch.setattr(server, "_spawn_and_wait", fake_spawn)
        server._start_locked(cfg)
        assert len(seen) == 1
        port_flag = seen[0][seen[0].index("--port") + 1]
        assert int(port_flag) != busy
    finally:
        holder.close()


def test_start_locked_reports_av_when_nothing_binds(cfg, monkeypatch):
    from handoff_runner.engines import llamacpp as engine

    monkeypatch.setattr(engine, "_port_bindable", lambda port: False)
    server = _server()
    with pytest.raises(LlamaError, match="intercepting"):
        server._start_locked(cfg)


def test_ensure_running_reuses_server_when_requested_port_blocked(cfg, monkeypatch):
    import socket as _socket

    from handoff_runner.engines import llamacpp as engine

    holder = _socket.socket(_socket.AF_INET, _socket.SOCK_STREAM)
    try:
        holder.bind(("127.0.0.1", 0))
        blocked = int(holder.getsockname()[1])
        cfg["port"] = blocked
        server = _server()
        with server._lock:
            server._state = "running"
            server._binary = cfg["binary"]
            server._model = cfg["model_path"]
            server._port = blocked + 1
        monkeypatch.setattr(server, "_health", lambda url: True)

        def _must_not_start(*_args, **_kwargs):
            raise AssertionError("healthy server must be reused, not restarted")

        monkeypatch.setattr(server, "_start_locked", _must_not_start)
        status = server.ensure_running(cfg)
        assert status["state"] == "running"
    finally:
        holder.close()


def test_resolve_server_port_skips_blocked_range(monkeypatch):
    from handoff_runner.engines import llamacpp as engine

    monkeypatch.setattr(engine, "_port_bindable", lambda port: port >= 8092)
    assert engine.resolve_server_port(8090) == 8092
    assert engine.resolve_server_port(8095) == 8095


def test_resolve_server_port_fails_closed_when_all_blocked(monkeypatch):
    from handoff_runner.engines import llamacpp as engine

    monkeypatch.setattr(engine, "_port_bindable", lambda port: False)
    with pytest.raises(LlamaError, match="intercepting"):
        engine.resolve_server_port(8090, tries=5)


def _bind_crash_server(monkeypatch, cfg):
    """Drive _start_locked into the bind-crash path with a fake dead proc."""
    import io

    from handoff_runner.engines import llamacpp as engine

    bind_line = (
        "E srv         start: couldn't bind HTTP server socket, "
        "hostname: 127.0.0.1, port: 8090\n"
    )

    class _DeadProc:
        pid = 4242
        returncode = 1

        def __init__(self):
            # Fresh buffer per spawn, like a real pipe.
            self.stdout = io.StringIO(bind_line)

        def poll(self):
            return 1

        def wait(self, timeout=None):
            return 1

    monkeypatch.setattr(
        engine.subprocess, "Popen", lambda *args, **kwargs: _DeadProc()
    )
    return _server()


def test_spawn_reports_per_process_block_when_port_still_free(cfg, monkeypatch):
    _bind_crash_server(monkeypatch, cfg)
    from handoff_runner.engines import llamacpp as engine  # noqa: F401

    server = _server()
    cfg["port"] = _free_port()  # preflight passes; the crash path still runs.
    with pytest.raises(LlamaError, match="allowlist"):
        server._start_locked(cfg)


def test_spawn_reports_race_when_port_taken_since_check(cfg, monkeypatch):
    import socket as socket_module

    _bind_crash_server(monkeypatch, cfg)
    server = _server()
    cfg["port"] = _free_port()
    orig_socket = socket_module.socket
    calls = {"probes": 0}
    server._taken_holder = None

    def _counting_socket(*args, **kwargs):
        calls["probes"] += 1
        if calls["probes"] == 2:
            # Occupy the port just before the failure-time re-probe runs.
            # Probe 1 is the preflight (passes: port is free); the re-probe
            # then sees EADDRINUSE, i.e. a lost race.
            taken = orig_socket(*args, **kwargs)
            taken.bind(("127.0.0.1", cfg["port"]))
            server._taken_holder = taken
        return orig_socket(*args, **kwargs)

    monkeypatch.setattr(socket_module, "socket", _counting_socket)
    try:
        with pytest.raises(LlamaError, match="taken between the check"):
            server._start_locked(cfg)
        assert calls["probes"] >= 2
    finally:
        if server._taken_holder is not None:
            server._taken_holder.close()


def test_bind_failure_does_not_retry_without_jinja(cfg, monkeypatch):
    server = _server()
    calls = []

    def fake_spawn(*_args, **_kwargs):
        from handoff_runner.engines.llamacpp import _ServerExited as _SE

        calls.append(True)
        raise _SE("llama-server exited with code 1: couldn't bind (port busy)")

    monkeypatch.setattr(server, "_spawn_and_wait", fake_spawn)
    with pytest.raises(LlamaError):
        server._start_locked(cfg)
    assert len(calls) == 1


def test_non_bind_failure_still_retries_without_jinja(cfg, monkeypatch):
    server = _server()
    calls = []

    def fake_spawn(*_args, **_kwargs):
        from handoff_runner.engines.llamacpp import _ServerExited as _SE

        calls.append(True)
        raise _SE("llama-server exited with code 1: some model error")

    monkeypatch.setattr(server, "_spawn_and_wait", fake_spawn)
    with pytest.raises(LlamaError):
        server._start_locked(cfg)
    assert len(calls) == 2


def test_thinking_flags_default_off_and_enabled(cfg):
    default_args = base_argv(cfg)
    for flag in ("--reasoning", "--reasoning-effort", "--reasoning-budget", "--reasoning-format"):
        assert flag not in default_args

    cfg.update(
        {
            "reasoning": "off",
            "reasoning_effort": "high",
            "reasoning_budget": "256",
            "reasoning_format": "deepseek",
        }
    )
    args = base_argv(cfg)
    assert ["--reasoning", "off"] == args[args.index("--reasoning"):args.index("--reasoning") + 2]
    assert ["--reasoning-effort", "high"] == args[args.index("--reasoning-effort"):args.index("--reasoning-effort") + 2]
    assert ["--reasoning-budget", "256"] == args[args.index("--reasoning-budget"):args.index("--reasoning-budget") + 2]
    assert ["--reasoning-format", "deepseek"] == args[args.index("--reasoning-format"):args.index("--reasoning-format") + 2]


def test_thinking_budget_zero_is_forwarded(cfg):
    cfg["reasoning_budget"] = "0"
    args = base_argv(cfg)
    assert args[args.index("--reasoning-budget") + 1] == "0"


@pytest.mark.parametrize(
    ("key", "value"),
    [
        ("reasoning", "sometimes"),
        ("reasoning_effort", "extreme"),
        ("reasoning_budget", "lots"),
        ("reasoning_budget", "-2"),
        ("reasoning_format", "xml"),
    ],
)
def test_invalid_thinking_settings_are_rejected(cfg, key, value):
    cfg[key] = value
    with pytest.raises(LlamaError):
        build_server_args(cfg)
