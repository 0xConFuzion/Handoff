"""Local, opt-in diagnostics storage.

Nothing here is created until the operator explicitly enables local
diagnostics in Settings. The database lives beside the app database inside the
configured data folder and is never transmitted anywhere. The schema stores
only allow-listed, redacted event metadata: no prompts, file contents, request
bodies, query strings, cookies, or model payloads.
"""
from __future__ import annotations

import re
import sqlite3
import time
from pathlib import Path
from typing import Any

MAX_BATCH = 100
MAX_EVENTS = 5000
MAX_AGE_SECONDS = 30 * 86400
ALLOWED_KINDS = {
    "js_error",
    "unhandled_rejection",
    "api_request",
    "tab_view",
    "tab_time",
    "session",
    "action",
    "page_load",
}
ALLOWED_METHODS = {"GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"}
_SAFE_NAME = re.compile(r"[^a-zA-Z0-9_.:-]+")
_SAFE_TAB = re.compile(r"[^a-z0-9_-]+")

PRIVACY_NOTE = (
    "Stored only on this machine in data/diagnostics.db. Records JS errors, "
    "API status counts, tab/session usage, and action failures; never prompts, "
    "file contents, request bodies, query strings, or model data."
)


def _truthy(value: Any) -> bool:
    return str(value).strip().lower() in {"1", "true", "on", "yes"}


def diagnostics_enabled(settings: dict[str, Any] | None) -> bool:
    """Diagnostics collection is strictly opt-in; default is off."""
    return _truthy((settings or {}).get("diagnostics_enabled", "0"))


