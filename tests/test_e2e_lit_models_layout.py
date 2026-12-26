"""Focused Lit Playwright coverage for Models, mobile layout, and theme toggle."""
from __future__ import annotations

import time

import pytest

from handoff_runner import backup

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


def _assert_no_horizontal_overflow(page, label: str, selector: str):
    metrics = page.evaluate(
        """() => {
            const root = document.querySelector('app-shell').shadowRoot;
            const content = root.querySelector('main.content');
            return {
                doc: document.documentElement.scrollWidth,
                body: document.body.scrollWidth,
                contentScroll: content.scrollWidth,
                contentClient: content.clientWidth,
            };
        }"""
    )
    assert metrics["doc"] <= 391, f"{label}: document scrollWidth {metrics['doc']} > 391"
    assert metrics["body"] <= 391, f"{label}: body scrollWidth {metrics['body']} > 391"
    assert metrics["contentScroll"] <= metrics["contentClient"] + 1, (
        f"{label}: shell content scrollWidth {metrics['contentScroll']} "
        f"> clientWidth {metrics['contentClient']}"
    )
    panel = page.locator(selector)
    panel_metrics = panel.evaluate(
        "(el) => ({ scrollWidth: el.scrollWidth, clientWidth: el.clientWidth })"
    )
    assert panel_metrics["scrollWidth"] <= panel_metrics["clientWidth"] + 1, (
        f"{label}: panel scrollWidth {panel_metrics['scrollWidth']} "
        f"> clientWidth {panel_metrics['clientWidth']}"
    )


def test_lit_mobile_390_no_overflow_all_tabs_and_settings(e2e_page):
    page, app = e2e_page.page, e2e_page.app
    (e2e_page.handoffs / "mobile.md").write_text("# Mobile check\n", encoding="utf-8")
    work = e2e_page.tmp / "mobile-backup-work"
    work.mkdir()
    (work / "keep.txt").write_text("keep\n", encoding="utf-8")
    backup.create_backup(
        work,
        e2e_page.config.BACKUPS_DIR,
        label="run-000012-20261205-143000/01-survey",
        run_id=12,
    )
    app.store.set_settings({"perf_enabled": "1", "perf_sample_seconds": "3600"})
    app.deps.apply_performance_state()
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(e2e_page.base)
    page.wait_for_selector("queue-panel")
    page.wait_for_selector("queue-row")

    # The collapsed sidebar leaves the active panel visible and usable.
    page.click('app-shell button[title="Collapse sidebar"]')
    page.wait_for_selector("app-shell aside.sidebar.collapsed")

    for label, selector in [
        ("Queue", "queue-panel"),
        ("Runner", "runner-panel"),
        ("History", "history-panel"),
        ("Models", "models-panel"),
        ("Performance", "performance-panel"),
        ("Settings", "settings-panel"),
    ]:
        page.click(f'side-nav button[title="{label}"]')
        page.wait_for_selector(selector)
        assert page.locator(f'side-nav button[title="{label}"]').get_attribute(
            "aria-current"
        ) == "page"
        page.wait_for_timeout(200)
        _assert_no_horizontal_overflow(page, f"{label} tab", selector)

    sections = [
        ("engine", "Engine"),
        ("workspace", "Workspace"),
        ("sandbox", "Sandbox & limits"),
        ("data", "Data & backups"),
        ("performance", "Performance"),
        ("diagnostics", "Diagnostics"),
        ("plugins", "Plugins"),
        ("mcps", "MCPs"),
        ("system", "System"),
    ]
    for section, label in sections:
        page.click(
            f'settings-panel .settings-nav button[data-settings-jump="settings-{section}"]'
        )
        page.wait_for_selector(f"settings-panel #settings-{section}")
        page.wait_for_timeout(150)
        _assert_no_horizontal_overflow(page, f"Settings {label}", "settings-panel")
        if section == "data":
            page.click("#backupsCollapseBtn")
            page.wait_for_selector(".backup-run")
            _assert_no_horizontal_overflow(page, "Settings backups open", "settings-panel")
        if section == "plugins":
            page.click('[data-plugin-expand="huggingface"]')
            page.wait_for_selector('[data-plugin-config-panel="huggingface"]:not([hidden])')
            _assert_no_horizontal_overflow(page, "Settings plugin config open", "settings-panel")

    # The New-handoff dialog fits inside the narrow viewport.
    page.click('side-nav button[title="Queue"]')
    page.wait_for_selector("queue-panel")
    page.click("queue-panel button:has-text('New handoff')")
    page.wait_for_selector('queue-panel .modal[aria-label="New handoff"]')
    modal_box = page.locator('queue-panel .modal[aria-label="New handoff"]').bounding_box()
    assert modal_box is not None and modal_box["x"] >= 0
    assert modal_box["x"] + modal_box["width"] <= 390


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
