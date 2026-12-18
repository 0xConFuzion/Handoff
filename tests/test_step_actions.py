"""Parser and runner tests for executable markdown step actions.

Actions are markdown tasks whose title starts with ``[action:<type>]`` and
whose body is an optional JSON parameter object. They execute inline with the
steps of a handoff in steps mode.
"""
from __future__ import annotations

import time
from pathlib import Path
from types import SimpleNamespace

import pytest

from handoff_runner import config, task_import
from handoff_runner.plugin_api import BaseProvider, ProviderResult
from handoff_runner.plugin_registry import PluginRegistry
from handoff_runner.runner import RunManager, RunnerError, select_retry_items
from handoff_runner.store import Store

ROOT = Path(__file__).resolve().parents[1]


class RecordingProvider(BaseProvider):
    id = "recording-action"
    name = "Recording action provider"
    version = "1.0.0"
    description = "Records action-aware execution order (test only)."
    model_key = "api_model"
    config_schema = []

    def __init__(self, provider_id: str = "") -> None:
        if provider_id:
            self.id = provider_id
            self.name = provider_id.title()
        self.calls: list[tuple[str, str, int | None, str]] = []
        self.outcomes: dict[str, str] = {}

    def label(self, options: dict) -> str:
        return self.name

    def run(
        self,
        ctx,
        *,
        system_prompt: str = "",
        capture=None,
        read_only: bool = False,
    ) -> ProviderResult:
        item = ctx.item
        model = str(ctx.options.get("api_model") or "")
        title = str(item.get("title") or "")
        self.calls.append((self.id, model, item.get("step_index"), title))
        outcome = self.outcomes.get(title, "success")
        if outcome == "success":
            return ProviderResult("success", 0)
        return ProviderResult("failed", 1, f"{title} failed")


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
def env(tmp_path, monkeypatch):
    monkeypatch.setattr(config, "DATA_DIR", tmp_path / "data")
    registry = PluginRegistry(ROOT / "plugins")
    assert registry.errors == []
    alpha = RecordingProvider("alpha")
    beta = RecordingProvider("beta")
    registry.providers[alpha.id] = alpha
    registry.providers[beta.id] = beta
    store = Store(tmp_path / "app.db")
    handoffs = tmp_path / "handoffs"
    handoffs.mkdir()
    workdir = tmp_path / "work"
    workdir.mkdir()
    backups = tmp_path / "backups"
    manager = RunManager(store, registry)
    try:
        yield SimpleNamespace(
            store=store,
            registry=registry,
            handoffs=handoffs,
            workdir=workdir,
            backups=backups,
            manager=manager,
            alpha=alpha,
            beta=beta,
            tmp=tmp_path,
        )
    finally:
        _wait_idle(manager)
        registry.providers.pop(alpha.id, None)
        registry.providers.pop(beta.id, None)
        manager.shutdown()


def _options(env, **overrides) -> dict:
    options = {
        "engine": "alpha",
        "handoff_dir": str(env.handoffs),
        "workdir": str(env.workdir),
        "backups_dir": str(env.backups),
        "api_model": "alpha-default",
        "per_file_timeout": 10,
        "stop_on_failure": True,
        "backup_before_run": False,
        "backup_per_substep": False,
        "sandbox_runs": False,
        "tool_approval_mode": "never",
        "plugin.alpha.enabled": "1",
        "plugin.beta.enabled": "1",
        "plugin_config": {
            "markdown-tasks": {
                "include_completed": "0",
            }
        },
    }
    options.update(overrides)
    return options


def _queue_file(env, name: str, content: str) -> None:
    (env.handoffs / name).write_text(content, encoding="utf-8")
    env.store.sync_queue(env.handoffs)
    env.store.set_queue_mode(name, "steps")


def _start(env, filenames, **overrides) -> dict:
    snapshot = env.manager.start(filenames, _options(env, **overrides))
    _wait_idle(env.manager)
    return snapshot


def _children(env, run_id: int) -> list[dict]:
    run = env.store.get_run(run_id, include_logs=False)
    return [item for item in run["items"] if item["parent_id"] is not None]


def _parse(text: str):
    registry = PluginRegistry(ROOT / "plugins")
    importer = registry.importer("markdown-tasks")
    source = task_import.source_from_text(text, "actions.md")
    return task_import.preview(importer, {}, source)


