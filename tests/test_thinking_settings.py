"""Engine thinking/reasoning settings: OpenCode, llama.cpp, and Local API."""
from __future__ import annotations

import json
import threading

from handoff_runner import config
from handoff_runner.engines import openai_api, opencode
from handoff_runner.plugin_api import ProviderContext
from handoff_runner.providers.local_api import LocalApiProvider
from tests.agent_mock_server import MockOpenAIServer, delta


def test_thinking_defaults_are_present() -> None:
    settings = config.default_settings()
    assert settings["opencode_thinking"] == "0"
    assert settings["llama_reasoning"] == "auto"
    assert settings["llama_reasoning_effort"] == "default"
    assert settings["llama_reasoning_budget"] == "-1"
    assert settings["llama_reasoning_format"] == "auto"
    assert settings["api_thinking"] == "auto"
    assert settings["api_reasoning_effort"] == "default"


def test_opencode_thinking_passes_flag(tmp_path) -> None:
    fake = tmp_path / "opencode"
    fake.write_text("#!/bin/sh\nexit 0\n", encoding="utf-8")
    fake.chmod(0o755)
    without = opencode.build_command(
        binary=str(fake), content="x", filename="a.md", file_path="/tmp/a.md"
    )
    assert "--thinking" not in without
    with_flag = opencode.build_command(
        binary=str(fake), content="x", filename="a.md", file_path="/tmp/a.md",
        thinking=True,
    )
    assert "--thinking" in with_flag


def test_openai_api_thinking_request_fields() -> None:
    events = [delta(content="ok"), delta(finish_reason="stop")]
    with MockOpenAIServer([events], mode="sse") as server:
        openai_api.chat_stream(
            server.base_url,
            "m",
            "hi",
            reasoning_effort="high",
            chat_template_kwargs={"enable_thinking": False},
        )
        assert server.requests[0]["reasoning_effort"] == "high"
        assert server.requests[0]["chat_template_kwargs"] == {"enable_thinking": False}
    with MockOpenAIServer([events], mode="sse") as server:
        openai_api.chat_stream(server.base_url, "m", "hi")
        assert "reasoning_effort" not in server.requests[0]
        assert "chat_template_kwargs" not in server.requests[0]


def test_local_api_provider_forwards_thinking_options(tmp_path) -> None:
    handoff = tmp_path / "task.md"
    handoff.write_text("# Task\n", encoding="utf-8")
    events = [delta(content="done"), delta(finish_reason="stop")]
    with MockOpenAIServer([events], mode="sse") as server:
        ctx = ProviderContext(
            run_id=1,
            item={"id": 1, "filename": handoff.name},
            path=handoff,
            workdir=tmp_path,
            options={
                "api_base_url": server.base_url,
                "api_model": "m",
                "api_thinking": "on",
                "api_reasoning_effort": "medium",
                "local_max_steps": 2,
                "per_file_timeout": 30,
            },
            stop_event=threading.Event(),
            llama=None,
            log=lambda *_a, **_k: None,
            process_runner=lambda *_a, **_k: ("success", 0, None),
            max_steps=2,
            request_approval=lambda _call: "allow",
        )
        result = LocalApiProvider().run(ctx)
        assert result.status == "success"
        assert server.requests[0]["chat_template_kwargs"] == {"enable_thinking": True}
        assert server.requests[0]["reasoning_effort"] == "medium"
