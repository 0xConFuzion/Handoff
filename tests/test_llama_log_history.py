"""Tests for persisting llama-server output as run history.

The managed llama.cpp engine reads its child process output on a background
thread. These tests feed that path directly through the same sink the runner
wires up, without launching a real model server.
"""
from __future__ import annotations

import time
from pathlib import Path

import pytest

from handoff_runner import config
from handoff_runner.engines.llamacpp import LlamaError, LlamaServer
from handoff_runner.llama_log_analysis import analyze_llama_logs
from handoff_runner.plugin_api import BaseProvider, ProviderResult
from handoff_runner.runner import RunManager
from handoff_runner.store import Store


def test_llama_server_lines_reach_the_sink_redacted_by_ansi_only() -> None:
    published: list[tuple[str, dict]] = []
    lines: list[str] = []
    server = LlamaServer(
        lambda event, data: published.append((event, data)),
        line_sink=lines.append,
    )

    server._append_log("\x1b[31merror loading model\x1b[0m\n")
    server._append_log("\x00")
    server._append_log("main: server is listening\n")

    assert lines == ["error loading model", "main: server is listening"]
    assert [event for event, _ in published] == ["llama_log", "llama_log"]
    assert server.status()["logs"] == ["error loading model", "main: server is listening"]


def test_sink_failure_does_not_break_the_reader() -> None:
    lines: list[str] = []

    def exploding_sink(text: str) -> None:
        lines.append(text)
        raise RuntimeError("sink failed")

    server = LlamaServer(lambda *_args: None, line_sink=exploding_sink)
    server._append_log("still readable")

    assert lines == ["still readable"]
    assert server.status()["logs"] == ["still readable"]


class EmittingProvider(BaseProvider):
    """Emits llama-server lines from inside a real run."""

    id = "emitting"
    name = "Emitting provider"
    version = "1.0.0"
    description = "Writes llama-server log lines through the engine (test only)."
    config_schema = []

    def __init__(self, lines: list[str], outcome: str = "success") -> None:
        self.lines = lines
        self.outcome = outcome
        self.gate: object | None = None
        self.started: object | None = None
        self.server_config: dict | None = None

    def label(self, options: dict) -> str:
        return "Emitting provider"

    def run(
        self,
        ctx,
        *,
        system_prompt: str = "",
        capture=None,
        read_only: bool = False,
    ) -> ProviderResult:
        if self.started is not None:
            self.started.set()
        if self.gate is not None:
            self.gate.wait(5)
        if self.server_config is not None:
            try:
                ctx.llama.ensure_running(self.server_config)
            except LlamaError:
                return ProviderResult("failed", 1, "fake server exited")
        for line in self.lines:
            ctx.llama._append_log(line)
        return ProviderResult(self.outcome, 0 if self.outcome == "success" else 1)


class FakeRegistry:
    def __init__(self, provider: EmittingProvider) -> None:
        self._provider = provider

    def provider(self, engine: str):
        return self._provider if engine == self._provider.id else None

    def provider_enabled(self, engine: str, options: dict) -> bool:
        return engine == self._provider.id

    def secret_keys(self) -> set[str]:
        return set()

    def enabled_workflows(self, options: dict) -> list:
        return []

    def workflow_config(self, workflow_id: str, options: dict) -> dict:
        return {}

    #: Present in the registry API added by the MCP tool-sources work. The
    #: fake stays usable whether or not that change has landed on main.
    def enabled_tool_sources(self, options: dict) -> list:
        return []


def _wait_idle(manager: RunManager, timeout: float = 10.0) -> None:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        if manager.snapshot()["state"] == "idle":
            thread = manager._thread
            if thread is not None:
                thread.join(timeout=max(0.05, deadline - time.monotonic()))
            return
        time.sleep(0.01)
    raise AssertionError("run did not finish")


