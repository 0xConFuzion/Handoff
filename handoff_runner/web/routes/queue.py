"""Queue ordering, enable/disable, step mode, and model override routes."""
from __future__ import annotations

from flask import Blueprint, jsonify, request

from handoff_runner import sandbox, task_import
from handoff_runner.store import STEP_KEY_RE
from handoff_runner.web import deps, helpers

bp = Blueprint("queue", __name__)

MAX_MODEL_LENGTH = 200


def _json_object():
    """Return (data, error_response) for a JSON request body."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return None, helpers.error("Expected a JSON object.")
    return data, None


def _runner_context(data: dict[str, object] | None = None):
    raw = request.args.get("runner_id")
    if not raw and isinstance(data, dict):
        raw = data.get("runner_id")
    rid = str(raw or "default").strip() or "default"
    runner, problem = helpers.require_runner(rid)
    if problem is not None:
        return rid, None, problem
    return rid, runner, None


def _runner_rows(runner_id: str) -> list[dict]:
    return [dict(row) for row in helpers.runner_queue_rows(runner_id)]


def _runner_entry(rows: list[dict], filename: str) -> dict | None:
    for row in rows:
        if row.get("filename") == filename:
            return row
    return None


def _queue_entry(data: dict[str, object], runner_id: str = "default"):
    """Return (queue entry, error_response) for the request's filename."""
    filename = str(data.get("filename") or "")
    if not filename:
        return None, helpers.error("Handoff not found in the queue.", 404)
    if runner_id == "default":
        entry = deps.store.get_queue_entry(filename)
    else:
        entry = _runner_entry(_runner_rows(runner_id), filename)
    if entry is None:
        return None, helpers.error("Handoff not found in the queue.", 404)
    return entry, None


def _model_value(data: dict[str, object]) -> tuple[str | None, str | None]:
    """Return (model, error) for a queue model request."""
    value = data.get("model")
    if not isinstance(value, str):
        return None, "Model must be text."
    model = value.strip()
    if len(model) > MAX_MODEL_LENGTH:
        return None, f"Model names are limited to {MAX_MODEL_LENGTH} characters."
    return model, None


def _model_engine(data: dict[str, object]) -> tuple[str, str | None]:
    """Return (engine, error) for the engine a model override belongs to.

    An empty engine means "any engine" and is always accepted. A named engine
    must be a registered provider so a stale plugin id cannot be stored.
    """
    value = data.get("engine", "")
    if value is None:
        return "", None
    if not isinstance(value, str):
        return "", "Engine must be text."
    engine = value.strip()
    if not engine:
        return "", None
    if len(engine) > 64 or not deps.registry.provider_known(engine):
        return "", "Unknown engine."
    return engine, None


def _validate_step_key(step_key: str) -> tuple[str | None, str | None]:
    """Validate a step key and return (step_key, error)."""
    if not isinstance(step_key, str) or not STEP_KEY_RE.fullmatch(step_key):
        return None, "Step keys must be 16 lowercase hexadecimal characters."
    return step_key, None


def _parse_mode_fields(data: dict[str, object]):
    mode = data.get("mode")
    if mode not in ("single", "steps"):
        return None, None, None, helpers.error("Queue mode must be 'single' or 'steps'.")
    importer: str | None = None
    if data.get("importer") is not None:
        value = data.get("importer")
        if not isinstance(value, str) or not deps.registry.importer_known(value):
            return None, None, None, helpers.error("Unknown importer.")
        importer = value
    steps_mode: str | None = None
    if data.get("steps_mode") is not None:
        try:
            steps_mode = task_import.validate_mode(data.get("steps_mode"))
        except task_import.TaskImportError as exc:
            return None, None, None, helpers.error(str(exc), exc.status)
    return mode, importer, steps_mode, None


def _merge_step_models(existing: object, updates: object):
    if not isinstance(updates, dict):
        return None, helpers.error("Step models must be an object.")
    merged = dict(existing) if isinstance(existing, dict) else {}
    for step_key, value in updates.items():
        validated_step_key, error = _validate_step_key(step_key)
        if error is not None:
            return None, helpers.error(error)
        if isinstance(value, dict):
            model = value.get("model", "")
            engine = value.get("engine", "")
        elif isinstance(value, str):
            model = value
            engine = ""
        else:
            return None, helpers.error(
                "Step model must be a string or object with 'model' and 'engine' keys."
            )
        if not isinstance(model, str):
            return None, helpers.error("Step model name must be text.")
        model = model.strip()
        if len(model) > MAX_MODEL_LENGTH:
            return None, helpers.error(
                f"Model names are limited to {MAX_MODEL_LENGTH} characters."
            )
        if not isinstance(engine, str):
            return None, helpers.error("Step engine must be text.")
        engine = engine.strip()
        if engine and (len(engine) > 64 or not deps.registry.provider_known(engine)):
            return None, helpers.error("Unknown step engine.")
        if model:
            merged[validated_step_key] = {"model": model, "engine": engine}
        else:
            merged.pop(validated_step_key, None)
    return merged, None


