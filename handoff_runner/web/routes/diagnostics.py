"""Local opt-in diagnostics: JS errors, API error counts, usage, timings."""
from __future__ import annotations

import logging

from flask import Blueprint, jsonify, request

from handoff_runner import config
from handoff_runner.diagnostics import (
    DiagnosticsStore,
    MAX_BATCH,
    PRIVACY_NOTE,
    diagnostics_enabled,
)
from handoff_runner.performance.collector import perf_enabled
from handoff_runner.web import deps, helpers

LOGGER = logging.getLogger(__name__)

bp = Blueprint("diagnostics", __name__)


def _store() -> DiagnosticsStore:
    return DiagnosticsStore(config.DATA_DIR / "diagnostics.db")


def _enabled() -> bool:
    return diagnostics_enabled(helpers.raw_settings())


def _performance_summary() -> dict | None:
    settings = helpers.raw_settings()
    if not perf_enabled(settings):
        return {"enabled": False}
    collector = deps.performance
    if collector is None:
        return {"enabled": True, "running": False}
    try:
        summary = collector.summary()
    except Exception:  # noqa: BLE001 - diagnostics must never fail the request
        LOGGER.warning("Performance summary unavailable", exc_info=True)
        return {"enabled": True, "running": False, "error": "Performance summary unavailable."}
    return {
        "enabled": True,
        "running": bool(summary.get("running")),
        "status": summary.get("status"),
        "live": summary.get("live"),
        "averages": summary.get("averages"),
        "totals": summary.get("totals"),
    }


@bp.get("/api/diagnostics/summary")
def api_diagnostics_summary():
    if not _enabled():
        return jsonify({"enabled": False, "privacy": PRIVACY_NOTE})
    payload = _store().summary()
    payload["enabled"] = True
    payload["privacy"] = PRIVACY_NOTE
    payload["performance"] = _performance_summary()
    return jsonify(payload)


@bp.post("/api/diagnostics/events")
def api_diagnostics_events():
    if not _enabled():
        return jsonify({"enabled": False, "accepted": 0})
    data = request.get_json(silent=True)
    if not isinstance(data, dict) or not isinstance(data.get("events"), list):
        return helpers.error("Expected an events list.")
    events = data["events"][:MAX_BATCH]
    accepted = _store().add_events(events)
    return jsonify({"enabled": True, "accepted": accepted})


@bp.post("/api/diagnostics/reset")
def api_diagnostics_reset():
    if not _enabled():
        return jsonify({"enabled": False})
    store = _store()
    store.reset()
    payload = store.summary()
    payload["enabled"] = True
    payload["privacy"] = PRIVACY_NOTE
    payload["performance"] = _performance_summary()
    return jsonify({"ok": True, **payload})


@bp.get("/api/diagnostics/export")
def api_diagnostics_export():
    if not _enabled():
        return helpers.error("Local diagnostics are off.", 409)
    return jsonify(_store().export())