@pytest.fixture()
def env(tmp_path: Path, monkeypatch):
    monkeypatch.setattr(config, "DATA_DIR", tmp_path / "data")
    store = Store(tmp_path / "app.db")
    handoffs = tmp_path / "handoffs"
    handoffs.mkdir()
    workdir = tmp_path / "work"
    workdir.mkdir()
    (handoffs / "one.md").write_text("# one\n", encoding="utf-8")
    provider = EmittingProvider(
        [
            "llama_model_loader: loaded meta data",
            "\x1b[31mCUDA error: out of memory\x1b[0m",
            "failed to allocate KV cache",
            "main: server is listening on 127.0.0.1:8090",
        ]
    )
    manager = RunManager(store, FakeRegistry(provider))
    try:
        yield {
            "store": store,
            "manager": manager,
            "handoffs": handoffs,
            "workdir": workdir,
            "provider": provider,
        }
    finally:
        _wait_idle(manager)
        manager.shutdown()


def _options(env: dict) -> dict:
    return {
        "engine": env["provider"].id,
        "handoff_dir": str(env["handoffs"]),
        "workdir": str(env["workdir"]),
        "per_file_timeout": 10,
        "stop_on_failure": True,
        "backup_before_run": False,
        "sandbox_runs": False,
        "tool_approval_mode": "auto_safe",
    }


def _run(env: dict) -> int:
    snapshot = env["manager"].start(["one.md"], _options(env))
    _wait_idle(env["manager"])
    return snapshot["run"]["id"]


def test_run_history_keeps_llama_server_lines(env) -> None:
    run_id = _run(env)

    logs = env["store"].get_stream_logs(run_id, "llama")

    assert [log["text"] for log in logs] == [
        "llama_model_loader: loaded meta data",
        "CUDA error: out of memory",
        "failed to allocate KV cache",
        "main: server is listening on 127.0.0.1:8090",
    ]
    assert {log["stream"] for log in logs} == {"llama"}
    assert all(log["item_id"] is not None for log in logs)


def test_history_capture_is_always_enabled(env) -> None:
    # The Live output window can be hidden, and legacy installs may still have
    # the old llama_log_history toggle stored; history capture must keep going.
    env["store"].set_settings({"llama_log_history": "0", "llama_log_window": "0"})

    run_id = _run(env)

    logs = env["store"].get_stream_logs(run_id, "llama")
    assert [log["text"] for log in logs] == [
        "llama_model_loader: loaded meta data",
        "CUDA error: out of memory",
        "failed to allocate KV cache",
        "main: server is listening on 127.0.0.1:8090",
    ]


def test_history_capture_respects_the_line_cap(env) -> None:
    env["store"].set_settings({"llama_log_max_lines": "100"})
    env["provider"].lines = [f"line {index}" for index in range(150)]

    run_id = _run(env)

    logs = env["store"].get_stream_logs(run_id, "llama")

    assert len(logs) == 100
    assert [log["text"] for log in logs] == [f"line {index}" for index in range(100)]


def test_cap_setting_is_clamped_to_schema_bounds() -> None:
    from handoff_runner.runner import _llama_log_settings

    assert _llama_log_settings({"llama_log_history": "0"})[0] is True
    assert _llama_log_settings({"llama_log_max_lines": "2"})[1] == 100
    assert _llama_log_settings({"llama_log_max_lines": "0"})[1] == 100
    assert _llama_log_settings({"llama_log_max_lines": "-5"})[1] == 100
    assert _llama_log_settings({"llama_log_max_lines": "999999999"})[1] == 100_000
    assert _llama_log_settings({"llama_log_max_lines": "5000"})[1] == 5000


def test_failed_model_load_is_detected_in_history(env) -> None:
    env["provider"].lines = [
        "llama_model_loader: failed to load model from bad.gguf",
        "llama-server stopped unexpectedly (exit code 1).",
    ]
    env["provider"].outcome = "failed"

    run_id = _run(env)

    logs = env["store"].get_stream_logs(run_id, "llama")
    categories = [issue["category"] for issue in analyze_llama_logs(logs)]

    assert categories == ["model_load", "server_exit"]


