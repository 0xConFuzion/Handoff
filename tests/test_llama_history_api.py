"""API coverage for llama.cpp issue findings in run history."""
from __future__ import annotations

import sys

import pytest

from handoff_runner.store import now_iso


@pytest.fixture()
def api_client(tmp_path, monkeypatch):
    monkeypatch.setattr("handoff_runner.config.DATA_DIR", tmp_path / "data")
    monkeypatch.setattr("handoff_runner.config.DB_PATH", tmp_path / "data" / "app.db")
    monkeypatch.setattr("handoff_runner.config.HANDOFFS_DIR", tmp_path / "handoffs")
    monkeypatch.setattr("handoff_runner.config.MODELS_DIR", tmp_path / "models")
    monkeypatch.setattr(
        "handoff_runner.config.BACKUPS_DIR", tmp_path / "data" / "backups"
    )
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


def test_history_detail_reports_llama_issues(api_client):
    client, app_module, tmp_path = api_client
    run_id, items = app_module.store.create_run(
        "Local llama.cpp",
        str(tmp_path),
        ["one.md"],
        started_at=now_iso(),
    )
    item = items[0]
    app_module.store.add_logs(
        [
            (run_id, item["id"], now_iso(), "llama", "llama_model_loader: loaded"),
            (
                run_id,
                item["id"],
                now_iso(),
                "llama",
                "CUDA error: illegal memory access",
            ),
            (run_id, item["id"], now_iso(), "stdout", "plain output"),
        ]
    )

    response = client.get(f"/api/history/{run_id}?lazy=1")

    assert response.status_code == 200
    run = response.get_json()["run"]
    assert run["logs"] == []  # lazy response still carries no log payload
    issues = run["llama_issues"]
    assert len(issues) == 1
    assert issues[0]["category"] == "gpu"
    assert issues[0]["severity"] == "error"
    assert set(issues[0]) == {
        "severity",
        "category",
        "message",
        "line",
        "count",
    }
    assert run["llama_log_lines"] == 2


def test_history_detail_without_llama_logs_has_empty_issues(api_client):
    client, app_module, tmp_path = api_client
    run_id, _items = app_module.store.create_run(
        "Preview",
        str(tmp_path),
        ["one.md"],
        started_at=now_iso(),
    )

    response = client.get(f"/api/history/{run_id}")

    assert response.status_code == 200
    assert response.get_json()["run"]["llama_issues"] == []
    assert response.get_json()["run"]["llama_log_lines"] == 0


def test_early_failure_is_found_past_five_thousand_lines(api_client):
    """Model-load errors happen at the start; they must not be truncated away."""
    client, app_module, tmp_path = api_client
    run_id, items = app_module.store.create_run(
        "Local llama.cpp",
        str(tmp_path),
        ["one.md"],
        started_at=now_iso(),
    )
    item = items[0]
    rows = [
        (run_id, item["id"], now_iso(), "llama", "error loading model: bad gguf"),
    ]
    rows += [
        (
            run_id,
            item["id"],
            now_iso(),
            "llama",
            f"slot update_slots: prompt processing progress, n_past = {index}",
        )
        for index in range(6000)
    ]
    app_module.store.add_logs(rows)

    response = client.get(f"/api/history/{run_id}?lazy=1")

    assert response.status_code == 200
    run = response.get_json()["run"]
    categories = [issue["category"] for issue in run["llama_issues"]]
    assert categories == ["model_load"]
    assert run["llama_log_lines"] == 6001


def test_history_list_includes_cached_llama_counts(api_client):
    client, app_module, tmp_path = api_client
    run_id, _items = app_module.store.create_run(
        "Local llama.cpp",
        str(tmp_path),
        ["one.md"],
        started_at=now_iso(),
    )
    app_module.store.update_run(run_id, llama_errors=2, llama_warnings=3)

    response = client.get("/api/history")

    assert response.status_code == 200
    rows = {run["id"]: run for run in response.get_json()["runs"]}
    assert rows[run_id]["llama_errors"] == 2
    assert rows[run_id]["llama_warnings"] == 3
