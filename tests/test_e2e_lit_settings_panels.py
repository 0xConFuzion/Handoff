"""Focused Lit Playwright coverage for Settings data/backups and plugin toggles."""
from __future__ import annotations

import time

import pytest

from handoff_runner import backup

pytestmark = pytest.mark.e2e

RUN = "run-000012-20261205-143000"


def _wait_until(page, predicate, timeout: float = 15.0, message: str = "condition"):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        value = predicate()
        if value:
            return value
        page.wait_for_timeout(100)
    raise AssertionError(f"Timed out waiting for {message}")


def test_lit_backups_panel_lists_and_deletes_selected_snapshot(e2e_page):
    work = e2e_page.tmp / "backup-work"
    work.mkdir()
    (work / "keep.txt").write_text("keep\n", encoding="utf-8")
    for label in (f"{RUN}/01-survey", f"{RUN}/02-plan"):
        backup.create_backup(
            work,
            e2e_page.config.BACKUPS_DIR,
            label=label,
            run_id=12,
        )

    page = e2e_page.page
    page.goto(e2e_page.base + "/#settings/data")
    page.wait_for_selector("settings-panel")
    page.wait_for_selector("#backupsCollapseBtn")
    page.click("#backupsCollapseBtn")
    page.wait_for_selector(f'.backup-run[data-backup-run="{RUN}"]', timeout=15_000)
    assert page.locator(".backup-snapshot-row").count() == 2
    assert RUN in page.locator(f'.backup-run[data-backup-run="{RUN}"]').inner_text()

    page.locator("input[data-backup-check]").first.check()
    delete_button = page.locator("[data-backup-delete-selected]").first
    assert delete_button.is_enabled()
    delete_button.click()
    page.wait_for_selector("settings-panel .modal")
    assert "Delete selected snapshots?" in page.locator("settings-panel .modal").inner_text()
    page.click("settings-panel .modal button:has-text('Delete snapshots')")
    _wait_until(
        page,
        lambda: page.locator(".backup-snapshot-row").count() == 1,
        message="snapshot deletion",
    )


def test_lit_plugin_workflow_toggle_persists(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    page.goto(e2e_page.base + "/#settings/plugins")
    page.wait_for_selector("settings-panel")
    row = page.locator('[data-plugin-row="plan-then-code"]')
    row.wait_for(state="visible")
    toggle = page.locator('[data-plugin-toggle="plan-then-code"]')
    toggle.wait_for(state="visible")
    before = toggle.is_checked()
    toggle.click()
    _wait_until(
        page,
        lambda: (not toggle.is_checked()) == before,
        message="plugin toggle change",
    )
    _wait_until(
        page,
        lambda: (app.store.get_settings().get("plan_then_code") == "1")
        == (not before),
        message="plan_then_code setting persistence",
    )
