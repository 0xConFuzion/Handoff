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
    assert "--no-webui" in args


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
