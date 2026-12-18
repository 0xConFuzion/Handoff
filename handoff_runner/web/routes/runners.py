"""Saved runner management: named execution configs with their own queues.

Multiple runners are saved configurations; only one run executes at a time
(the core RunManager still enforces that). The built-in ``default`` runner
maps to the core settings table and queue table.
"""
from __future__ import annotations

from flask import Blueprint, jsonify, request

from handoff_runner.web import deps, helpers

bp = Blueprint("runners", __name__)


def _summary(runner: dict) -> dict:
    rows = helpers.runner_queue_rows(runner["id"])
    return {
        "id": runner["id"],
        "name": runner["name"],
        "position": runner.get("position", 0),
        "is_default": runner["id"] == "default",
        "queue_count": len(rows),
        "enabled_count": sum(1 for row in rows if row.get("enabled")),
        "has_settings": bool(runner.get("settings")),
        "created_at": runner.get("created_at"),
        "updated_at": runner.get("updated_at"),
    }


def _list_payload() -> list[dict]:
    return [_summary(runner) for runner in deps.store.list_runners()]


def _validate_name(name: object) -> tuple[str | None, object | None]:
    clean = str(name or "").strip()
    if not clean:
        return None, helpers.error("Runner name is required.")
    if len(clean) > 64:
        return None, helpers.error("Runner names are limited to 64 characters.")
    return clean, None


@bp.get("/api/runners")
def api_runners_list():
    return jsonify({"runners": _list_payload()})


@bp.get("/api/runners/<runner_id>")
def api_runner_get(runner_id: str):
    runner = deps.store.get_runner(runner_id)
    if runner is None:
        return helpers.error("Runner not found.", 404)
    return jsonify({"runner": _summary(runner)})


@bp.post("/api/runners")
def api_runners_create():
    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        return helpers.error("Expected a JSON object.")
    name, problem = _validate_name(data.get("name"))
    if problem is not None:
        return problem
    existing = deps.store.list_runners()
    if any(
        str(entry.get("name") or "").strip().lower() == name.lower()
        for entry in existing
    ):
        return helpers.error("A runner with that name already exists.")

    copy_from = str(data.get("copy_from") or "default").strip() or "default"
    source, problem = helpers.require_runner(copy_from)
    if problem is not None:
        return problem
    settings = helpers.runner_config_snapshot(copy_from)
    queue = helpers.runner_queue_rows(copy_from)
    runner = deps.store.create_runner(name, settings=settings, queue=queue)
    return (
        jsonify({"runner": _summary(runner), "runners": _list_payload()}),
        201,
    )


@bp.patch("/api/runners/<runner_id>")
def api_runners_update(runner_id: str):
    runner = deps.store.get_runner(runner_id)
    if runner is None:
        return helpers.error("Runner not found.", 404)
    if runner_id == "default":
        return helpers.error("The default runner cannot be renamed.")
    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        return helpers.error("Expected a JSON object.")
    if "name" not in data:
        return jsonify({"runner": _summary(runner), "runners": _list_payload()})
    name, problem = _validate_name(data.get("name"))
    if problem is not None:
        return problem
    existing = deps.store.list_runners()
    if any(
        entry["id"] != runner_id
        and str(entry.get("name") or "").strip().lower() == name.lower()
        for entry in existing
    ):
        return helpers.error("A runner with that name already exists.")
    updated = deps.store.update_runner(runner_id, name=name)
    if updated is None:
        return helpers.error("Runner not found.", 404)
    return jsonify({"runner": _summary(updated), "runners": _list_payload()})


@bp.delete("/api/runners/<runner_id>")
def api_runners_delete(runner_id: str):
    runner = deps.store.get_runner(runner_id)
    if runner is None:
        return helpers.error("Runner not found.", 404)
    if runner_id == "default":
        return helpers.error("The default runner cannot be removed.")
    snapshot = deps.manager.snapshot()
    active_run = snapshot.get("run") or {}
    if snapshot.get("state") in {"running", "stopping"} and (
        str(active_run.get("runner_id") or "default") == runner_id
    ):
        return helpers.error("Stop the active run before removing its runner.", 409)
    deps.store.delete_runner(runner_id)
    return jsonify({"runners": _list_payload()})
