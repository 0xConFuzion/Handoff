"""Playwright smoke coverage for the Lit UI shell."""
from __future__ import annotations

import pytest

pytestmark = pytest.mark.e2e

TABS = [
    ("Queue", "queue-panel"),
    ("Runner", "runner-panel"),
    ("History", "history-panel"),
    ("Models", "models-panel"),
    ("Performance", "performance-panel"),
    ("Settings", "settings-panel"),
]


def test_lit_shell_tabs_render_without_console_errors(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings({"perf_enabled": "1"})
    app.deps.apply_performance_state()
    (e2e_page.handoffs / "smoke.md").write_text("# Smoke handoff\n", encoding="utf-8")
    errors: list[str] = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-panel")
    page.wait_for_selector("queue-row")

    for label, selector in TABS:
        page.click(f'side-nav button[title="{label}"]')
        page.wait_for_selector(selector)
        assert page.locator(f"side-nav button[title='{label}']").get_attribute("aria-current") == "page"

    page.wait_for_timeout(300)
    assert errors == []


def test_lit_deep_links_and_settings_sections(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base + "/#settings/plugins")
    page.wait_for_selector("settings-panel")
    page.wait_for_timeout(400)
    active = page.locator("settings-panel .settings-nav button.is-active").inner_text()
    assert "Plugins" in active

    page.goto(e2e_page.base + "/#history")
    page.wait_for_selector("history-panel")
    assert page.evaluate("location.hash") == "#history"


def test_lit_model_overrides_and_edit_modal_key_migration(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings(
        {
            "engine": "cli",
            "command_template": "echo {file}",
            "cli_model": "base-model",
            "enable_step_models": "1",
            "step_models_all_engines": "0",
        }
    )
    content = "# A\n\n- [ ] First task\n- [ ] Second task\n"
    (e2e_page.handoffs / "a.md").write_text(content, encoding="utf-8")
    app.store.sync_queue(e2e_page.handoffs)

    page.goto(e2e_page.base)
    page.wait_for_selector("queue-row")
    page.click('queue-row button[title="Tasks & models"]')
    page.wait_for_selector("queue-row .model-config")
    inputs = page.locator("queue-row .preview input")
    assert inputs.count() == 3
    assert inputs.nth(0).get_attribute("placeholder") == "Default · base-model"

    inputs.nth(0).fill("handoff-model")
    inputs.nth(0).press("Tab")
    page.wait_for_function(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            const f = d.files.find((item) => item.filename === 'a.md');
            return f && f.model === 'handoff-model';
        }"""
    )

    inputs = page.locator("queue-row .preview input")
    inputs.nth(2).fill("second-model")
    inputs.nth(2).press("Tab")
    page.wait_for_function(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            const f = d.files.find((item) => item.filename === 'a.md');
            return f && Object.values(f.step_models || {}).some((v) => v.model === 'second-model');
        }"""
    )
    old_key = page.evaluate(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            const f = d.files.find((item) => item.filename === 'a.md');
            return Object.keys(f.step_models || {})[0];
        }"""
    )

    page.click('queue-row .preview button:has-text("Edit handoff")')
    page.wait_for_selector('queue-panel .modal:has-text("Edit a.md")')
    page.wait_for_timeout(400)
    step_inputs = page.locator("queue-panel .modal .edit-step-model input")
    assert step_inputs.count() == 2
    assert step_inputs.nth(1).input_value() == "second-model"

    page.fill(
        "queue-panel .modal textarea.code",
        "# A\n\n- [ ] First task\n- [ ] Second task\n\n  More detail for second.\n",
    )
    page.click('queue-panel .modal button:has-text("Reparse tasks")')
    page.wait_for_timeout(500)
    step_inputs = page.locator("queue-panel .modal .edit-step-model input")
    assert step_inputs.nth(1).input_value() == "second-model"
    page.fill("queue-panel .modal .model-edit-line input", "edited-model")
    page.select_option("queue-panel .modal .edit-state-grid select >> nth=0", "steps")
    page.click('queue-panel .modal button:has-text("Save changes")')
    page.wait_for_selector('queue-panel .modal:has-text("Edit a.md")', state="detached")
    item = page.evaluate(
        """async () => {
            const d = await fetch('/api/queue').then((r) => r.json());
            return d.files.find((f) => f.filename === 'a.md');
        }"""
    )
    assert item["model"] == "edited-model"
    assert item["mode"] == "steps"
    assert len(item["step_models"]) == 1
    new_key = next(iter(item["step_models"]))
    assert new_key != old_key
    assert item["step_models"][new_key] == {"model": "second-model", "engine": ""}
    saved = page.evaluate("fetch('/api/files/a.md/content').then((r) => r.json())")
    assert "More detail for second." in saved["content"]
