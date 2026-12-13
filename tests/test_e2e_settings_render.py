"""Playwright end-to-end: the settings form renders every plain key exactly
once and a plain-field edit survives a save + reload round-trip."""
from __future__ import annotations

import pytest

from handoff_runner.web.settings_schema import ALLOWED_SETTINGS, SETTINGS_SCHEMA

pytestmark = pytest.mark.e2e

# Keys owned by bespoke widgets (engine picker, llama installer, download
# card, backup browser) rather than a plain form control.
CUSTOM_KEYS = {
    field["key"] for field in SETTINGS_SCHEMA if field.get("custom_widget")
}

# Rendered by the llama installer after the model list loads, not present in
# the static markup.
DYNAMIC_KEYS = {"llama_tag", "llama_variant"}


def test_settings_form_renders_each_key_once(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base)
    page.click("#tabSettings")
    page.wait_for_selector("#settingsForm")

    expected = sorted(set(ALLOWED_SETTINGS) - CUSTOM_KEYS - DYNAMIC_KEYS)
    counts = page.evaluate(
        """(keys) => {
            const form = document.querySelector('#settingsForm');
            const out = {};
            for (const key of keys) out[key] = form.querySelectorAll('[name="' + key + '"]').length;
            return out;
        }""",
        expected,
    )

    missing = [key for key, count in counts.items() if count == 0]
    duplicated = [key for key, count in counts.items() if count > 1]
    assert not missing, f"missing settings fields: {missing}"
    assert not duplicated, f"duplicated settings fields: {duplicated}"


def test_settings_plain_field_save_roundtrip(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    page.goto(e2e_page.base)
    page.click("#tabSettings")

    box = page.locator('[name="backup_before_run"]')
    box.wait_for(state="visible")
    before = box.is_checked()
    box.set_checked(not before)
    page.click("#saveBtn")
    page.wait_for_function(
        "document.querySelector('#saveState').textContent === 'All changes saved'"
    )
    assert app.store.get_settings()["backup_before_run"] == ("0" if before else "1")

    page.goto(e2e_page.base)
    page.click("#tabSettings")
    box = page.locator('[name="backup_before_run"]')
    box.wait_for(state="visible")
    assert box.is_checked() is (not before)


def test_settings_fields_each_have_one_hint(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base)
    page.click("#tabSettings")
    page.wait_for_selector("#settingsForm")

    # The engine picker owns the visible control; the hidden input is skipped.
    expected = [
        key
        for key in sorted(set(ALLOWED_SETTINGS) - CUSTOM_KEYS - DYNAMIC_KEYS)
        if key != "engine"
    ]
    report = page.evaluate(
        """(keys) => {
            const form = document.querySelector('#settingsForm');
            const out = {};
            for (const key of keys) {
              const dot = form.querySelector('.info-dot[aria-describedby="hint-' + key + '"]');
              const tip = document.getElementById('hint-' + key);
              out[key] = {
                dot: dot ? 1 : 0,
                tip: tip && tip.textContent.trim() ? 1 : 0,
              };
            }
            for (const id of ['engineDescription', 'llamaVariant', 'llamaSettingsTitle', 'modelDownloadTitle']) {
              const anchor = document.getElementById(id);
              const dot = anchor && anchor.nextElementSibling;
              out['#' + id] = {
                dot: dot && dot.classList.contains('info-dot') ? 1 : 0,
                tip: 1,
              };
            }
            return out;
        }""",
        expected,
    )

    missing = [key for key, value in report.items() if not value["dot"]]
    tipless = [key for key, value in report.items() if not value["tip"]]
    assert not missing, f"settings fields without an info-dot: {missing}"
    assert not tipless, f"settings fields without hint text: {tipless}"

    # Hint text must match the schema, not just exist: a past bug shifted
    # every rewritten hint one entry late and existence checks passed.
    expected_hints = {
        field["key"]: field["hint"]
        for field in SETTINGS_SCHEMA
        if field.get("hint")
    }
    mismatched = page.evaluate(
        """(expected) => {
            const bad = [];
            for (const [key, hint] of Object.entries(expected)) {
              const dot = document.querySelector(
                '.info-dot[aria-describedby="hint-' + key + '"]'
              );
              if (!dot) continue; // absent keys are covered above
              if (dot.dataset.hint !== hint) bad.push(key);
            }
            return bad;
        }""",
        expected_hints,
    )
    assert not mismatched, f"info-dot text does not match schema: {mismatched}"

    # Hint dots must never become grid items: one did and pushed the whole
    # engine panel into the narrow picker column.
    stray = page.evaluate(
        "() => document.querySelectorAll('.engine-layout > .info-dot').length"
    )
    assert stray == 0, "info-dot leaked into the engine layout grid"