# -- parser -----------------------------------------------------------------
def test_parser_reads_actions_from_checkbox_numbered_and_heading_steps():
    checkbox = _parse(
        "# Plan\n\n"
        "- [ ] First task\n"
        "- [ ] [action:backup] Checkpoint\n"
        "- [ ] [action:agent] Switch to beta\n"
        "  {\"engine\": \"beta\", \"model\": \"beta-model\"}\n"
        "- [ ] [action:command] Run checks\n"
        "  {\"command\": \"pytest -q\", \"timeout\": 30}\n"
    )
    tasks = checkbox["tasks"]
    assert [task["kind"] for task in tasks] == ["checkbox", "action", "action", "action"]
    assert tasks[1]["action"] == {"type": "backup"}
    assert tasks[1]["title"] == "Checkpoint"
    assert tasks[2]["action"] == {
        "type": "agent",
        "engine": "beta",
        "model": "beta-model",
    }
    assert tasks[2]["title"] == "Switch to beta"
    assert tasks[3]["action"] == {
        "type": "command",
        "command": "pytest -q",
        "timeout": 30,
    }

    numbered = _parse(
        "# Plan\n\n1. [action:backup] Save state\n2. Prompt\n"
    )
    assert [task["kind"] for task in numbered["tasks"]] == ["action", "numbered"]
    assert numbered["tasks"][0]["action"] == {"type": "backup"}

    headings = _parse(
        "# Plan\n\n## [action:backup] Save state\n\n## Prompt\n"
    )
    assert headings["tasks"][0]["kind"] == "action"
    assert headings["tasks"][0]["title"] == "Save state"
    assert headings["tasks"][0]["action"] == {"type": "backup"}


@pytest.mark.parametrize(
    "markdown, message",
    [
        ("# P\n\n- [ ] [action:nope] X\n", "Unknown step action"),
        ("# P\n\n- [ ] [action:backup] X\n  {bad json}\n", "invalid JSON"),
        ("# P\n\n- [ ] [action:backup] X\n  {\"extra\": 1}\n", "Unsupported field"),
        ("# P\n\n- [ ] [action:agent] X\n  {}\n", "needs an engine, a model"),
        ("# P\n\n- [ ] [action:command] X\n  {\"command\": \"\"}\n", "command is empty"),
        ("# P\n\n- [ ] [action:command] X\n  {\"command\": \"ok\", \"timeout\": 0}\n", "timeout must be between"),
    ],
)
def test_parser_rejects_malformed_actions(markdown, message):
    with pytest.raises(task_import.TaskImportError, match=message):
        _parse(markdown)


def test_step_key_changes_when_action_parameters_change():
    one = _parse("# P\n\n- [ ] [action:command] X\n  {\"command\": \"one\"}\n")
    two = _parse("# P\n\n- [ ] [action:command] X\n  {\"command\": \"two\"}\n")
    assert one["tasks"][0]["key"] != two["tasks"][0]["key"]
    # The marker alias normalises to the same action/key.
    alias = _parse("# P\n\n- [ ] [action:cmd] X\n  {\"command\": \"one\"}\n")
    assert alias["tasks"][0]["key"] == one["tasks"][0]["key"]


# -- execution --------------------------------------------------------------
def test_backup_agent_and_command_actions_run_in_order(env):
    _queue_file(
        env,
        "flow.md",
        "# Flow\n\n"
        "- [ ] First prompt\n"
        "- [ ] [action:backup] Checkpoint\n"
        "- [ ] [action:agent] Switch to beta\n"
        "  {\"engine\": \"beta\", \"model\": \"beta-model\"}\n"
        "- [ ] Second prompt\n"
        "- [ ] [action:command] Write marker\n"
        "  {\"command\": \"printf action-ok > action-marker.txt\"}\n"
        "- [ ] Third prompt\n"
        "- [ ] [action:agent] Change model only\n"
        "  {\"model\": \"beta-second-model\"}\n"
        "- [ ] Fourth prompt\n",
    )
    # Deliberately keep the per-step override setting off: an explicit
    # change-agent action is part of the handoff source and must still work.
    snapshot = _start(
        env, ["flow.md"], enable_step_models=False, backup_before_run=True
    )
    run_id = snapshot["run"]["id"]
    children = _children(env, run_id)

    assert [child["status"] for child in children] == ["success"] * 8
    assert [child["kind"] for child in children] == [
        "task", "action", "action", "task", "action", "task", "action", "task",
    ]
    assert env.alpha.calls == [
        ("alpha", "alpha-default", 1, "First prompt"),
    ]
    assert env.beta.calls == [
        ("beta", "beta-model", 4, "Second prompt"),
        ("beta", "beta-model", 6, "Third prompt"),
        ("beta", "beta-second-model", 8, "Fourth prompt"),
    ]
    assert [child["model"] for child in children if child["kind"] == "task"] == [
        "alpha-default",
        "beta-model",
        "beta-model",
        "beta-second-model",
    ]
    assert children[2]["note"].startswith("Agent →")
    assert children[1]["note"] == "Backup checkpoint saved"
    marker = (env.workdir / "action-marker.txt").read_text(encoding="utf-8")
    assert marker == "action-ok"
    backups = list(env.backups.rglob("*.zip"))
    assert len(backups) >= 2, "automatic + checkpoint backups were not created"
    run = env.manager.snapshot()["run"]
    assert run and run["backups"]
    texts = [entry["text"] for entry in env.manager.snapshot()["logs"]]
    assert any("Agent →" in text for text in texts)
    assert any("$ printf action-ok" in text for text in texts)


