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


def test_patch_queue_file_replaces_step_models_scoped_by_runner(client):
    test_client, app_module, _handoffs = client
    test_client.post("/api/queue/rescan")
    first = "a" * 16
    second = "b" * 16
    for key, model in ((first, "m1"), (second, "m2")):
        response = test_client.post(
            "/api/queue/step-model",
            json={"filename": "a.md", "step_key": key, "model": model},
        )
        assert response.status_code == 200

    response = test_client.patch(
        "/api/queue/files/a.md",
        json={
            "model": "handoff-model",
            "engine": "cli",
            "replace_step_models": True,
            "step_models": {second: {"model": "m2-new", "engine": "cli"}},
        },
    )
    assert response.status_code == 200
    entry = app_module.store.get_queue_entry("a.md")
    assert entry["model"] == "handoff-model"
    assert entry["model_engine"] == "cli"
    assert entry["step_models"] == {second: {"model": "m2-new", "engine": "cli"}}

    created = test_client.post("/api/runners", json={"name": "Scoped", "copy_from": "default"})
    runner_id = created.get_json()["runner"]["id"]
    response = test_client.patch(
        f"/api/queue/files/a.md?runner_id={runner_id}",
        json={"replace_step_models": True, "step_models": {}, "model": "runner-model"},
    )
    assert response.status_code == 200
    runner_entry = next(
        row for row in app_module.store.get_runner(runner_id)["queue"] if row["filename"] == "a.md"
    )
    assert runner_entry["model"] == "runner-model"
    assert runner_entry["step_models"] == {}
    assert app_module.store.get_queue_entry("a.md")["step_models"] == {
        second: {"model": "m2-new", "engine": "cli"}
    }

    bad = test_client.patch(
        "/api/queue/files/a.md",
        json={"replace_step_models": "yes", "step_models": {}},
    )
    assert bad.status_code == 400


def test_deleting_shared_handoff_from_saved_runner_only_hides_it_there(client):
    test_client, _app, handoffs = client
    test_client.post("/api/queue/rescan")
    runner_id = test_client.post(
        "/api/runners", json={"name": "Second", "copy_from": "default"}
    ).get_json()["runner"]["id"]

    usage = test_client.get(
        f"/api/queue/files/a.md/usage?runner_id={runner_id}"
    ).get_json()
    assert usage["shared"] is True
    assert [entry["id"] for entry in usage["other_runners"]] == ["default"]

    # Shared deletion removes only the saved runner's queue entry.
    deleted = test_client.delete(f"/api/queue/files/a.md?runner_id={runner_id}")
    assert deleted.status_code == 200
    payload = deleted.get_json()
    assert payload["shared"] is True
    assert payload["file_deleted"] is False
    assert (handoffs / "a.md").is_file()
    assert [entry["id"] for entry in payload["other_runners"]] == ["default"]

    second_files = test_client.get(f"/api/queue?runner_id={runner_id}").get_json()["files"]
    assert "a.md" not in [file["filename"] for file in second_files]
    default_files = test_client.get("/api/queue").get_json()["files"]
    assert "a.md" in [file["filename"] for file in default_files]

    # Rescanning must not resurrect the handoff in the runner that hid it.
    rescanned = test_client.post(f"/api/queue/rescan?runner_id={runner_id}").get_json()
    assert "a.md" not in [file["filename"] for file in rescanned["files"]]

    # The other runner is now the last visible owner and must confirm global
    # deletion before the shared file is unlinked.
    usage_default = test_client.get("/api/queue/files/a.md/usage").get_json()
    assert usage_default["shared"] is False
    assert usage_default["other_runners"] == []
    refused = test_client.delete("/api/queue/files/a.md")
    assert refused.status_code == 409
    assert (handoffs / "a.md").is_file()
    deleted = test_client.delete("/api/queue/files/a.md", json={"delete_file": True})
    assert deleted.status_code == 200
    assert deleted.get_json()["file_deleted"] is True
    assert not (handoffs / "a.md").exists()
    assert [f["filename"] for f in test_client.get("/api/queue").get_json()["files"]] == ["b.md"]
    assert [
        f["filename"]
        for f in test_client.get(f"/api/queue?runner_id={runner_id}").get_json()["files"]
    ] == ["b.md"]


def test_deleting_shared_handoff_from_default_runner_keeps_saved_runner_file(client):
    test_client, _app, handoffs = client
    test_client.post("/api/queue/rescan")
    runner_id = test_client.post(
        "/api/runners", json={"name": "Second", "copy_from": "default"}
    ).get_json()["runner"]["id"]

    usage = test_client.get("/api/queue/files/a.md/usage").get_json()
    assert usage["shared"] is True
    assert [entry["id"] for entry in usage["other_runners"]] == [runner_id]
    deleted = test_client.delete("/api/queue/files/a.md")
    assert deleted.status_code == 200
    assert deleted.get_json()["file_deleted"] is False
    assert (handoffs / "a.md").is_file()
    default_files = test_client.get("/api/queue").get_json()["files"]
    assert "a.md" not in [file["filename"] for file in default_files]
    second_files = test_client.get(f"/api/queue?runner_id={runner_id}").get_json()["files"]
    assert "a.md" in [file["filename"] for file in second_files]
    rescanned = test_client.post("/api/queue/rescan").get_json()
    assert "a.md" not in [file["filename"] for file in rescanned["files"]]


def test_global_delete_requires_confirmation_and_clears_hidden_state(client):
    test_client, _app, handoffs = client
    test_client.post("/api/queue/rescan")
    usage = test_client.get("/api/queue/files/a.md/usage").get_json()
    assert usage["shared"] is False
    assert usage["delete_file"] is True
    refused = test_client.delete("/api/queue/files/a.md")
    assert refused.status_code == 409
    assert (handoffs / "a.md").is_file()
    deleted = test_client.delete(
        "/api/queue/files/a.md", json={"delete_file": True}
    )
    assert deleted.status_code == 200
    assert deleted.get_json()["file_deleted"] is True
    assert not (handoffs / "a.md").exists()

    # Recreating the file later adds it back instead of keeping a stale hide.
    (handoffs / "a.md").write_text("# A again\n", encoding="utf-8")
    rescanned = test_client.post("/api/queue/rescan").get_json()
    assert [file["filename"] for file in rescanned["files"]] == ["b.md", "a.md"]
