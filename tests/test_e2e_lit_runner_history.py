"""Focused Lit Playwright coverage for real runs, approvals, and history.

Drives the Lit queue/runner/history panels against the real Flask app with a
temporary database, using Custom CLI for terminal streaming and cancellation
and the scripted Local API mock for the tool-approval flow.
"""
from __future__ import annotations

import json
import time

import pytest

from tests.agent_mock_server import MockOpenAIServer, delta, fragment

pytestmark = pytest.mark.e2e


def _wait_contains(page, locator, needle: str, timeout: float = 30.0) -> str:
    deadline = time.monotonic() + timeout
    text = ""
    while time.monotonic() < deadline:
        text = locator.inner_text()
        if needle in text:
            return text
        page.wait_for_timeout(100)
    raise AssertionError(f"{needle!r} not found; got {text!r}")


def _cli_settings(app, template: str) -> None:
    app.store.set_settings(
        {
            "engine": "cli",
            "command_template": template,
            "backup_before_run": "0",
            "sandbox_runs": "0",
            "per_file_timeout": "30",
        }
    )


def test_lit_cli_run_streams_terminal_and_history_detail_logs(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    _cli_settings(app, "echo lit-alpha; echo lit-beta; echo done")
    (e2e_page.handoffs / "lit-run.md").write_text("# Lit run\n", encoding="utf-8")

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-row")
    page.click("queue-panel button:has-text('Run queue')")
    page.wait_for_selector("runner-panel")
    page.wait_for_selector("runner-panel #runPill.is-success", timeout=30_000)

    terminal = page.locator("terminal-view").locator("#terminal")
    text = _wait_contains(page, terminal, "lit-beta")
    assert "lit-alpha" in text
    assert "done" in text
    run = app.store.last_run()
    assert run is not None
    assert run["status"] == "success"
    assert run["engine"] == "cli"

    page.click('side-nav button[title="History"]')
    page.wait_for_selector("history-panel")
    row = page.locator(f'history-panel .history-row[data-run-id="{run["id"]}"]')
    row.wait_for(state="visible")
    row.click()
    page.wait_for_selector("history-panel .modal")
    modal = page.locator("history-panel .modal")
    modal_text = _wait_contains(page, modal, f"Run #{run['id']}")
    assert "Success" in modal_text

    item = page.locator("history-panel details.history-item").first
    item.locator("summary").click()
    pre = page.locator("history-panel details.history-item pre").first
    _wait_contains(page, pre, "lit-alpha")
    logs = pre.inner_text()
    assert "lit-beta" in logs


def test_lit_stop_cancels_active_cli_run(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    _cli_settings(app, "sleep 12; echo never-reached")
    (e2e_page.handoffs / "a.md").write_text("# a\n", encoding="utf-8")
    (e2e_page.handoffs / "b.md").write_text("# b\n", encoding="utf-8")

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-row")
    page.click("queue-panel button:has-text('Run queue')")
    page.wait_for_selector("runner-panel")
    terminal = page.locator("terminal-view").locator("#terminal")
    _wait_contains(page, terminal, "▶ a.md")

    page.click("runner-panel #stopBtn")
    page.wait_for_selector("runner-panel #runPill.is-cancelled", timeout=30_000)
    _wait_contains(page, terminal, "Stopped by user")
    assert "never-reached" not in terminal.inner_text()

    run = app.store.last_run()
    assert run is not None
    assert run["status"] == "cancelled"
    items = {
        entry["filename"]: entry
        for entry in app.store.get_run(run["id"], include_logs=False)["items"]
    }
    assert items["a.md"]["status"] == "cancelled"
    assert items["a.md"]["note"] == "Stopped by user"
    assert items["b.md"]["status"] == "skipped"
    assert items["b.md"]["note"] == "Run cancelled"


def test_lit_approval_allow_runs_write_file_tool(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    workdir = e2e_page.tmp / "work-approval"
    workdir.mkdir()
    (e2e_page.handoffs / "approval.md").write_text(
        "# Approval check\nCreate out.txt.\n", encoding="utf-8"
    )
    write_turn = [
        delta(
            tool_calls=[
                fragment(
                    0,
                    call_id="call_1",
                    name="write_file",
                    arguments=json.dumps(
                        {"path": "out.txt", "content": "hello from the model"}
                    ),
                )
            ],
            finish_reason="tool_calls",
        )
    ]
    final_turn = [delta(content="Created out.txt.")]

    with MockOpenAIServer([write_turn, final_turn], mode="sse") as server:
        app.store.set_settings(
            {
                "engine": "api",
                "api_base_url": server.base_url,
                "api_model": "test-model",
                "api_temperature": "0",
                "workdir": str(workdir),
                "sandbox_runs": "0",
                "backup_before_run": "0",
                "plan_then_code": "0",
                "tool_approval_mode": "auto_safe",
                "local_max_steps": "5",
                "per_file_timeout": "60",
            }
        )
        page.goto(e2e_page.base)
        page.wait_for_selector("queue-row")
        page.click("queue-panel button:has-text('Run queue')")
        page.wait_for_selector(
            "runner-panel #approvalBanner:not([hidden])", timeout=30_000
        )
        assert "write_file" in page.locator("runner-panel #approvalTitle").inner_text()
        assert "out.txt" in page.locator("runner-panel #approvalArgs").inner_text()
        page.click("runner-panel #approvalAllowBtn")
        page.wait_for_selector("runner-panel #runPill.is-success", timeout=30_000)

    assert (workdir / "out.txt").read_text(encoding="utf-8") == "hello from the model"
    run = app.store.last_run()
    assert run is not None and run["status"] == "success"


def test_lit_live_output_separates_llama_logs_and_respects_window_setting(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings({"engine": "preview", "llama_log_window": "1"})
    page.goto(e2e_page.base + "/#runner")
    page.wait_for_selector("runner-panel")
    page.wait_for_selector("terminal-view #llamaLogWindow")
    page.wait_for_timeout(400)

    app.deps.manager.publish(
        "log",
        {
            "ts": "2026-12-18T12:00:00",
            "text": "main terminal line",
            "stream": "stdout",
            "item_id": 1,
        },
    )
    app.deps.manager.publish(
        "log",
        {
            "ts": "2026-12-18T12:00:01",
            "text": "llama_model_loader: loaded meta data",
            "stream": "llama",
            "item_id": 1,
        },
    )

    main_terminal = page.locator("terminal-view #terminal")
    llama_terminal = page.locator("terminal-view #llamaTerminal")
    _wait_contains(page, main_terminal, "main terminal line")
    _wait_contains(page, llama_terminal, "llama_model_loader: loaded meta data")
    assert "llama_model_loader" not in main_terminal.inner_text()
    assert "main terminal line" not in llama_terminal.inner_text()
    assert page.locator("terminal-view #llamaLogWindow").is_visible()

    app.store.set_settings({"llama_log_window": "0"})
    page.reload()
    page.wait_for_selector("runner-panel")
    page.wait_for_selector("terminal-view #llamaLogWindow", state="hidden")
    assert not page.locator("terminal-view #llamaLogWindow").is_visible()