def test_retry_of_a_switched_engine_step_replays_preceding_agent_action(env):
    _queue_file(
        env,
        "retry.md",
        "# Retry\n\n"
        "- [ ] [action:agent] Switch to beta\n"
        "  {\"engine\": \"beta\", \"model\": \"beta-model\"}\n"
        "- [ ] First beta step\n"
        "- [ ] Second beta step\n",
    )
    env.beta.outcomes["Second beta step"] = "failed"
    first = _start(env, ["retry.md"])
    run = env.store.get_run(first["run"]["id"], include_logs=False)
    failed = next(
        item
        for item in run["items"]
        if item.get("title") == "Second beta step" and item.get("parent_id")
    )
    filenames, only_steps = select_retry_items(run, [failed["id"]])
    assert filenames == ["retry.md"]
    assert only_steps["retry.md"] == {failed["step_key"]: "beta-model"}

    env.beta.outcomes.clear()
    env.beta.calls.clear()
    env.manager.start(filenames, _options(env), only_steps=only_steps)
    _wait_idle(env.manager)

    assert env.beta.calls == [("beta", "beta-model", 1, "Second beta step")]


def test_unknown_agent_engine_rejects_the_handoff_before_starting(env):
    _queue_file(
        env,
        "bad.md",
        "# Bad\n\n- [ ] [action:agent] Missing\n  {\"engine\": \"ghost\"}\n- [ ] Next\n",
    )
    with pytest.raises(RunnerError, match="Unknown provider"):
        env.manager.start(["bad.md"], _options(env))
    assert env.store.list_runs() == []
    assert env.manager.snapshot()["state"] == "idle"


def test_custom_command_waits_for_approval_and_denial_skips_it(env):
    _queue_file(
        env,
        "deny.md",
        "# Deny\n\n"
        "- [ ] [action:command] Dangerous\n"
        "  {\"command\": \"printf nope > denied-marker.txt\"}\n"
        "- [ ] Later prompt\n",
    )
    snapshot = env.manager.start(
        ["deny.md"], _options(env, tool_approval_mode="auto_safe")
    )
    run_id = snapshot["run"]["id"]
    pending = None
    for _ in range(500):
        pending = env.manager.snapshot().get("pending_approval")
        if pending:
            break
        time.sleep(0.01)
    assert pending is not None
    assert pending["tool_name"] == "run_command"
    assert "denied-marker.txt" in pending["summary"]
    assert env.manager.decide_approval(pending["id"], "deny", "not allowed")
    _wait_idle(env.manager)

    children = _children(env, run_id)
    assert children[0]["status"] == "failed"
    assert children[0]["note"] == "Command denied: not allowed"
    assert children[1]["status"] == "skipped"
    assert not (env.workdir / "denied-marker.txt").exists()
    assert env.alpha.calls == []


def test_backup_action_follows_the_master_backup_switch(env):
    _queue_file(
        env,
        "backup-off.md",
        "# Off\n\n"
        "- [ ] [action:backup] Checkpoint\n"
        "- [ ] Next prompt\n",
    )
    snapshot = _start(env, ["backup-off.md"], backup_before_run=False)
    children = _children(env, snapshot["run"]["id"])
    assert children[0]["status"] == "failed"
    assert children[0]["note"] == "Backups are disabled in Settings."
    assert children[1]["status"] == "skipped"
    assert list(env.backups.rglob("*.zip")) == []
