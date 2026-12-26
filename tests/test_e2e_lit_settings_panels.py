"""Focused Lit Playwright coverage for Settings data, plugins, and profiles."""
from __future__ import annotations

import json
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


def test_lit_model_source_token_config(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    page.goto(e2e_page.base + "/#settings/plugins")
    page.wait_for_selector("settings-panel")

    row = page.locator('[data-plugin-row="huggingface"]')
    row.wait_for(state="visible")
    assert "Hugging Face" in row.inner_text()
    page.click('[data-plugin-expand="huggingface"]')
    panel = page.locator('[data-plugin-config-panel="huggingface"]')
    panel.wait_for(state="visible")

    panel.locator('[data-plugin-field="token"]').fill("hf_e2e_token")
    panel.locator("[data-plugin-save]").click()
    _wait_until(
        page,
        lambda: app.store.get_settings().get("plugin.huggingface.token")
        == "hf_e2e_token",
        message="plugin token persistence",
    )


def test_lit_model_profile_save_update_reload_delete(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    app.store.set_settings({"engine": "local", "model_path": ""})

    data_dir = e2e_page.config.DATA_DIR
    data_dir.mkdir(parents=True, exist_ok=True)
    profiles_path = data_dir / "model-profiles.json"
    profiles_path.write_text(json.dumps({"profiles": {}}), encoding="utf-8")

    def read_profiles() -> dict:
        # The app rewrites this file on save; tolerate a transient
        # unreadable/partial read while polling instead of failing.
        try:
            return json.loads(profiles_path.read_text(encoding="utf-8")).get("profiles", {})
        except (OSError, ValueError):
            return {}

    page.goto(e2e_page.base + "/#settings/engine")
    page.wait_for_selector("settings-panel #modelProfileSelect")
    page.click("#modelProfileReload")

    # Save the current settings as a new profile through the Lit modal.
    page.click("#modelProfileSave")
    modal = page.locator("settings-panel .modal")
    modal.wait_for(state="visible")
    modal.locator("[data-modal-input]").fill("profile-one")
    modal.locator("button:has-text('Save profile')").click()
    modal.wait_for(state="hidden")
    _wait_until(
        page,
        lambda: "profile-one" in read_profiles(),
        message="profile save",
    )
    _wait_until(
        page,
        lambda: page.locator(
            "#modelProfileSelect option[value='profile-one']"
        ).count()
        == 1,
        message="saved profile option",
    )

    # Update the stored profile from the form. ``llama_ctx`` lives under the
    # collapsed "Server tuning" advanced block, so open it first.
    page.select_option("#modelProfileSelect", "profile-one")
    page.locator("settings-panel details.advanced", has_text="Server tuning").locator(
        "summary"
    ).click()
    page.locator('settings-panel [name="llama_ctx"]').fill("8192")
    page.click("#modelProfileUpdate")
    _wait_until(
        page,
        lambda: str(
            read_profiles().get("profile-one", {})
            .get("settings", {})
            .get("llama_ctx")
        )
        == "8192",
        message="profile update",
    )

    # It survives a reload of the profile list.
    page.click("#modelProfileReload")
    _wait_until(
        page,
        lambda: page.locator(
            "#modelProfileSelect option[value='profile-one']"
        ).count()
        == 1,
        message="profile reload",
    )

    # Delete it through the Lit confirmation dialog.
    page.click("#modelProfileDelete")
    modal = page.locator("settings-panel .modal")
    modal.wait_for(state="visible")
    assert "Delete model profile?" in modal.inner_text()
    modal.locator("button:has-text('Delete profile')").click()
    modal.wait_for(state="hidden")
    _wait_until(
        page,
        lambda: "profile-one" not in read_profiles(),
        message="profile delete",
    )
    _wait_until(
        page,
        lambda: page.locator(
            "#modelProfileSelect option[value='profile-one']"
        ).count()
        == 0,
        message="deleted profile option",
    )
