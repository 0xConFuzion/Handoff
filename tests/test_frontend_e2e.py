"""Simple Playwright e2e checks for the Lit frontend scaffold.
Runs against the dev server at http://127.0.0.1:4174
"""
import pytest
from playwright.sync_api import sync_playwright

FRONTEND_URL = "http://127.0.0.1:4174/"

def launch_browser():
    pw = sync_playwright().start()
    browser = pw.firefox.launch(headless=True)
    page = browser.new_page()
    return pw, browser, page

def test_app_shell_loads():
    pw, browser, page = launch_browser()
    try:
        page.goto(FRONTEND_URL, wait_until="networkidle", timeout=10000)
        page.wait_for_selector("app-shell", timeout=5000)
        # verify top-bar renders
        title = page.evaluate("""() => {
            const app = document.querySelector('app-shell');
            const tb = app.shadowRoot.querySelector('top-bar');
            return tb.shadowRoot.querySelector('.title').textContent.trim();
        }""")
        assert title == "Handoff Runner", f"Expected title Handoff Runner, got {title}"
        # verify segmented nav buttons
        buttons = page.evaluate("""() => {
            const nav = document.querySelector('app-shell').shadowRoot.querySelector('segmented-nav');
            return Array.from(nav.shadowRoot.querySelectorAll('button')).map(b => b.textContent.trim());
        }""")
        assert buttons == ["queue", "runner", "history", "models", "settings"], f"Nav buttons mismatch {buttons}"
    finally:
        browser.close()
        pw.stop()

def test_default_tab_queue_visible():
    pw, browser, page = launch_browser()
    try:
        page.goto(FRONTEND_URL, wait_until="networkidle", timeout=10000)
        page.wait_for_selector("app-shell", timeout=5000)
        queue_visible = page.evaluate("""() => {
            const main = document.querySelector('app-shell').shadowRoot.querySelector('main');
            const qp = main.querySelector('queue-panel');
            return !qp.hasAttribute('hidden');
        }""")
        assert queue_visible is True
        # other panels hidden
        hidden = page.evaluate("""() => {
            const main = document.querySelector('app-shell').shadowRoot.querySelector('main');
            return {
                runner: main.querySelector('runner-panel').hasAttribute('hidden'),
                history: main.querySelector('history-panel').hasAttribute('hidden'),
                models: main.querySelector('models-panel').hasAttribute('hidden'),
                settings: main.querySelector('settings-panel').hasAttribute('hidden')
            }
        }""")
        assert all(hidden.values()), f"Expected other panels hidden, got {hidden}"
    finally:
        browser.close()
        pw.stop()

def test_settings_tab_switches_panel():
    pw, browser, page = launch_browser()
    try:
        page.goto(FRONTEND_URL, wait_until="networkidle", timeout=10000)
        page.wait_for_selector("app-shell", timeout=5000)
        # click settings button
        page.evaluate("""() => {
            const nav = document.querySelector('app-shell').shadowRoot.querySelector('segmented-nav');
            const btn = Array.from(nav.shadowRoot.querySelectorAll('button')).find(b => b.textContent.trim() === 'settings');
            btn.click();
        }""")
        # wait for settings panel visible
        page.wait_for_function("""() => {
            const main = document.querySelector('app-shell').shadowRoot.querySelector('main');
            const sp = main.querySelector('settings-panel');
            return !sp.hasAttribute('hidden');
        }""", timeout=5000)
        # verify settings panel h2
        h2 = page.evaluate("""() => {
            const sp = document.querySelector('app-shell').shadowRoot.querySelector('main').querySelector('settings-panel');
            return sp.shadowRoot.querySelector('h2').textContent.trim();
        }""")
        assert h2 == "Settings", f"Expected Settings h2, got {h2}"
        # Save button exists and is disabled initially (no dirty data)
        save_disabled = page.evaluate("""() => {
            const sp = document.querySelector('app-shell').shadowRoot.querySelector('main').querySelector('settings-panel');
            const btn = sp.shadowRoot.querySelector('button.primary');
            return btn.disabled;
        }""")
        assert save_disabled is True
    finally:
        browser.close()
        pw.stop()

def test_queue_panel_heading():
    pw, browser, page = launch_browser()
    try:
        page.goto(FRONTEND_URL, wait_until="networkidle", timeout=10000)
        page.wait_for_selector("app-shell", timeout=5000)
        h2 = page.evaluate("""() => {
            const qp = document.querySelector('app-shell').shadowRoot.querySelector('main').querySelector('queue-panel');
            return qp.shadowRoot.querySelector('h2').textContent.trim();
        }""")
        assert h2 == "Queue", f"Expected Queue heading, got {h2}"
    finally:
        browser.close()
        pw.stop()