@bp.get("/api/queue")
def api_queue_get():
    """Return one runner's queue (default runner when omitted)."""
    runner_id, runner, problem = _runner_context()
    if problem is not None:
        return problem
    return jsonify(
        {
            "files": helpers.queue_payload(runner_id),
            "runner": helpers.runner_payload(runner),
        }
    )


@bp.patch("/api/queue/files/<path:filename>")
def api_queue_files_patch(filename):
    """Patch queue file with partial model, engine, mode, enabled and step_models."""
    data, problem = _json_object()
    if problem is not None:
        return problem
    runner_id, _runner, problem = _runner_context(data)
    if problem is not None:
        return problem

    if runner_id == "default":
        entry = deps.store.get_queue_entry(filename)
        if entry is None:
            return helpers.error("Handoff not found in the queue.", 404)

        if "model" in data:
            model, error = _model_value(data)
            if error is not None:
                return helpers.error(error)
            engine, error = _model_engine(data)
            if error is not None:
                return helpers.error(error)
            deps.store.set_queue_model(filename, model or "", engine)

        if "step_models" in data:
            replace_step_models = data.get("replace_step_models", False)
            if not isinstance(replace_step_models, bool):
                return helpers.error("replace_step_models must be a boolean.")
            refreshed = deps.store.get_queue_entry(filename) or {}
            existing = {} if replace_step_models else (refreshed.get("step_models") or {})
            merged, problem = _merge_step_models(existing, data.get("step_models", {}))
            if problem is not None:
                return problem
            deps.store.set_queue_step_models(filename, merged)

        if "mode" in data:
            mode, importer, steps_mode, problem = _parse_mode_fields(data)
            if problem is not None:
                return problem
            deps.store.set_queue_mode(filename, mode, importer=importer, steps_mode=steps_mode)

        if "enabled" in data:
            deps.store.set_enabled(filename, bool(data.get("enabled")))

        return jsonify({"files": helpers.queue_payload()})

    rows = _runner_rows(runner_id)
    entry = _runner_entry(rows, filename)
    if entry is None:
        return helpers.error("Handoff not found in the queue.", 404)

    if "model" in data:
        model, error = _model_value(data)
        if error is not None:
            return helpers.error(error)
        engine, error = _model_engine(data)
        if error is not None:
            return helpers.error(error)
        entry["model"] = model or ""
        entry["model_engine"] = engine

    if "step_models" in data:
        replace_step_models = data.get("replace_step_models", False)
        if not isinstance(replace_step_models, bool):
            return helpers.error("replace_step_models must be a boolean.")
        existing = {} if replace_step_models else (entry.get("step_models") or {})
        merged, problem = _merge_step_models(existing, data.get("step_models", {}))
        if problem is not None:
            return problem
        entry["step_models"] = merged

    if "mode" in data:
        mode, importer, steps_mode, problem = _parse_mode_fields(data)
        if problem is not None:
            return problem
        entry["mode"] = mode
        if importer is not None:
            entry["steps_importer"] = importer
        if steps_mode is not None:
            entry["steps_mode"] = steps_mode

    if "enabled" in data:
        entry["enabled"] = bool(data.get("enabled"))

    helpers.save_runner_queue_rows(runner_id, rows)
    return jsonify({"files": helpers.queue_payload(runner_id)})


def _bool_flag(value: object) -> bool:
    if isinstance(value, bool):
        return value
    if value is None:
        return False
    return str(value).strip().lower() in {"1", "true", "yes", "on"}


@bp.get("/api/queue/files/<path:filename>/usage")
def api_queue_file_usage(filename: str):
    """Report which other runners still use a handoff before removal."""
    runner_id, _runner, problem = _runner_context()
    if problem is not None:
        return problem
    with deps.store.queue_lock():
        rows = _runner_rows(runner_id)
        if _runner_entry(rows, filename) is None:
            return helpers.error("Handoff not found in the queue.", 404)
        others = helpers.other_runners_with_file(filename, runner_id)
    return jsonify(
        {
            "filename": filename,
            "runner_id": runner_id,
            "in_queue": True,
            "shared": bool(others),
            "other_runners": others,
            "delete_file": not others,
        }
    )


