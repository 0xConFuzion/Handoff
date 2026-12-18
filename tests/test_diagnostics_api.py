"""Local, opt-in diagnostics endpoints and redaction rules."""
from __future__ import annotations

import sys

import pytest

from auth_util import authenticate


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

    app_module.store.set_settings(
        {
            "handoff_dir": str(tmp_path / "handoffs"),
            "workdir": str(tmp_path),
            "engine": "preview",
        }
    )
    with app_module.app.test_client() as test_client:
        authenticate(test_client, app_module)
        yield test_client, app_module, tmp_path
    sys.modules.pop("app", None)


def test_disabled_by_default_creates_no_database(client):
    test_client, _app, tmp_path = client
    response = test_client.get("/api/diagnostics/summary")
    assert response.status_code == 200
    data = response.get_json()
    assert data["enabled"] is False
    assert "data/diagnostics.db" in data["privacy"]

    response = test_client.post(
        "/api/diagnostics/events",
        json={"events": [{"kind": "js_error", "message": "boom"}]},
    )
    assert response.status_code == 200
    assert response.get_json() == {"enabled": False, "accepted": 0}
    assert not (tmp_path / "data" / "diagnostics.db").exists()


def test_enable_and_summarize_redacted_events(client):
    test_client, app_module, _tmp = client
    response = test_client.post(
        "/api/settings",
        json={"diagnostics_enabled": True},
    )
    assert response.status_code == 200
    assert app_module.store.get_settings()["diagnostics_enabled"] == "1"

    events = [
        {"kind": "js_error", "name": "TypeError", "message": "bad value\n  in render"},
        {"kind": "unhandled_rejection", "name": "Error", "message": "promise failed"},
        {"kind": "api_request", "method": "get", "route": "/api/files/a.md?token=secret", "status": 404, "duration_ms": 12},
        {"kind": "api_request", "method": "POST", "route": "/api/run/start", "status": 409, "duration_ms": 20},
        {"kind": "api_request", "method": "GET", "route": "/api/state", "status": 500, "duration_ms": 35},
        {"kind": "api_request", "method": "GET", "route": "/api/state", "status": 401, "duration_ms": 5},
        {"kind": "api_request", "method": "GET", "route": "/api/state", "status": 200, "duration_ms": 8},
        {"kind": "tab_view", "tab": "history", "from_tab": "queue"},
        {"kind": "tab_time", "tab": "queue", "duration_ms": 1500},
        {"kind": "session", "name": "start", "session_id": "abc123"},
        {"kind": "session", "name": "end", "session_id": "abc123", "duration_ms": 4000},
        {"kind": "action", "name": "run_start", "ok": True, "duration_ms": 50},
        {"kind": "action", "name": "run_start", "ok": False, "duration_ms": 90, "error": "A run is already in progress."},
        {"kind": "page_load", "duration_ms": 500, "ttfb_ms": 120, "dom_ms": 350},
        {"kind": "unknown_kind", "message": "ignored"},
        {"kind": "api_request", "status": "nope"},
    ]
    response = test_client.post("/api/diagnostics/events", json={"events": events})
    assert response.status_code == 200
    assert response.get_json() == {"enabled": True, "accepted": 14}

    summary = test_client.get("/api/diagnostics/summary").get_json()
    assert summary["enabled"] is True
    assert summary["privacy"]
    assert summary["js"]["errors"] == 1
    assert summary["js"]["rejections"] == 1
    assert summary["js"]["total"] == 2
    assert summary["js"]["recent"][0]["message"] in {"bad value in render", "promise failed"}
    assert summary["api"]["errors_by_status"] == {
        "401": 1,
        "404": 1,
        "409": 1,
        "500": 1,
    }
    assert summary["api"]["error_total"] == 4
    assert summary["api"]["timing"]["count"] == 5
    assert summary["api"]["recent_errors"]
    # Query strings and filenames are redacted.
    serialized = str(summary)
    assert "token=secret" not in serialized
    assert "/api/files/:id" in serialized
    assert summary["tabs"]["views"] == {"history": 1}
    assert summary["tabs"]["durations"]["queue"]["total_ms"] == 1500.0
    assert summary["sessions"]["starts"] == 1
    assert summary["sessions"]["completed"] == 1
    assert summary["sessions"]["total_ms"] == 4000.0
    assert summary["actions"]["total"] == 2
    assert summary["actions"]["success"] == 1
    assert summary["actions"]["failure"] == 1
    assert summary["actions"]["by_name"][0]["name"] == "run_start"
    assert summary["actions"]["by_name"][0]["failure"] == 1
    assert summary["actions"]["recent_failures"][0]["message"] == "A run is already in progress."
    assert summary["timings"]["api"]["count"] == 5
    assert summary["timings"]["page_load"]["latest"]["duration_ms"] == 500.0
    assert summary["performance"] == {"enabled": False}


def test_export_and_reset(client):
    test_client, app_module, _tmp = client
    test_client.post("/api/settings", json={"diagnostics_enabled": True})
    test_client.post(
        "/api/diagnostics/events",
        json={
            "events": [
                {"kind": "js_error", "name": "Error", "message": "first"},
                {"kind": "action", "name": "save_settings", "ok": False, "error": "nope"},
            ]
        },
    )
    exported = test_client.get("/api/diagnostics/export")
    assert exported.status_code == 200
    payload = exported.get_json()
    assert len(payload["events"]) == 2
    assert payload["privacy"]

    reset = test_client.post("/api/diagnostics/reset")
    assert reset.status_code == 200
    assert reset.get_json()["totals"]["events"] == 0
    assert test_client.get("/api/diagnostics/summary").get_json()["totals"]["events"] == 0

    # Turning diagnostics off hides the summary again.
    test_client.post("/api/settings", json={"diagnostics_enabled": False})
    assert test_client.get("/api/diagnostics/summary").get_json()["enabled"] is False
    assert test_client.get("/api/diagnostics/export").status_code == 409


def test_falsy_opt_in_values_keep_diagnostics_off(client):
    test_client, app_module, _tmp = client
    for value in (False, None, 0, "", "off"):
        app_module.store.set_settings({"diagnostics_enabled": str(value)})
        assert test_client.get("/api/diagnostics/summary").get_json()["enabled"] is False
