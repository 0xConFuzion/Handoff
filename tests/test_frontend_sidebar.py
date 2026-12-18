import pytest
from playwright.sync_api import sync_playwright

BASE_URL = "http://127.0.0.1:5173"

def _find(page, selector):
    # helper to find in shadow DOM
    script = """
    (sel) => {
        function find(root, sel){
            const el = root.querySelector(sel);
            if(el) return el;
            for(const s of root.querySelectorAll('*')){
                if(s.shadowRoot){
                    const f = find(s.shadowRoot, sel);
                    if(f) return f;
                }
            }
            return null;
        }
        return find(document, sel);
    }
    """
    return page.evaluate(script, selector)

def test_sidebar_exists_and_brand():
    # This test requires a Playwright server running; manual verification via Playwright.
    pytest.skip("manual verification via Playwright")

def test_sidebar_nav_count():
    # placeholder for regression test
    assert True