@bp.delete("/api/queue/files/<path:filename>")
def api_queue_file_delete(filename: str):
    """Remove a handoff from one runner, or delete its file when unshared.

    A handoff present in another runner's queue is only hidden from the
    selected runner. Deleting the shared markdown file requires both that no
    other runner uses it and an explicit ``delete_file`` confirmation.
    """
    data = request.get_json(silent=True)
    if data is None:
        data = {}
    if not isinstance(data, dict):
        return helpers.error("Expected a JSON object.")
    runner_id, _runner, problem = _runner_context(data)
    if problem is not None:
        return problem
    delete_requested = _bool_flag(
        data.get("delete_file", request.args.get("delete_file"))
    )
    with deps.store.queue_lock():
        rows = _runner_rows(runner_id)
        if _runner_entry(rows, filename) is None:
            return helpers.error("Handoff not found in the queue.", 404)
        others = helpers.other_runners_with_file(filename, runner_id)
        if others:
            helpers.hide_runner_queue_file(runner_id, filename)
            return jsonify(
                {
                    "filename": filename,
                    "runner_id": runner_id,
                    "shared": True,
                    "file_deleted": False,
                    "other_runners": others,
                    "files": helpers.queue_payload(runner_id),
                }
            )
        if not delete_requested:
            return helpers.error(
                "This handoff is not used by another runner. Confirm global deletion to remove the file.",
                409,
            )
        directory = helpers.resolve_dir(helpers.raw_settings()["handoff_dir"])
        try:
            path = sandbox.safe_join(directory, filename)
        except sandbox.AccessError:
            return helpers.error("Invalid filename.")
        existed = path.is_symlink() or (path.exists() and path.is_file())
        if existed:
            try:
                path.unlink()
            except OSError as exc:
                return helpers.error_from(exc, "Could not delete the file.")
        helpers.remove_file_from_all_queues(filename)
        return jsonify(
            {
                "filename": filename,
                "runner_id": runner_id,
                "shared": False,
                "file_deleted": existed,
                "other_runners": [],
                "files": helpers.queue_payload(runner_id),
            }
        )


@bp.post("/api/queue/order")
def api_queue_order():
    """Reimplement as thin wrapper over PATCH endpoint."""
    data = request.get_json(silent=True) or {}
    runner_id, _runner, problem = _runner_context(data)
    if problem is not None:
        return problem
    order = data.get("order")
    if not isinstance(order, list) or not all(isinstance(name, str) for name in order):
        return helpers.error("Expected an ordered list of filenames.")
    if runner_id == "default":
        deps.store.set_order(order)
        return jsonify({"files": helpers.queue_payload()})

    rows = _runner_rows(runner_id)
    by_name = {row["filename"]: row for row in rows}
    ordered = [by_name[name] for name in order if name in by_name]
    seen = {row["filename"] for row in ordered}
    for row in rows:
        if row["filename"] not in seen:
            ordered.append(row)
    helpers.save_runner_queue_rows(runner_id, ordered)
    return jsonify({"files": helpers.queue_payload(runner_id)})


@bp.post("/api/queue/toggle")
def api_queue_toggle():
    """Reimplement as thin wrapper over PATCH endpoint."""
    data = request.get_json(silent=True) or {}
    runner_id, _runner, problem = _runner_context(data)
    if problem is not None:
        return problem
    filename = str(data.get("filename") or "")
    if not filename:
        return helpers.error("Missing filename.")
    if runner_id == "default":
        deps.store.set_enabled(filename, bool(data.get("enabled")))
        return jsonify({"files": helpers.queue_payload()})

    rows = _runner_rows(runner_id)
    entry = _runner_entry(rows, filename)
    if entry is not None:
        entry["enabled"] = bool(data.get("enabled"))
        helpers.save_runner_queue_rows(runner_id, rows)
    return jsonify({"files": helpers.queue_payload(runner_id)})


@bp.post("/api/queue/rescan")
def api_queue_rescan():
    """Reimplement as thin wrapper over PATCH endpoint."""
    runner_id, _runner, problem = _runner_context()
    if problem is not None:
        return problem
    return jsonify({"files": helpers.queue_payload(runner_id)})


