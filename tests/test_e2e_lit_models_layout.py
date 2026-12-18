"""Focused Lit Playwright coverage for Models, mobile layout, and theme toggle."""
from __future__ import annotations

import time

import pytest

pytestmark = pytest.mark.e2e


def _wait_until(page, predicate, timeout: float = 10.0, message: str = "condition"):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        value = predicate()
        if value:
            return value
        page.wait_for_timeout(100)
    raise AssertionError(f"Timed out waiting for {message}")


def test_lit_models_local_use_and_browse_detail(e2e_page, monkeypatch):
    page, app = e2e_page.page, e2e_page.app
    models_dir = e2e_page.config.MODELS_DIR
    models_dir.mkdir(parents=True, exist_ok=True)
    local_file = models_dir / "tiny-test-Q4_K_M.gguf"
    local_file.write_bytes(b"x" * 4096)

    source = app.registry.model_source("huggingface")
    assert source is not None
    monkeypatch.setattr(
        source,
        "search",
        lambda query="", sort="downloads", skip=0, limit=30, config=None: {
            "models": [
                {
                    "id": "acme/lit-model-gguf",
                    "author": "acme",
                    "downloads": 123,
                    "likes": 4,
                    "pipeline_tag": "text-generation",
                    "gated": False,
                }
            ],
            "skip": skip,
            "limit": limit,
            "has_more": False,
        },
    )
    monkeypatch.setattr(
        source,
        "model_detail",
        lambda repo_id, config=None: {
            "id": repo_id,
            "license": "apache-2.0",
            "pipeline_tag": "text-generation",
            "downloads": 123,
            "files": [
                {
                    "name": "lit-model-q4_k_m.gguf",
                    "size": 4096,
                    "quant": "Q4_K_M",
                    "is_mmproj": False,
                    "split": False,
                    "shard": None,
                },
                {
                    "name": "lit-model-iq4_xs.gguf",
                    "size": 2048,
                    "quant": "IQ4_XS",
                    "is_mmproj": False,
                    "split": False,
                    "shard": None,
                },
            ],
            "recommended": "lit-model-q4_k_m.gguf",
        },
    )

    page.goto(e2e_page.base + "/#models")
    page.wait_for_selector("models-panel")
    card = page.locator("models-panel model-card").first
    card.wait_for(state="visible")
    assert "tiny-test-Q4_K_M.gguf" in card.locator(".name").inner_text()
    meta = card.locator(".meta").inner_text()
    assert "Q4_K_M" in meta
    assert "4.0 KB" in meta

    card.locator("button:has-text('Use')").click()
    _wait_until(
        page,
        lambda: str(app.store.get_settings().get("model_path", "")).endswith(
            "tiny-test-Q4_K_M.gguf"
        ),
        message="model_path save",
    )

    page.click("models-panel .models-nav button:has-text('Browse models')")
    result = page.locator("models-panel .model-result").first
    result.wait_for(state="visible")
    assert "acme/lit-model-gguf" in result.inner_text()
    result.click()
    rows = page.locator("models-panel .file-row")
    rows.first.wait_for(state="visible")
    assert rows.count() == 2
    recommended = page.locator("models-panel .file-row.is-recommended")
    assert recommended.count() == 1
    assert "lit-model-q4_k_m.gguf" in recommended.inner_text()


def test_lit_mobile_viewport_renders_and_collapses_sidebar(e2e_page):
    page = e2e_page.page
    (e2e_page.handoffs / "mobile.md").write_text("# Mobile check\n", encoding="utf-8")
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(e2e_page.base)
    page.wait_for_selector("queue-panel")
    page.wait_for_selector("queue-row")

    # The collapsed sidebar leaves the active panel visible and usable.
    page.click('app-shell button[title="Collapse sidebar"]')
    page.wait_for_selector("app-shell aside.sidebar.collapsed")
    for label, selector in [
        ("Runner", "runner-panel"),
        ("History", "history-panel"),
        ("Models", "models-panel"),
        ("Settings", "settings-panel"),
    ]:
        page.click(f'side-nav button[title="{label}"]')
        page.wait_for_selector(selector)
        assert page.locator(f'side-nav button[title="{label}"]').get_attribute(
            "aria-current"
        ) == "page"
    # The settings panel itself fits within the narrow viewport content box.
    width = page.locator("settings-panel").evaluate("(el) => el.getBoundingClientRect().width")
    assert width <= 390


def test_lit_theme_toggle_persists_across_reload(e2e_page):
    page = e2e_page.page
    page.goto(e2e_page.base)
    page.wait_for_selector("queue-panel")
    initial = page.evaluate("document.documentElement.getAttribute('data-theme')")
    assert initial in {"light", "dark"}
    page.click('app-shell button[title="Toggle theme"]')
    toggled = page.evaluate("document.documentElement.getAttribute('data-theme')")
    assert toggled != initial
    assert page.evaluate("localStorage.getItem('theme')") == toggled
    page.reload()
    page.wait_for_selector("queue-panel")
    assert page.evaluate("document.documentElement.getAttribute('data-theme')") == toggled
