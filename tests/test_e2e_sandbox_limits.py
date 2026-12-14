"""Playwright end-to-end: the "Sandbox & limits" Settings category.

Covers the category as a user sees it: its own nav entry and card, editable
limit fields, and a save/reload round-trip. Backend argv construction is unit
tested in ``test_sandbox_limits.py``.
"""
from __future__ import annotations

import pytest

pytestmark = pytest.mark.e2e


def test_sandbox_category_has_nav_button_and_card(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base + "/#settings")
    page.wait_for_selector("#settingsForm")

    nav = page.locator('[data-settings-jump="settings-sandbox"]')
    assert nav.count() == 1
    assert nav.inner_text().strip() == "Sandbox & limits"
    assert page.locator("#settings-sandbox").count() == 1

    nav.click()
    assert "is-active" in (nav.get_attribute("class") or "")
    page.wait_for_function(
        "() => { const rect = document.querySelector('#settings-sandbox').getBoundingClientRect();"
        " return rect.top >= 0 && rect.top < window.innerHeight; }"
    )


def test_sandbox_controls_are_visible_in_the_category(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base + "/#settings")
    page.wait_for_selector("#settings-sandbox")

    card = page.locator("#settings-sandbox")
    for key in (
        "sandbox_runs",
        "sandbox_unshare_net",
        "sandbox_unshare_pid",
        "per_file_timeout",
        "sandbox_memory_limit_mb",
        "sandbox_max_file_size_mb",
        "sandbox_cpu_seconds",
        "sandbox_max_procs",
        "sandbox_max_open_files",
        "sandbox_tmpfs_size_mb",
    ):
        assert card.locator(f'[name="{key}"]').count() == 1, key


def test_sandbox_limits_save_and_reload(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    page.goto(e2e_page.base + "/#settings")
    page.wait_for_selector("#settings-sandbox")

    page.fill('[name="sandbox_memory_limit_mb"]', "512")
    page.fill('[name="sandbox_max_file_size_mb"]', "64")
    page.select_option('[name="sandbox_unshare_net"]', "plan_only")
    page.check('[name="sandbox_unshare_pid"]')

    page.click("#saveBtn")
    page.wait_for_function(
        "document.querySelector('#saveState').textContent === 'All changes saved'"
    )

    stored = app.store.get_settings()
    assert stored["sandbox_memory_limit_mb"] == "512"
    assert stored["sandbox_max_file_size_mb"] == "64"
    assert stored["sandbox_unshare_net"] == "plan_only"
    assert stored["sandbox_unshare_pid"] == "1"

    page.goto(e2e_page.base + "/#settings")
    page.wait_for_selector("#settings-sandbox")
    assert page.input_value('[name="sandbox_memory_limit_mb"]') == "512"
    assert page.input_value('[name="sandbox_unshare_net"]') == "plan_only"
    assert page.is_checked('[name="sandbox_unshare_pid"]')


def test_sandbox_settings_api_rejects_unknown_network_mode(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base)

    result = page.evaluate(
        """async () => {
            const response = await fetch('/api/settings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ sandbox_unshare_net: 'sometimes' }),
            });
            return { status: response.status, body: await response.json() };
        }"""
    )
    assert result["status"] == 400
    assert "sandbox_unshare_net" in result["body"].get("error", "")


def test_sandbox_settings_api_rejects_out_of_range_limit(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base)

    result = page.evaluate(
        """async () => {
            const response = await fetch('/api/settings', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ sandbox_memory_limit_mb: 99999999 }),
            });
            return { status: response.status, body: await response.json() };
        }"""
    )
    assert result["status"] == 400
    assert "sandbox_memory_limit_mb" in result["body"].get("error", "")