def test_llama_lines_outside_a_run_are_not_persisted(env) -> None:
    manager = env["manager"]

    manager._on_llama_line("CUDA error: outside a run")

    assert env["store"].list_runs() == []


def test_line_cap_records_a_truncation_marker(env) -> None:
    env["store"].set_settings({"llama_log_max_lines": "100"})
    env["provider"].lines = [f"line {index}" for index in range(150)]

    run_id = _run(env)

    llama = env["store"].get_stream_logs(run_id, "llama")
    assert len(llama) == 100
    system = env["store"].get_stream_logs(run_id, "system")
    markers = [log["text"] for log in system if "truncated" in log["text"]]
    assert markers == [
        "llama-server output truncated after 100 lines; later output is not stored."
    ]


def test_lines_emitted_while_stopping_are_persisted(env) -> None:
    import threading

    provider = env["provider"]
    provider.lines = ["shutdown: CUDA error: driver shutting down"]
    provider.outcome = "cancelled"
    provider.gate = threading.Event()
    provider.started = threading.Event()

    snapshot = env["manager"].start(["one.md"], _options(env))
    run_id = snapshot["run"]["id"]
    assert provider.started.wait(5), "provider never started"
    assert env["manager"].stop() is True
    provider.gate.set()
    _wait_idle(env["manager"])

    logs = env["store"].get_stream_logs(run_id, "llama")
    assert [log["text"] for log in logs] == [
        "shutdown: CUDA error: driver shutting down"
    ]


def test_real_reader_thread_output_is_persisted(env, tmp_path: Path) -> None:
    """The subprocess reader thread feeds the sink, not just direct calls."""
    script = tmp_path / "fake-llama-server.sh"
    script.write_text(
        "#!/bin/sh\n"
        "echo 'llama_model_loader: loading model'\n"
        "echo 'error loading model: bad magic'\n"
        "sleep 0.2\n"
        "exit 1\n",
        encoding="utf-8",
    )
    script.chmod(0o755)
    model = tmp_path / "broken.gguf"
    model.write_bytes(b"GGUF")

    env["provider"].server_config = {
        "binary": str(script),
        "model_path": str(model),
        "port": 18099,
        "load_timeout": 5,
    }

    run_id = _run(env)

    texts = [
        log["text"] for log in env["store"].get_stream_logs(run_id, "llama")
    ]
    assert any("error loading model" in text for text in texts)
    assert any("stopped unexpectedly" in text for text in texts)


def test_llama_history_redacts_configured_secrets(env) -> None:
    secret = "sk-test-llama-secret-1234"
    env["provider"].lines = [f"request failed for key {secret}"]
    options = _options(env)
    options["api_key"] = secret

    snapshot = env["manager"].start(["one.md"], options)
    _wait_idle(env["manager"])

    texts = [
        log["text"]
        for log in env["store"].get_stream_logs(snapshot["run"]["id"], "llama")
    ]
    assert texts
    assert all(secret not in text for text in texts)
    assert any("••••••" in text for text in texts)


def test_run_records_llama_issue_counts_for_the_history_badge(env) -> None:
    env["provider"].lines = [
        "main: server is listening",
        "CUDA error: illegal memory access",
        "context shift, n_past = 8192",
        "context shift, n_past = 8000",
    ]

    run_id = _run(env)

    run = env["store"].get_run(run_id)
    assert run["llama_errors"] == 1
    assert run["llama_warnings"] == 2


def test_run_without_llama_problems_has_zero_counts(env) -> None:
    env["provider"].lines = ["main: server is listening on 127.0.0.1:8090"]

    run_id = _run(env)

    run = env["store"].get_run(run_id)
    assert run["llama_errors"] == 0
    assert run["llama_warnings"] == 0
