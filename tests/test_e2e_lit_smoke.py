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
