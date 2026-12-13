"""API tests for the MCP tool-source probe endpoint."""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

FAKE_SERVER = str(Path(__file__).with_name("fake_mcp_server.py"))


@pytest.fixture()
def api_client(tmp_path, monkeypatch):
    monkeypatch.setattr("handoff_runner.config.DATA_DIR", tmp_path / "data")
    monkeypatch.setattr("handoff_runner.config.DB_PATH", tmp_path / "data" / "app.db")
    monkeypatch.setattr("handoff_runner.config.HANDOFFS_DIR", tmp_path / "handoffs")
    monkeypatch.setattr("handoff_runner.config.MODELS_DIR", tmp_path / "models")
    monkeypatch.setattr("handoff_runner.config.BACKUPS_DIR", tmp_path / "data" / "backups")
    monkeypatch.setattr("handoff_runner.config.TOOLS_DIR", tmp_path / "data" / "tools")

    sys.modules.pop("app", None)
    import app as app_module

    app_module.store.set_settings(
        {
            "handoff_dir": str(tmp_path / "handoffs"),
            "workdir": str(tmp_path),
            "engine": "preview",
        }
    )
    from tests.auth_util import authenticate

    with app_module.app.test_client() as test_client:
        authenticate(test_client, app_module)
        yield test_client, app_module, tmp_path
    sys.modules.pop("app", None)


def test_probe_unknown_plugin_is_404(api_client):
    client, _app, _tmp = api_client
    response = client.post("/api/plugins/no-such-plugin/test")
    assert response.status_code == 404


def test_probe_non_tool_source_is_rejected(api_client):
    client, _app, _tmp = api_client
    response = client.post("/api/plugins/plan-then-code/test")
    assert response.status_code == 400
    assert "tool source" in response.get_json()["error"].lower()


def test_probe_reachable_stdio_server(api_client):
    client, app_module, _tmp = api_client
    app_module.store.set_settings(
        {
            "plugin.mcp-taskmanager.enabled": "1",
            "plugin.mcp-taskmanager.command": sys.executable,
            "plugin.mcp-taskmanager.args": FAKE_SERVER,
        }
    )
    response = client.post("/api/plugins/mcp-taskmanager/test")
    assert response.status_code == 200
    probe = response.get_json()["probe"]
    assert probe["ok"] is True
    assert probe["transport"] == "stdio"
    assert probe["tool_count"] == 3
    assert set(probe["tools"]) == {"echo", "write_note", "slow"}
    # The result is surfaced in the descriptors for the UI status line.
    plugins = {
        item["id"]: item for item in response.get_json()["plugins"]
    }
    assert plugins["mcp-taskmanager"]["last_probe"]["ok"] is True


def test_probe_missing_command_reports_spawn_failure(api_client):
    client, app_module, _tmp = api_client
    app_module.store.set_settings(
        {
            "plugin.mcp-taskmanager.command": "/nonexistent/mcp-server-xyz",
            "plugin.mcp-taskmanager.args": "",
        }
    )
    response = client.post("/api/plugins/mcp-taskmanager/test")
    assert response.status_code == 200
    probe = response.get_json()["probe"]
    assert probe["ok"] is False
    assert probe["code"] == "spawn-failed"
    assert probe["hint"]
