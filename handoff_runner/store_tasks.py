"""Mixin for ``Store``: background task records (create/update/get/list).

Extracted from ``store_runs``; methods run on the Store instance.
"""
from __future__ import annotations

from typing import Any

from handoff_runner.values import now_iso_local as now_iso


class TasksMixin:
    """CRUD + stale-task sweeping for run_tasks rows."""

    def create_task(self, task: dict[str, Any]) -> dict[str, Any]:
        """Insert one background-task record and return its stored shape."""
        fields = {key: task.get(key) for key in self._TASK_FIELDS}
        for key, default in self._TASK_DEFAULTS.items():
            if fields.get(key) is None:
                fields[key] = default
        fields["run_id"] = int(fields["run_id"])
        fields["detached"] = 1 if fields.get("detached") else 0
        if fields.get("created_at") is None:
            fields["created_at"] = now_iso()
        columns = ", ".join(fields)
        placeholders = ", ".join("?" for _ in fields)
        conn = self.connect()
        try:
            conn.execute(
                f"INSERT INTO run_tasks(id, {columns}) VALUES (?, {placeholders})",
                (str(task["id"]), *fields.values()),
            )
            conn.commit()
            row = conn.execute(
                "SELECT * FROM run_tasks WHERE id = ?", (str(task["id"]),)
            ).fetchone()
        finally:
            conn.close()
        return dict(row) if row else {}

    def update_task(self, task_id: str, **fields: Any) -> None:
        if not fields:
            return
        allowed = {key: value for key, value in fields.items() if key in self._TASK_FIELDS}
        if not allowed:
            return
        columns = ", ".join(f"{key} = ?" for key in allowed)
        conn = self.connect()
        try:
            conn.execute(
                f"UPDATE run_tasks SET {columns} WHERE id = ?",
                (*allowed.values(), task_id),
            )
            conn.commit()
        finally:
            conn.close()

    def get_task(self, task_id: str) -> dict | None:
        conn = self.connect()
        try:
            row = conn.execute(
                "SELECT * FROM run_tasks WHERE id = ?", (task_id,)
            ).fetchone()
        finally:
            conn.close()
        return dict(row) if row else None

    def list_tasks(
        self, run_id: int, *, active_only: bool = False
    ) -> list[dict]:
        conn = self.connect()
        try:
            query = "SELECT * FROM run_tasks WHERE run_id = ?"
            params: list[Any] = [run_id]
            if active_only:
                query += " AND status IN ('running', 'waiting')"
            query += " ORDER BY created_at, id"
            rows = conn.execute(query, params).fetchall()
        finally:
            conn.close()
        return [dict(row) for row in rows]

    def mark_stale_tasks(self) -> int:
        """Mark tasks left active by a crash/restart as interrupted.

        The process is gone by definition once the app has restarted, so the
        record must never keep claiming that work is running.
        """
        conn = self.connect()
        try:
            finished = now_iso()
            cursor = conn.execute(
                "UPDATE run_tasks SET status = 'interrupted', finished_at = ?, "
                "last_activity = ?, note = COALESCE(note, 'Interrupted (app restarted)') "
                "WHERE status IN ('running', 'waiting')",
                (finished, finished),
            )
            conn.commit()
            return max(cursor.rowcount, 0)
        finally:
            conn.close()
