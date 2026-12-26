"""Plugin listing, reload, enable, config, and action routes."""
from __future__ import annotations

import logging
import traceback

from flask import Blueprint, jsonify, request

from handoff_runner.plugin_registry import is_secret_field
from handoff_runner.web import deps, helpers

bp = Blueprint("plugins", __name__)


@bp.get("/api/plugins")
def api_plugins():
    return jsonify({"plugins": helpers._plugin_descriptors(), "errors": deps.registry.errors})


@bp.post("/api/plugins/reload")
def api_plugins_reload():
    # Reloading imports plugin code into this privileged process.  It is an
    # administrator operation (session required) and is paused while a run is
    # active so the running agents cannot be steered by a fresh import.
    conflict = helpers.run_conflict()
    if conflict:
        return conflict
    deps.reload_plugins()
    return jsonify({"plugins": helpers._plugin_descriptors(), "errors": deps.registry.errors})


@bp.post("/api/plugins/<plugin_id>/enable")
def api_plugin_enable(plugin_id: str):
    conflict = helpers.run_conflict()
    if conflict:
        return conflict
    descriptor = next(
        (item for item in deps.registry.descriptors if item["id"] == plugin_id), None
    )
    if descriptor is None:
        return helpers.error("Plugin not found.", 404)
    if descriptor.get("builtin"):
        return helpers.error("Built-in providers are always enabled.")
    enabled = bool((request.get_json(silent=True) or {}).get("enabled"))
    if plugin_id == "plan-then-code":
        deps.store.set_settings({"plan_then_code": "1" if enabled else "0"})
    else:
        deps.store.set_settings(
            {f"plugin.{plugin_id}.enabled": "1" if enabled else "0"}
        )
    deps.apply_service_state()
    return jsonify(
        {
            "plugins": helpers._plugin_descriptors(),
            "settings": helpers.public_settings(),
            "errors": deps.registry.errors,
        }
    )


def _plugin_config_updates(
    plugin_id: str, descriptor: dict, body: dict
) -> dict[str, str]:
    """Coerce a config form payload into settings updates (shared save/test)."""
    updates: dict[str, str] = {}
    for field in descriptor.get("config_schema", []):
        key = str(field.get("key") or "")
        if not key or key not in body:
            continue
        value = body.get(key)
        setting_key = deps.registry.setting_key(plugin_id, key)
        if field.get("type") == "switch":
            updates[setting_key] = "1" if bool(value) else "0"
            continue
        if is_secret_field(field):
            if value is None or str(value) == "":
                continue
            updates[setting_key] = str(value).strip()
            continue
        if field.get("type") == "number":
            try:
                number = float(value)
            except (TypeError, ValueError):
                raise ValueError(f"{field.get('label') or key} must be a number.") from None
            updates[setting_key] = str(int(number)) if number.is_integer() else str(number)
            continue
        updates[setting_key] = str(value or "").strip()
    return updates


@bp.post("/api/plugins/<plugin_id>/config")
def api_plugin_config(plugin_id: str):
    conflict = helpers.run_conflict()
    if conflict:
        return conflict
    descriptor = next(
        (item for item in deps.registry.descriptors if item["id"] == plugin_id), None
    )
    if descriptor is None:
        return helpers.error("Plugin not found.", 404)
    if descriptor.get("builtin"):
        return helpers.error("Built-in provider settings are edited in Settings.")
    # Tool sources need their endpoint/headers before they can be enabled, so
    # they may be configured while disabled. Other plugins keep the guard.
    if descriptor.get("kind") != "tool_source":
        settings = helpers.raw_settings()
        if not deps.registry.is_enabled(plugin_id, settings):
            return helpers.error("Plugin is disabled. Enable it first.", 400)
    body = request.get_json(silent=True) or {}
    current = helpers.raw_settings()
    try:
        updates = _plugin_config_updates(plugin_id, descriptor, body)
    except ValueError as exc:
        return helpers.error(str(exc))
    if descriptor.get("kind") == "service":
        service = deps.registry.service(plugin_id)
        if service is not None:
            prospective = dict(current)
            prospective.update(updates)
            try:
                service.validate(deps.registry.config_for(plugin_id, prospective))
            except ValueError as exc:
                logging.error("Plugin validation error: %s", exc)
                logging.error("Traceback: %s", traceback.format_exc())
                return helpers.error("Invalid plugin configuration.")
    deps.store.set_settings(updates)
    return jsonify(
        {
            "plugins": helpers._plugin_descriptors(),
            "settings": helpers.public_settings(),
            "errors": deps.registry.errors,
        }
    )


@bp.post("/api/plugins/<plugin_id>/action")
def api_plugin_action(plugin_id: str):
    conflict = helpers.run_conflict()
    if conflict:
        return conflict
    # SEC-24: never dispatch a disabled provider/service action.
    if not deps.registry.is_enabled(plugin_id, helpers.raw_settings()):
        builtin = next(
            (item for item in deps.registry.descriptors if item["id"] == plugin_id and item.get("builtin")),
            None,
        )
        if builtin is None:
            return helpers.error("Plugin is disabled. Enable it first.", 409)
    provider = deps.registry.provider(plugin_id)
    service = deps.registry.service(plugin_id) if provider is None else None
    if provider is None and service is None:
        return helpers.error("Plugin not found.", 404)
    action_id = str((request.get_json(silent=True) or {}).get("action") or "")
    try:
        if service is not None:
            options = deps.registry.config_for(plugin_id, helpers.raw_settings())
            result = service.action(action_id, options)
        else:
            result = provider.action(action_id, helpers.raw_settings())
    except Exception as exc:  # noqa: BLE001
        logging.error("Plugin action error: %s", exc)
        logging.error("Traceback: %s", traceback.format_exc())
        return helpers.error("Plugin action failed.")
    return jsonify({"result": result})


@bp.post("/api/plugins/<plugin_id>/test")
def api_plugin_test(plugin_id: str):
    """Probe an MCP tool source and report reachability plus tool count.

    Uses the saved configuration and a fresh short-lived client, so a run's
    cached client is untouched. The result is kept in memory and surfaced in
    the plugin descriptors as ``last_probe``.
    """
    conflict = helpers.run_conflict()
    if conflict:
        return conflict
    descriptor = next(
        (item for item in deps.registry.descriptors if item["id"] == plugin_id), None
    )
    if descriptor is None:
        return helpers.error("Plugin not found.", 404)
    if descriptor.get("kind") != "tool_source":
        return helpers.error("Only MCP tool sources can be tested.")
    source = deps.registry.tool_source(plugin_id)
    if source is None:
        return helpers.error("Tool source is not loaded.")
    body = request.get_json(silent=True) or {}
    current = helpers.raw_settings()
    try:
        updates = _plugin_config_updates(plugin_id, descriptor, body)
    except ValueError as exc:
        return helpers.error(str(exc))
    prospective = dict(current)
    prospective.update(updates)
    try:
        config = deps.registry.config_for(plugin_id, prospective)
        source.validate(config)
    except ValueError as exc:
        probe = {
            "ok": False,
            "transport": "none",
            "tool_count": 0,
            "tools": [],
            "error": str(exc),
            "code": "not-configured",
            "hint": "Set a server Command (stdio) or an HTTP endpoint URL.",
        }
    else:
        probe = source.probe(config, timeout=20.0)
    from datetime import datetime

    deps.registry.last_probes[plugin_id] = {
        "at": datetime.now().astimezone().isoformat(timespec="seconds"),
        **probe,
    }
    return jsonify(
        {"probe": deps.registry.last_probes[plugin_id], "plugins": helpers._plugin_descriptors()}
    )
