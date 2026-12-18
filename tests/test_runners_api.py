"""Saved runner configurations and their runner-scoped queues."""
from __future__ import annotations

import sys
import time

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

    handoffs = tmp_path / "handoffs"
    handoffs.mkdir(parents=True, exist_ok=True)
    (handoffs / "a.md").write_text("# A\n", encoding="utf-8")
    (handoffs / "b.md").write_text("# B\n", encoding="utf-8")
    app_module.store.set_settings(
        {"handoff_dir": str(handoffs), "workdir": str(tmp_path), "engine": "preview"}
    )
    with app_module.app.test_client() as test_client:
        authenticate(test_client, app_module)
        yield test_client, app_module, handoffs
    sys.modules.pop("app", None)


def test_default_runner_is_seeded(client):
    test_client, _app, _handoffs = client
    response = test_client.get("/api/runners")
    assert response.status_code == 200
    runners = response.get_json()["runners"]
    assert [runner["id"] for runner in runners] == ["default"]
    assert runners[0]["is_default"] is True


def test_runner_queue_and_settings_are_isolated(client):
    test_client, _app, _handoffs = client
    test_client.post("/api/queue/rescan")

    created = test_client.post("/api/runners", json={"name": "Fast local", "copy_from": "default"})
    assert created.status_code == 201
    runner = created.get_json()["runner"]
    runner_id = runner["id"]
    assert runner_id == "fast-local"

    # Runner queue has its own copy; reorder only affects that runner.
    response = test_client.post(
        "/api/queue/order", json={"runner_id": runner_id, "order": ["b.md", "a.md"]}
    )
    assert response.status_code == 200
    assert [file["filename"] for file in response.get_json()["files"]] == ["b.md", "a.md"]
    default_queue = test_client.get("/api/queue").get_json()["files"]
    assert [file["filename"] for file in default_queue] == ["a.md", "b.md"]

    # Toggle is scoped too.
    response = test_client.post(
        "/api/queue/toggle",
        json={"runner_id": runner_id, "filename": "b.md", "enabled": False},
    )
    assert response.status_code == 200
    files = {file["filename"]: file for file in response.get_json()["files"]}
    assert files["b.md"]["enabled"] is False
    default_files = {file["filename"]: file for file in test_client.get("/api/queue").get_json()["files"]}
    assert default_files["b.md"]["enabled"] is True

    # Runner settings override only that runner.
    saved = test_client.post(
        f"/api/settings?runner_id={runner_id}",
        json={"engine": "preview", "per_file_timeout": 42, "backup_before_run": False},
    )
    assert saved.status_code == 200
    assert saved.get_json()["settings"]["per_file_timeout"] == 42
    default_settings = test_client.get("/api/settings").get_json()["settings"]
    assert default_settings["per_file_timeout"] != 42
    runner_settings = test_client.get(f"/api/settings?runner_id={runner_id}").get_json()
    assert runner_settings["runner"]["name"] == "Fast local"


def test_runner_scoped_start_and_history(client):
    test_client, app_module, _handoffs = client
    test_client.post("/api/queue/rescan")
    created = test_client.post("/api/runners", json={"name": "Second", "copy_from": "default"})
    runner_id = created.get_json()["runner"]["id"]

    response = test_client.post(
        "/api/run/start", json={"runner_id": runner_id, "filenames": ["a.md"]}
    )
    assert response.status_code == 202
    run_id = response.get_json()["run"]["id"]

    deadline = time.time() + 5
    while time.time() < deadline:
        if not app_module.manager.is_running:
            break
        time.sleep(0.02)
    assert not app_module.manager.is_running

    run = test_client.get(f"/api/history/{run_id}").get_json()["run"]
    assert run["runner_id"] == runner_id
    assert run["runner_name"] == "Second"
    history = test_client.get("/api/history?limit=5").get_json()["runs"]
    assert history[0]["runner_id"] == runner_id
    assert history[0]["runner_name"] == "Second"

    assert test_client.delete("/api/runners/default").status_code == 400
    assert test_client.delete(f"/api/runners/{runner_id}").status_code == 200
    assert test_client.get("/api/queue?runner_id=missing").status_code == 404


def test_runner_validation(client):
    test_client, _app, _handoffs = client
    assert test_client.post("/api/runners", json={"name": ""}).status_code == 400
    assert test_client.post("/api/runners", json={"name": "Default"}).status_code == 400
    created = test_client.post("/api/runners", json={"name": "Worker"})
    assert created.status_code == 201
    runner_id = created.get_json()["runner"]["id"]
    assert test_client.post("/api/runners", json={"name": "Worker"}).status_code == 400
    renamed = test_client.patch(f"/api/runners/{runner_id}", json={"name": "Renamed"})
    assert renamed.status_code == 200
    assert renamed.get_json()["runner"]["name"] == "Renamed"
