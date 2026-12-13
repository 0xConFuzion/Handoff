"""Unit tests for llama-server capability probing and flag filtering."""
from __future__ import annotations

import os
import stat

import pytest

from handoff_runner.engines import llamacpp
from handoff_runner.engines.llamacpp import (
    LlamaError,
    LlamaServer,
    ServerCapabilities,
    _ServerExited,
    build_server_args,
    cached_capabilities,
    probe_capabilities,
)

CANNED_HELP = """\
usage: llama-server [options]

  -m, --model MODEL           model path
  -c, --ctx-size N            size of the prompt context (default: 8192)
  -b, --batch-size N          logical maximum batch size (default: 2048)
  -ub, --ubatch-size N        physical maximum batch size (default: 512)
  -fa, --flash-attn [on|off|auto]
                              set Flash Attention use
  -ctk, --cache-type-k TYPE   KV cache data type for K
  --jinja                     enable Jinja templating
  --no-mmap                   do not memory-map the model
  --mlock                     lock the model in RAM
"""


@pytest.fixture
def cfg(tmp_path):
    binary = tmp_path / "llama-server"
    binary.write_text("#!/bin/sh\n")
    model = tmp_path / "model.gguf"
    model.write_bytes(b"gguf")
    return {"binary": str(binary), "model_path": str(model)}


def test_from_help_collects_both_spellings():
    caps = ServerCapabilities.from_help(CANNED_HELP)
    assert caps.supports("--flash-attn")
    assert caps.supports("-fa")
    assert caps.supports("--jinja")
    assert not caps.supports("--parallel")
    assert not caps.supports("-np")


def test_takes_value_forms():
    caps = ServerCapabilities.from_help(CANNED_HELP)
    assert caps.takes_value("--flash-attn")  # [on|off|auto]
    assert caps.takes_value("--ctx-size")  # N
    assert caps.takes_value("--cache-type-k")  # TYPE
    assert not caps.takes_value("--jinja")  # bare flag
    assert not caps.takes_value("--no-such-flag")


def test_unsupported_first_class_flags_are_skipped(cfg):
    caps = ServerCapabilities.from_help("-m, --model MODEL\n")
    cfg.update(
        {
            "flash_attn": "on",
            "kv_type_k": "q8_0",
            "batch_size": "512",
            "jinja": "off",
            "mlock": "1",
            "cache_reuse": "256",
            "capabilities": caps,
        }
    )
    args, _b, _m, _p, skipped = build_server_args(cfg)
    for flag in ("-fa", "-ctk", "-b", "--mlock", "--cache-reuse"):
        assert flag not in args
    assert "--flash-attn" in skipped
    assert "--cache-type-k" in skipped
    assert "--batch-size" in skipped
    assert "--mlock" in skipped
    assert "--cache-reuse" in skipped


def test_supported_flags_pass_through(cfg):
    caps = ServerCapabilities.from_help(CANNED_HELP)
    cfg.update(
        {
            "flash_attn": "on",
            "kv_type_k": "q8_0",
            "batch_size": "512",
            "mlock": "1",
            "capabilities": caps,
        }
    )
    args, _b, _m, _p, skipped = build_server_args(cfg, jinja=True)
    assert skipped == []
    for flag in ("-fa", "-ctk", "-b", "--mlock", "--jinja"):
        assert flag in args


def test_old_bare_flash_attn_form(cfg):
    caps = ServerCapabilities.from_help("--flash-attn\n  enable flash attention\n")
    cfg.update({"flash_attn": "on", "capabilities": caps})
    args, *_rest, skipped = build_server_args(cfg)
    assert skipped == []
    assert args.count("--flash-attn") == 1
    assert "on" not in args
    cfg["flash_attn"] = "off"
    args, *_rest, skipped = build_server_args(cfg)
    assert "--flash-attn" not in args
    assert skipped == []


def test_unknown_capabilities_pass_everything_through(cfg):
    cfg.update({"flash_attn": "on", "batch_size": "512", "mlock": "1"})
    args, _b, _m, _p, skipped = build_server_args(cfg, jinja=True)
    assert skipped == []
    for flag in ("-fa", "-b", "--mlock", "--jinja"):
        assert flag in args


def test_unsupported_extra_args_fail_fast(cfg):
    caps = ServerCapabilities.from_help("-m, --model MODEL\n")
    cfg.update({"extra_args": "--cache-reuse 256", "capabilities": caps})
    with pytest.raises(LlamaError, match="does not support"):
        build_server_args(cfg)


def test_extra_arg_values_are_not_checked_as_flags(cfg):
    caps = ServerCapabilities.from_help("-m, --model MODEL\n  -c, --ctx-size N\n")
    cfg.update({"extra_args": "-c 4096", "capabilities": caps})
    args, _b, _m, _p, skipped = build_server_args(cfg)
    assert "-c" in args and "4096" in args