def _text(value: Any, limit: int) -> str:
    if value is None:
        return ""
    text = str(value).replace("\x00", "")
    text = re.sub(r"[\r\n\t]+", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text[:limit]


def _name(value: Any, limit: int = 64) -> str:
    text = _SAFE_NAME.sub("_", _text(value, limit)).strip("_")
    return text[:limit] or "unknown"


def _tab(value: Any) -> str:
    text = _SAFE_TAB.sub("-", _text(value, 32).lower()).strip("-")
    return text[:32] or "unknown"


def _route(value: Any) -> str:
    text = _text(value, 400)
    text = text.split("?", 1)[0].split("#", 1)[0]
    # Never store identifiers from path segments.
    replacements = [
        (r"^/api/model-sources/[^/]+/models/.+$", "/api/model-sources/:source/models/:repo"),
        (r"^/api/model-sources/[^/]+/", "/api/model-sources/:source/"),
        (r"^/api/importers/[^/]+/", "/api/importers/:id/"),
        (r"^/api/plugins/[^/]+/", "/api/plugins/:id/"),
        (r"^/api/history/\d+/items/\d+/logs$", "/api/history/:id/items/:id/logs"),
        (r"^/api/history/\d+$", "/api/history/:id"),
        (r"^/api/runs/\d+/tasks/[^/]+/", "/api/runs/:id/tasks/:id/"),
        (r"^/api/runs/\d+/tasks/[^/]+$", "/api/runs/:id/tasks/:id"),
        (r"^/api/files/[^/]+/", "/api/files/:id/"),
        (r"^/api/files/[^/]+$", "/api/files/:id"),
        (r"^/api/queue/files/[^/]+/usage$", "/api/queue/files/:id/usage"),
        (r"^/api/queue/files/[^/]+$", "/api/queue/files/:id"),
        (r"^/api/runners/[^/]+$", "/api/runners/:id"),
        (r"^/api/backups/[^/]+$", "/api/backups/:id"),
    ]
    for pattern, replacement in replacements:
        updated = re.sub(pattern, replacement, text)
        if updated != text:
            text = updated
            break
    return text[:200] or "/"


def _number(value: Any, limit: float = 86_400_000.0) -> float | None:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    if number != number or number < 0:
        return None
    return round(min(number, limit), 2)


def sanitize_event(raw: Any) -> dict[str, Any] | None:
    """Return one redacted event row, or None for malformed/disallowed input."""
    if not isinstance(raw, dict):
        return None
    kind = _text(raw.get("kind"), 40)
    if kind not in ALLOWED_KINDS:
        return None
    row: dict[str, Any] = {
        "kind": kind,
        "name": "",
        "session_id": "",
        "tab": "",
        "from_tab": "",
        "method": "",
        "route": "",
        "status": None,
        "ok": None,
        "duration_ms": None,
        "ttfb_ms": None,
        "dom_ms": None,
        "message": "",
    }
    if kind in {"js_error", "unhandled_rejection"}:
        row["name"] = _name(raw.get("name") or ("UnhandledRejection" if kind == "unhandled_rejection" else "Error"))
        row["message"] = _text(raw.get("message"), 300)
    elif kind == "api_request":
        try:
            status = int(raw.get("status"))
        except (TypeError, ValueError):
            return None
        if not 100 <= status <= 599:
            return None
        method = _text(raw.get("method") or "GET", 10).upper()
        row.update(
            status=status,
            method=method if method in ALLOWED_METHODS else "OTHER",
            route=_route(raw.get("route") or "/"),
            duration_ms=_number(raw.get("duration_ms")),
            ok=1 if status < 400 else 0,
        )
    elif kind in {"tab_view", "tab_time"}:
        row["tab"] = _tab(raw.get("tab"))
        row["from_tab"] = _tab(raw.get("from_tab")) if raw.get("from_tab") else ""
        row["duration_ms"] = _number(raw.get("duration_ms"))
    elif kind == "session":
        name = _text(raw.get("name") or "start", 12).lower()
        if name not in {"start", "end"}:
            return None
        row["name"] = name
        row["session_id"] = _name(raw.get("session_id"), 64)
        row["duration_ms"] = _number(raw.get("duration_ms"))
    elif kind == "action":
        row["name"] = _name(raw.get("name") or "action", 80)
        row["ok"] = 1 if bool(raw.get("ok")) else 0
        row["duration_ms"] = _number(raw.get("duration_ms"))
        row["message"] = _text(raw.get("message") or raw.get("error"), 300)
    elif kind == "page_load":
        row.update(
            duration_ms=_number(raw.get("duration_ms")),
            ttfb_ms=_number(raw.get("ttfb_ms")),
            dom_ms=_number(raw.get("dom_ms")),
        )
    return row


_SCHEMA = """
CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts REAL NOT NULL,
    kind TEXT NOT NULL,
    name TEXT NOT NULL DEFAULT '',
    session_id TEXT NOT NULL DEFAULT '',
    tab TEXT NOT NULL DEFAULT '',
    from_tab TEXT NOT NULL DEFAULT '',
    method TEXT NOT NULL DEFAULT '',
    route TEXT NOT NULL DEFAULT '',
    status INTEGER,
    ok INTEGER,
    duration_ms REAL,
    ttfb_ms REAL,
    dom_ms REAL,
    message TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_diag_kind_ts ON events(kind, ts);
CREATE INDEX IF NOT EXISTS idx_diag_ts ON events(ts);
CREATE INDEX IF NOT EXISTS idx_diag_status ON events(status);
"""


class DiagnosticsStore:
    def __init__(self, path: str | Path) -> None:
        self.path = Path(path)

    def _connect(self) -> sqlite3.Connection:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        connection = sqlite3.connect(self.path, timeout=5.0)
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA busy_timeout=3000")
        return connection

    def initialize(self) -> None:
        with self._connect() as connection:
            connection.execute("PRAGMA journal_mode=WAL")
            connection.execute("PRAGMA synchronous=NORMAL")
            connection.executescript(_SCHEMA)

    def add_events(self, events: list[Any]) -> int:
        rows = [row for raw in events[:MAX_BATCH] if (row := sanitize_event(raw)) is not None]
        if not rows:
            return 0
        self.initialize()
        now = time.time()
        with self._connect() as connection:
            connection.executemany(
                "INSERT INTO events(ts, kind, name, session_id, tab, from_tab, method, route, "
                "status, ok, duration_ms, ttfb_ms, dom_ms, message) "
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                [
                    (
                        now,
                        row["kind"],
                        row["name"],
                        row["session_id"],
                        row["tab"],
                        row["from_tab"],
                        row["method"],
                        row["route"],
                        row["status"],
                        row["ok"],
                        row["duration_ms"],
                        row["ttfb_ms"],
                        row["dom_ms"],
                        row["message"],
                    )
                    for row in rows
                ],
            )
            connection.execute(
                "DELETE FROM events WHERE ts < ?", (now - MAX_AGE_SECONDS,)
            )
            connection.execute(
                "DELETE FROM events WHERE id NOT IN "
                "(SELECT id FROM events ORDER BY id DESC LIMIT ?)",
                (MAX_EVENTS,),
            )
        return len(rows)

    @staticmethod
    def _one(connection: sqlite3.Connection, sql: str, params: tuple = ()) -> dict[str, Any] | None:
        row = connection.execute(sql, params).fetchone()
        return dict(row) if row is not None else None

    @staticmethod
    def _all(connection: sqlite3.Connection, sql: str, params: tuple = ()) -> list[dict[str, Any]]:
        return [dict(row) for row in connection.execute(sql, params).fetchall()]

    def summary(self) -> dict[str, Any]:
        self.initialize()
        with self._connect() as connection:
            total_events = int(connection.execute("SELECT COUNT(*) FROM events").fetchone()[0])
            last_event = connection.execute("SELECT MAX(ts) FROM events").fetchone()[0]
            js_counts = {
                row["kind"]: int(row["count"])
                for row in connection.execute(
                    "SELECT kind, COUNT(*) AS count FROM events "
                    "WHERE kind IN ('js_error', 'unhandled_rejection') GROUP BY kind"
                ).fetchall()
            }
            js_recent = self._all(
                connection,
                "SELECT ts, kind, name, message FROM events "
                "WHERE kind IN ('js_error', 'unhandled_rejection') ORDER BY id DESC LIMIT 20",
            )
            api_by_status = {
                str(row["status"]): int(row["count"])
                for row in connection.execute(
                    "SELECT status, COUNT(*) AS count FROM events "
                    "WHERE kind = 'api_request' AND status >= 400 AND status IS NOT NULL "
                    "GROUP BY status ORDER BY status"
                ).fetchall()
            }
            api_timing = self._one(
                connection,
                "SELECT COUNT(*) AS count, AVG(duration_ms) AS avg_ms, MAX(duration_ms) AS max_ms "
                "FROM events WHERE kind = 'api_request' AND duration_ms IS NOT NULL",
            ) or {}
            api_recent = self._all(
                connection,
                "SELECT ts, method, route, status, duration_ms FROM events "
                "WHERE kind = 'api_request' AND status >= 400 ORDER BY id DESC LIMIT 20",
            )
            tab_views = {
                row["tab"]: int(row["count"])
                for row in connection.execute(
                    "SELECT tab, COUNT(*) AS count FROM events "
                    "WHERE kind = 'tab_view' GROUP BY tab ORDER BY count DESC LIMIT 30"
                ).fetchall()
            }
            tab_durations = {
                row["tab"]: {
                    "total_ms": round(float(row["total_ms"] or 0), 1),
                    "count": int(row["count"]),
                }
                for row in connection.execute(
                    "SELECT tab, SUM(duration_ms) AS total_ms, COUNT(*) AS count FROM events "
                    "WHERE kind = 'tab_time' AND duration_ms IS NOT NULL GROUP BY tab"
                ).fetchall()
            }
            session_starts = int(
                connection.execute(
                    "SELECT COUNT(*) FROM events WHERE kind = 'session' AND name = 'start'"
                ).fetchone()[0]
            )
            session_timing = self._one(
                connection,
                "SELECT COUNT(*) AS count, SUM(duration_ms) AS total_ms, "
                "AVG(duration_ms) AS avg_ms, MAX(duration_ms) AS max_ms "
                "FROM events WHERE kind = 'session' AND name = 'end' AND duration_ms IS NOT NULL",
            ) or {}
            session_recent = self._all(
                connection,
                "SELECT ts, session_id, name, duration_ms FROM events "
                "WHERE kind = 'session' ORDER BY id DESC LIMIT 12",
            )
            action_totals = self._one(
                connection,
                "SELECT COUNT(*) AS total, "
                "COALESCE(SUM(CASE WHEN ok = 1 THEN 1 ELSE 0 END), 0) AS success, "
                "COALESCE(SUM(CASE WHEN ok = 0 THEN 1 ELSE 0 END), 0) AS failure, "
                "AVG(duration_ms) AS avg_ms, MAX(duration_ms) AS max_ms "
                "FROM events WHERE kind = 'action'",
            ) or {}
            action_by_name = self._all(
                connection,
                "SELECT name, COUNT(*) AS total, "
                "SUM(CASE WHEN ok = 1 THEN 1 ELSE 0 END) AS success, "
                "SUM(CASE WHEN ok = 0 THEN 1 ELSE 0 END) AS failure, "
                "AVG(duration_ms) AS avg_ms, MAX(duration_ms) AS max_ms "
                "FROM events WHERE kind = 'action' GROUP BY name "
                "ORDER BY failure DESC, total DESC LIMIT 30",
            )
            action_recent = self._all(
                connection,
                "SELECT ts, name, message, duration_ms FROM events "
                "WHERE kind = 'action' AND ok = 0 ORDER BY id DESC LIMIT 20",
            )
            tab_timing = self._one(
                connection,
                "SELECT COUNT(*) AS count, AVG(duration_ms) AS avg_ms, MAX(duration_ms) AS max_ms "
                "FROM events WHERE kind = 'tab_time' AND duration_ms IS NOT NULL",
            ) or {}
            page_load = self._one(
                connection,
                "SELECT ts, duration_ms, ttfb_ms, dom_ms FROM events "
                "WHERE kind = 'page_load' ORDER BY id DESC LIMIT 1",
            )
            page_load_timing = self._one(
                connection,
                "SELECT COUNT(*) AS count, AVG(duration_ms) AS avg_ms, MAX(duration_ms) AS max_ms "
                "FROM events WHERE kind = 'page_load' AND duration_ms IS NOT NULL",
            ) or {}
        try:
            db_bytes = self.path.stat().st_size if self.path.exists() else 0
        except OSError:
            db_bytes = 0
        return {
            "generated_at": time.time(),
            "totals": {
                "events": total_events,
                "last_event_at": last_event,
                "db_bytes": db_bytes,
                "privacy": PRIVACY_NOTE,
            },
            "js": {
                "errors": js_counts.get("js_error", 0),
                "rejections": js_counts.get("unhandled_rejection", 0),
                "total": sum(js_counts.values()),
                "recent": js_recent,
            },
            "api": {
                "errors_by_status": api_by_status,
                "error_total": sum(api_by_status.values()),
                "timing": {
                    "count": int(api_timing.get("count") or 0),
                    "avg_ms": round(float(api_timing.get("avg_ms") or 0), 1),
                    "max_ms": round(float(api_timing.get("max_ms") or 0), 1),
                },
                "recent_errors": api_recent,
            },
            "tabs": {
                "views": tab_views,
                "durations": tab_durations,
            },
            "sessions": {
                "starts": session_starts,
                "completed": int(session_timing.get("count") or 0),
                "total_ms": round(float(session_timing.get("total_ms") or 0), 1),
                "avg_ms": round(float(session_timing.get("avg_ms") or 0), 1),
                "max_ms": round(float(session_timing.get("max_ms") or 0), 1),
                "recent": session_recent,
            },
            "actions": {
                "total": int(action_totals.get("total") or 0),
                "success": int(action_totals.get("success") or 0),
                "failure": int(action_totals.get("failure") or 0),
                "avg_ms": round(float(action_totals.get("avg_ms") or 0), 1),
                "max_ms": round(float(action_totals.get("max_ms") or 0), 1),
                "by_name": action_by_name,
                "recent_failures": action_recent,
            },
            "timings": {
                "api": {
                    "count": int(api_timing.get("count") or 0),
                    "avg_ms": round(float(api_timing.get("avg_ms") or 0), 1),
                    "max_ms": round(float(api_timing.get("max_ms") or 0), 1),
                },
                "actions": {
                    "count": int(action_totals.get("total") or 0),
                    "avg_ms": round(float(action_totals.get("avg_ms") or 0), 1),
                    "max_ms": round(float(action_totals.get("max_ms") or 0), 1),
                },
                "tabs": {
                    "count": int(tab_timing.get("count") or 0),
                    "avg_ms": round(float(tab_timing.get("avg_ms") or 0), 1),
                    "max_ms": round(float(tab_timing.get("max_ms") or 0), 1),
                },
                "page_load": {
                    "latest": page_load,
                    "count": int(page_load_timing.get("count") or 0),
                    "avg_ms": round(float(page_load_timing.get("avg_ms") or 0), 1),
                    "max_ms": round(float(page_load_timing.get("max_ms") or 0), 1),
                },
            },
        }

    def reset(self) -> None:
        if not self.path.exists():
            return
        with self._connect() as connection:
            connection.executescript(_SCHEMA)
            connection.execute("DELETE FROM events")
            connection.commit()
        try:
            connection = sqlite3.connect(self.path, timeout=5.0)
            connection.execute("VACUUM")
            connection.close()
        except sqlite3.Error:
            pass

    def export(self, limit: int = MAX_EVENTS) -> dict[str, Any]:
        self.initialize()
        limit = max(1, min(int(limit), MAX_EVENTS))
        with self._connect() as connection:
            rows = self._all(
                connection,
                "SELECT ts, kind, name, session_id, tab, from_tab, method, route, status, ok, "
                "duration_ms, ttfb_ms, dom_ms, message FROM events ORDER BY id DESC LIMIT ?",
                (limit,),
            )
        rows.reverse()
        return {
            "exported_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "privacy": PRIVACY_NOTE,
            "events": rows,
        }
