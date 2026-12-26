"""Cache headers for the committed Lit build served from ``frontend/dist``."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest
from auth_util import authenticate

DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from handoff_runner import config

    monkeypatch.setattr(config, "DATA_DIR", tmp_path / "data")
    monkeypatch.setattr(config, "DB_PATH", tmp_path / "data" / "app.db")
    monkeypatch.setattr(config, "HANDOFFS_DIR", tmp_path / "handoffs")
    monkeypatch.setattr(config, "MODELS_DIR", tmp_path / "models")
    monkeypatch.setattr(config, "BACKUPS_DIR", tmp_path / "data" / "backups")
    monkeypatch.setattr(config, "TOOLS_DIR", tmp_path / "data" / "tools")

    sys.modules.pop("app", None)
    import app as app_module

    handoffs = tmp_path / "handoffs"
    handoffs.mkdir(parents=True, exist_ok=True)
    app_module.store.set_settings(
        {"handoff_dir": str(handoffs), "workdir": str(tmp_path), "engine": "preview"}
    )
    with app_module.app.test_client() as test_client:
        authenticate(test_client, app_module)
        yield test_client
    sys.modules.pop("app", None)


def _hashed_asset() -> str:
    assets = sorted((DIST / "assets").glob("*.js"))
    assert assets, "committed frontend build is missing its JS bundle"
    return f"assets/{assets[0].name}"


def test_hashed_assets_are_cached_immutably(client):
    response = client.get(f"/{_hashed_asset()}")
    assert response.status_code == 200
    cache_control = response.headers.get("Cache-Control", "")
    assert "immutable" in cache_control
    assert "max-age=31536000" in cache_control


def test_unhashed_files_are_not_immutable(client):
    response = client.get("/favicon.svg")
    assert response.status_code == 200
    assert "immutable" not in response.headers.get("Cache-Control", "")


def test_index_shell_revalidates(client):
    response = client.get("/")
    assert response.status_code == 200
    assert "no-cache" in response.headers.get("Cache-Control", "")
