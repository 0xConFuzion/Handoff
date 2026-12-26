"""Mixin for ``Store``: Runners persistence.

Extracted from ``handoff_runner.store``; methods run on the Store instance
(``self.db_path``/``connect()``/locks are provided by ``Store.__init__``).
"""
from __future__ import annotations

import json
import re
import sqlite3
from typing import Any

from handoff_runner.values import now_iso_local as now_iso


class RunnersMixin:
    """Runner configuration profiles (per-runner settings + queue copies)."""
    @staticmethod
    def _ensure_default_runner(conn: sqlite3.Connection) -> None:
        row = conn.execute("SELECT id FROM runners WHERE id = 'default'").fetchone()
        if row is None:
            now = now_iso()
            conn.execute(
                "INSERT INTO runners(id, name, position, settings, queue, created_at, updated_at) "
                "VALUES ('default', 'Default', 0, '{}', '[]', ?, ?)",
                (now, now),
            )

    @staticmethod
    def _decode_runner_row(row: sqlite3.Row | dict[str, Any]) -> dict[str, Any]:
        data = dict(row)
        try:
            settings = json.loads(data.get("settings") or "{}")
            if not isinstance(settings, dict):
                settings = {}
        except (TypeError, ValueError):
            settings = {}
        try:
            queue = json.loads(data.get("queue") or "[]")
            if not isinstance(queue, list):
                queue = []
        except (TypeError, ValueError):
            queue = []
        data["settings"] = {str(k): str(v) for k, v in settings.items() if v is not None}
        data["queue"] = [entry for entry in queue if isinstance(entry, dict)]
        return data

    def list_runners(self) -> list[dict[str, Any]]:
        conn = self.connect()
        try:
            rows = conn.execute(
                "SELECT * FROM runners ORDER BY position, id"
            ).fetchall()
        finally:
            conn.close()
        return [self._decode_runner_row(row) for row in rows]

    def get_runner(self, runner_id: str) -> dict[str, Any] | None:
        if not runner_id:
            return None
        conn = self.connect()
        try:
            row = conn.execute(
                "SELECT * FROM runners WHERE id = ?", (str(runner_id),)
            ).fetchone()
        finally:
            conn.close()
        return self._decode_runner_row(row) if row is not None else None

    def _next_runner_id(self, conn: sqlite3.Connection, name: str) -> str:
        slug = re.sub(r"[^a-z0-9]+", "-", str(name or "").lower()).strip("-") or "runner"
        slug = slug[:32].strip("-") or "runner"
        existing = {
            row["id"] for row in conn.execute("SELECT id FROM runners").fetchall()
        }
        candidate = slug
        if candidate == "default" or candidate in existing:
            base = slug or "runner"
            suffix = 2
            while True:
                candidate = f"{base}-{suffix}"[:64]
                if candidate != "default" and candidate not in existing:
                    break
                suffix += 1
        return candidate

    def create_runner(
        self,
        name: str,
        *,
        settings: dict[str, Any] | None = None,
        queue: list[dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        clean_name = str(name or "").strip()
        if not clean_name:
            raise ValueError("Runner name is required.")
        if len(clean_name) > 64:
            raise ValueError("Runner names are limited to 64 characters.")
        now = now_iso()
        conn = self.connect()
        try:
            conn.execute("BEGIN IMMEDIATE")
            runner_id = self._next_runner_id(conn, clean_name)
            position = conn.execute(
                "SELECT COALESCE(MAX(position), -1) + 1 FROM runners"
            ).fetchone()[0]
            conn.execute(
                "INSERT INTO runners(id, name, position, settings, queue, created_at, updated_at) "
                "VALUES (?, ?, ?, ?, ?, ?, ?)",
                (
                    runner_id,
                    clean_name,
                    int(position),
                    json.dumps(settings or {}, sort_keys=True),
                    json.dumps(queue or []),
                    now,
                    now,
                ),
            )
            conn.commit()
        finally:
            conn.close()
        runner = self.get_runner(runner_id)
        if runner is None:
            raise RuntimeError(f"Created runner {runner_id!r} could not be loaded.")
        return runner

    def update_runner(
        self,
        runner_id: str,
        *,
        name: str | None = None,
        settings: dict[str, Any] | None = None,
        queue: list[dict[str, Any]] | None = None,
    ) -> dict[str, Any] | None:
        runner = self.get_runner(runner_id)
        if runner is None:
            return None
        clean_name = runner["name"] if name is None else str(name or "").strip()
        if not clean_name:
            raise ValueError("Runner name is required.")
        if len(clean_name) > 64:
            raise ValueError("Runner names are limited to 64 characters.")
        next_settings = runner["settings"] if settings is None else settings
        next_queue = runner["queue"] if queue is None else queue
        conn = self.connect()
        try:
            conn.execute(
                "UPDATE runners SET name = ?, settings = ?, queue = ?, updated_at = ? "
                "WHERE id = ?",
                (
                    clean_name,
                    json.dumps(next_settings or {}, sort_keys=True),
                    json.dumps(next_queue or []),
                    now_iso(),
                    runner_id,
                ),
            )
            conn.commit()
        finally:
            conn.close()
        return self.get_runner(runner_id)

    def delete_runner(self, runner_id: str) -> bool:
        if not runner_id or runner_id == "default":
            return False
        conn = self.connect()
        try:
            cursor = conn.execute("DELETE FROM runners WHERE id = ?", (runner_id,))
            conn.execute("DELETE FROM queue_hidden WHERE runner_id = ?", (runner_id,))
            conn.commit()
            return cursor.rowcount > 0
        finally:
            conn.close()

    # -- runs -------------------------------------------------------------