def _server():
    return LlamaServer(publish=lambda *args: None)


def test_probe_parses_fake_binary(tmp_path, monkeypatch):
    script = tmp_path / "fake-server"
    script.write_text("#!/bin/sh\necho faux help --jinja\n")
    script.chmod(script.stat().st_mode | stat.S_IEXEC)
    monkeypatch.setattr(llamacpp, "_capabilities_cache", {})
    caps = probe_capabilities(script)
    assert caps is not None
    assert caps.supports("--jinja")
    # Second call hits the cache: same object, no new process.
    assert probe_capabilities(script) is caps
    assert cached_capabilities(str(script)) == ["--jinja"]


def test_probe_failure_means_unknown(tmp_path, monkeypatch):
    script = tmp_path / "quiet-server"
    script.write_text("#!/bin/sh\nexit 1\n")
    script.chmod(script.stat().st_mode | stat.S_IEXEC)
    monkeypatch.setattr(llamacpp, "_capabilities_cache", {})
    assert probe_capabilities(script) is None


def test_probe_cache_invalidated_by_replacement(tmp_path, monkeypatch):
    script = tmp_path / "swap-server"
    script.write_text("#!/bin/sh\necho one\n")
    script.chmod(script.stat().st_mode | stat.S_IEXEC)
    monkeypatch.setattr(llamacpp, "_capabilities_cache", {})
    first = probe_capabilities(script)
    assert first is not None
    script.write_text("#!/bin/sh\necho two --jinja\n")
    stamp = script.stat().st_mtime_ns + 2_000_000_000
    os.utime(script, ns=(stamp, stamp))
    second = probe_capabilities(script)
    assert second is not None and second is not first
    assert second.supports("--jinja")


def test_jinja_auto_skips_probe_unsupported(cfg, monkeypatch):
    cfg["jinja"] = "auto"
    server = _server()
    calls = []

    def fake_spawn(args, _binary, _model, _port, _config, _stop):
        calls.append(list(args))

    def fake_probe(_binary):
        return ServerCapabilities.from_help("-m, --model MODEL\n")

    monkeypatch.setattr(server, "_spawn_and_wait", fake_spawn)
    monkeypatch.setattr(llamacpp, "probe_capabilities", fake_probe)
    server._start_locked(cfg)
    assert len(calls) == 1
    assert "--jinja" not in calls[0]


def test_jinja_on_unsupported_fails_fast(cfg, monkeypatch):
    cfg["jinja"] = "on"
    server = _server()
    monkeypatch.setattr(
        llamacpp, "probe_capabilities", lambda _b: ServerCapabilities.from_help("")
    )
    with pytest.raises(LlamaError, match="does not support --jinja"):
        server._start_locked(cfg)


def test_load_mode_replaces_mmap_flags_on_new_builds(cfg):
    caps = ServerCapabilities.from_help("--load-mode MODE\n  how to load the model\n")
    cfg.update({"mmap": "0", "mlock": "0", "capabilities": caps})
    args, *_rest, skipped = build_server_args(cfg)
    assert "--load-mode" in args and "none" in args
    assert "--no-mmap" not in args
    assert skipped == []

    cfg.update({"mmap": "1", "mlock": "1"})
    args, *_rest, skipped = build_server_args(cfg)
    assert "mmap+mlock" in args
    assert "--mlock" not in args

    cfg.update({"mmap": "1", "mlock": "0"})
    args, *_rest, skipped = build_server_args(cfg)
    assert "--load-mode" not in args


def test_old_builds_keep_mmap_flags(cfg):
    caps = ServerCapabilities.from_help("--no-mmap\n  do not memory-map\n--mlock\n  lock in RAM\n")
    cfg.update({"mmap": "0", "mlock": "1", "capabilities": caps})
    args, *_rest, skipped = build_server_args(cfg)
    assert "--no-mmap" in args and "--mlock" in args
    assert "--load-mode" not in args
    assert skipped == []


def test_no_ui_preferred_when_supported(cfg):
    caps = ServerCapabilities.from_help("--no-ui\n  disable web UI\n")
    cfg.update({"capabilities": caps})
    args, *_rest, _skipped = build_server_args(cfg)
    assert "--no-ui" in args
    assert "--no-webui" not in args


def test_no_webui_fallback_without_capabilities(cfg):
    args, *_rest, _skipped = build_server_args(cfg)
    assert "--no-webui" in args


def test_extra_jinja_suppresses_managed_flag(cfg):
    cfg.update({"jinja": "on", "extra_args": "--jinja"})
    args, *_rest, _skipped = build_server_args(cfg, jinja=True)
    assert args.count("--jinja") == 1