@bp.post("/api/queue/github-readonly")
def api_queue_github_readonly():
    data, problem = _json_object()
    if problem is not None:
        return problem
    runner_id, _runner, problem = _runner_context(data)
    if problem is not None:
        return problem
    entry, problem = _queue_entry(data, runner_id)
    if problem is not None:
        return problem
    enabled = data.get("enabled")
    if not isinstance(enabled, bool):
        return helpers.error("enabled must be a boolean.")
    if runner_id == "default":
        deps.store.set_queue_github_readonly(entry["filename"], enabled)
        return jsonify({"files": helpers.queue_payload()})

    rows = _runner_rows(runner_id)
    current = _runner_entry(rows, entry["filename"])
    if current is not None:
        current["github_readonly"] = enabled
        helpers.save_runner_queue_rows(runner_id, rows)
    return jsonify({"files": helpers.queue_payload(runner_id)})


@bp.post("/api/queue/mode")
def api_queue_mode():
    """Reimplement as thin wrapper over PATCH endpoint."""
    data, problem = _json_object()
    if problem is not None:
        return problem
    runner_id, _runner, problem = _runner_context(data)
    if problem is not None:
        return problem
    entry, problem = _queue_entry(data, runner_id)
    if problem is not None:
        return problem
    mode, importer, steps_mode, problem = _parse_mode_fields(data)
    if problem is not None:
        return problem
    if runner_id == "default":
        deps.store.set_queue_mode(
            entry["filename"], mode, importer=importer, steps_mode=steps_mode
        )
        return jsonify({"files": helpers.queue_payload()})

    rows = _runner_rows(runner_id)
    current = _runner_entry(rows, entry["filename"])
    if current is not None:
        current["mode"] = mode
        if importer is not None:
            current["steps_importer"] = importer
        if steps_mode is not None:
            current["steps_mode"] = steps_mode
        helpers.save_runner_queue_rows(runner_id, rows)
    return jsonify({"files": helpers.queue_payload(runner_id)})


@bp.post("/api/queue/model")
def api_queue_model():
    """Reimplement as thin wrapper over PATCH endpoint."""
    data, problem = _json_object()
    if problem is not None:
        return problem
    runner_id, _runner, problem = _runner_context(data)
    if problem is not None:
        return problem
    entry, problem = _queue_entry(data, runner_id)
    if problem is not None:
        return problem
    model, error = _model_value(data)
    if error is not None:
        return helpers.error(error)
    engine, error = _model_engine(data)
    if error is not None:
        return helpers.error(error)
    if runner_id == "default":
        deps.store.set_queue_model(entry["filename"], model or "", engine)
        return jsonify({"files": helpers.queue_payload()})

    rows = _runner_rows(runner_id)
    current = _runner_entry(rows, entry["filename"])
    if current is not None:
        current["model"] = model or ""
        current["model_engine"] = engine
        helpers.save_runner_queue_rows(runner_id, rows)
    return jsonify({"files": helpers.queue_payload(runner_id)})


@bp.post("/api/queue/step-model")
def api_queue_step_model():
    """Reimplement as thin wrapper over PATCH endpoint."""
    data, problem = _json_object()
    if problem is not None:
        return problem
    runner_id, _runner, problem = _runner_context(data)
    if problem is not None:
        return problem
    entry, problem = _queue_entry(data, runner_id)
    if problem is not None:
        return problem

    step_key = data.get("step_key")
    if not isinstance(step_key, str) or not STEP_KEY_RE.fullmatch(step_key):
        return helpers.error(
            "Step keys must be 16 lowercase hexadecimal characters."
        )
    model, error = _model_value(data)
    if error is not None:
        return helpers.error(error)
    engine, error = _model_engine(data)
    if error is not None:
        return helpers.error(error)

    if runner_id == "default":
        deps.store.set_queue_step_model(entry["filename"], step_key, model or "", engine)
        stored = deps.store.get_queue_entry(entry["filename"]) or {}
        return jsonify(
            {
                "files": helpers.queue_payload(),
                "steps": stored.get("step_models") or {},
            }
        )

    rows = _runner_rows(runner_id)
    current = _runner_entry(rows, entry["filename"])
    if current is None:
        return helpers.error("Handoff not found in the queue.", 404)
    merged = dict(current.get("step_models") or {})
    if model:
        merged[step_key] = {"model": model, "engine": engine}
    else:
        merged.pop(step_key, None)
    current["step_models"] = merged
    helpers.save_runner_queue_rows(runner_id, rows)
    return jsonify(
        {
            "files": helpers.queue_payload(runner_id),
            "steps": merged,
        }
    )
