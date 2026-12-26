"""Mixin for ``Store``: Runs persistence.

Extracted from ``handoff_runner.store``; methods run on the Store instance
(``self.db_path``/``connect()``/locks are provided by ``Store.__init__``).
"""
from __future__ import annotations

import sqlite3
from typing import Any

from handoff_runner.values import now_iso_local as now_iso

# Fields safe to expose for a background task. Process ids, owning paths, and
# the full command are internal and must never reach an API/SSE client.
_TASK_PUBLIC_FIELDS = (
    "id",
    "run_id",
    "item_id",
    "title",
    "status",
    "detached",
    "created_at",
    "started_at",
    "finished_at",
    "exit_code",
    "last_activity",
    "output_bytes",
    "note",
)


def public_task(task: dict[str, Any]) -> dict[str, Any]:
    """Project a ``run_tasks`` row to its API-safe shape."""
    view = {key: task.get(key) for key in _TASK_PUBLIC_FIELDS}
    view["title"] = view.get("title") or task.get("id")
    view["detached"] = bool(task.get("detached"))
    view["output_bytes"] = int(task.get("output_bytes") or 0)
    return view


class RunsMixin:
    """Runs, items, logs, background tasks, and history retention."""
    def create_run(
        self,
        template: str,
        workdir: str,
        filenames: list[str],
        started_at: str | None = None,
        engine: str = "",
        models: dict[str, str] | None = None,
        runner_id: str = "default",
        runner_name: str = "Default",
    ) -> tuple[int, list[dict]]:
        """Create a run with one parent item per filename.

        When *models* is provided, the parent item for each filename stores
        ``model=models.get(filename, "")``. ``total_steps`` starts at
        ``len(filenames)``; callers that add child steps run
        ``recompute_run_totals`` afterwards.
        """
        started_at = started_at or now_iso()
        conn = self.connect()
        try:
            cursor = conn.execute(
                "INSERT INTO runs(status, started_at, total_items, total_steps, "
                "command_template, workdir, engine) "
                "VALUES ('running', ?, ?, ?, ?, ?, ?)",
                (started_at, len(filenames), len(filenames), template, workdir, engine),
            )
            run_id = int(cursor.lastrowid)
            conn.execute(
                "INSERT OR REPLACE INTO run_runners(run_id, runner_id, runner_name) "
                "VALUES (?, ?, ?)",
                (run_id, str(runner_id or "default"), str(runner_name or "Default")),
            )
            items = []
            for position, filename in enumerate(filenames):
                model = (models or {}).get(filename, "")
                item_cursor = conn.execute(
                    "INSERT INTO run_items(run_id, filename, position, status, model) "
                    "VALUES (?, ?, ?, 'queued', ?)",
                    (run_id, filename, position, model),
                )
                items.append(
                    {
                        "id": int(item_cursor.lastrowid),
                        "run_id": run_id,
                        "filename": filename,
                        "position": position,
                        "status": "queued",
                        "exit_code": None,
                        "note": None,
                        "started_at": None,
                        "finished_at": None,
                        "parent_id": None,
                        "step_index": 0,
                        "step_key": "",
                        "title": None,
                        "model": model,
                        "source_start": None,
                        "source_end": None,
                        "kind": "task",
                    }
                )
            conn.commit()
        finally:
            conn.close()
        return run_id, items

    def add_run_steps(
        self, run_id: int, parent_id: int, steps: list[dict]
    ) -> list[dict]:
        """Insert child steps under a parent run item.

        Each step dict may contain: title, model, step_key, source_start,
        source_end.
        Children share the parent's position and get step_index 1..N.
        Returns the inserted rows shaped like create_run items.
        """
        conn = self.connect()
        try:
            parent = conn.execute(
                "SELECT id, run_id, filename, position FROM run_items WHERE id = ?",
                (parent_id,),
            ).fetchone()
            if parent is None or parent["run_id"] != run_id:
                raise ValueError(f"Parent item {parent_id} not found in run {run_id}")
            items = []
            for index, step in enumerate(steps, start=1):
                item_cursor = conn.execute(
                    "INSERT INTO run_items(run_id, filename, position, status, parent_id, "
                    "step_index, step_key, title, model, source_start, source_end, kind) "
                    "VALUES (?, ?, ?, 'queued', ?, ?, ?, ?, ?, ?, ?, ?)",
                    (
                        run_id,
                        parent["filename"],
                        parent["position"],
                        parent_id,
                        index,
                        step.get("step_key", ""),
                        step.get("title"),
                        step.get("model", ""),
                        step.get("source_start"),
                        step.get("source_end"),
                        step.get("kind") or "task",
                    ),
                )
                items.append(
                    {
                        "id": int(item_cursor.lastrowid),
                        "run_id": run_id,
                        "filename": parent["filename"],
                        "position": parent["position"],
                        "status": "queued",
                        "exit_code": None,
                        "note": None,
                        "started_at": None,
                        "finished_at": None,
                        "parent_id": parent_id,
                        "step_index": index,
                        "step_key": step.get("step_key", ""),
                        "title": step.get("title"),
                        "model": step.get("model", ""),
                        "source_start": step.get("source_start"),
                        "source_end": step.get("source_end"),
                        "kind": step.get("kind") or "task",
                    }
                )
            conn.commit()
        finally:
            conn.close()
        return items

    def recompute_run_totals(self, run_id: int) -> dict:
        """Recompute the runs counters from the run_items tree.

        ``total_items`` counts parents, ``total_steps`` counts leaves (items
        with no children), and the ``completed_*`` counters count items in a
        terminal status (success, failed, cancelled, skipped).
        """
        terminal = "'success', 'failed', 'cancelled', 'skipped'"
        conn = self.connect()
        try:
            conn.execute(
                "UPDATE runs SET "
                "total_items = ("
                "  SELECT COUNT(*) FROM run_items "
                "  WHERE run_id = ? AND parent_id IS NULL), "
                "total_steps = ("
                "  SELECT COUNT(*) FROM run_items child "
                "  WHERE child.run_id = ? AND NOT EXISTS ("
                "    SELECT 1 FROM run_items grand "
                "    WHERE grand.run_id = ? AND grand.parent_id = child.id)), "
                "completed_items = ("
                "  SELECT COUNT(*) FROM run_items "
                "  WHERE run_id = ? AND parent_id IS NULL "
                f"  AND status IN ({terminal})), "
                "completed_steps = ("
                "  SELECT COUNT(*) FROM run_items child "
                "  WHERE child.run_id = ? AND NOT EXISTS ("
                "    SELECT 1 FROM run_items grand "
                "    WHERE grand.run_id = ? AND grand.parent_id = child.id) "
                f"  AND child.status IN ({terminal})) "
                "WHERE id = ?",
                (run_id, run_id, run_id, run_id, run_id, run_id, run_id),
            )
            conn.commit()
            row = conn.execute(
                "SELECT total_items, completed_items, total_steps, completed_steps "
                "FROM runs WHERE id = ?",
                (run_id,),
            ).fetchone()
        finally:
            conn.close()
        if row is None:
            raise ValueError(f"Run {run_id} not found")
        return {
            "total_items": row["total_items"],
            "completed_items": row["completed_items"],
            "total_steps": row["total_steps"],
            "completed_steps": row["completed_steps"],
        }

    def update_run(self, run_id: int, **fields: Any) -> None:
        if not fields:
            return
        columns = ", ".join(f"{key} = ?" for key in fields)
        conn = self.connect()
        try:
            conn.execute(
                f"UPDATE runs SET {columns} WHERE id = ?",
                (*fields.values(), run_id),
            )
            conn.commit()
        finally:
            conn.close()

    def update_run_item(self, item_id: int, **fields: Any) -> None:
        if not fields:
            return
        columns = ", ".join(f"{key} = ?" for key in fields)
        conn = self.connect()
        try:
            conn.execute(
                f"UPDATE run_items SET {columns} WHERE id = ?",
                (*fields.values(), item_id),
            )
            conn.commit()
        finally:
            conn.close()

    def append_logs_batch(
        self, rows: list[tuple[int, int | None, str, str, str]]
    ) -> None:
        """Insert (run_id, item_id, ts, stream, text) rows in one transaction."""
        if not rows:
            return
        conn = self.connect()
        try:
            conn.executemany(
                "INSERT INTO run_logs(run_id, item_id, ts, stream, text) "
                "VALUES (?, ?, ?, ?, ?)",
                rows,
            )
            conn.commit()
        finally:
            conn.close()

    def add_logs(self, rows: list[tuple[int, int | None, str, str, str]]) -> None:
        """rows: (run_id, item_id, ts, stream, text)."""
        self.append_logs_batch(rows)

    def list_runs(self, limit: int = 100) -> list[dict]:
        conn = self.connect()
        try:
            rows = conn.execute(
                "SELECT * FROM runs ORDER BY id DESC LIMIT ?", (limit,)
            ).fetchall()
            run_ids = [row["id"] for row in rows]
            counts: dict[int, sqlite3.Row] = {}
            items: dict[int, list[dict]] = {}
            runner_meta: dict[int, dict[str, str]] = {}
            if run_ids:
                placeholders = ",".join("?" for _ in run_ids)
                runner_meta = {
                    int(meta["run_id"]): {
                        "runner_id": str(meta["runner_id"] or "default"),
                        "runner_name": str(meta["runner_name"] or "Default"),
                    }
                    for meta in conn.execute(
                        f"SELECT run_id, runner_id, runner_name FROM run_runners "
                        f"WHERE run_id IN ({placeholders})",
                        run_ids,
                    ).fetchall()
                }
                counts = {
                    row["run_id"]: row
                    for row in conn.execute(
                        "SELECT run_id, "
                        "SUM(CASE WHEN status = 'success' THEN 1 ELSE 0 END) AS success, "
                        "SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) AS failed, "
                        "SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled, "
                        "SUM(CASE WHEN status = 'skipped' THEN 1 ELSE 0 END) AS skipped "
                        f"FROM run_items WHERE run_id IN ({placeholders}) "
                        "AND parent_id IS NULL "
                        "GROUP BY run_id",
                        run_ids,
                    ).fetchall()
                }
                for item in conn.execute(
                    f"SELECT run_id, filename, status, note FROM run_items "
                    f"WHERE run_id IN ({placeholders}) AND parent_id IS NULL "
                    "ORDER BY position, id",
                    run_ids,
                ).fetchall():
                    items.setdefault(item["run_id"], []).append(
                        {
                            "filename": item["filename"],
                            "status": item["status"],
                            "note": item["note"],
                        }
                    )
        finally:
            conn.close()

        runs = []
        for row in rows:
            stats = counts.get(row["id"])
            runs.append(
                {
                    **dict(row),
                    "success_count": int(stats["success"] or 0) if stats else 0,
                    "failed_count": int(stats["failed"] or 0) if stats else 0,
                    "cancelled_count": int(stats["cancelled"] or 0) if stats else 0,
                    "skipped_count": int(stats["skipped"] or 0) if stats else 0,
                    "item_count": len(items.get(row["id"], [])),
                    "items": items.get(row["id"], []),
                    "runner_id": runner_meta.get(row["id"], {}).get("runner_id", "default"),
                    "runner_name": runner_meta.get(row["id"], {}).get("runner_name", "Default"),
                }
            )
        return runs

    def get_run(self, run_id: int, include_logs: bool = True) -> dict | None:
        conn = self.connect()
        try:
            run = conn.execute("SELECT * FROM runs WHERE id = ?", (run_id,)).fetchone()
            if run is None:
                return None
            items = conn.execute(
                "SELECT * FROM run_items WHERE run_id = ? "
                "ORDER BY position, step_index, id",
                (run_id,),
            ).fetchall()
            tasks = conn.execute(
                "SELECT * FROM run_tasks WHERE run_id = ? ORDER BY created_at, id",
                (run_id,),
            ).fetchall()
            logs = []
            if include_logs:
                logs = conn.execute(
                    "SELECT id, run_id, item_id, ts, stream, text FROM run_logs "
                    "WHERE run_id = ? ORDER BY id",
                    (run_id,),
                ).fetchall()
            runner_row = conn.execute(
                "SELECT runner_id, runner_name FROM run_runners WHERE run_id = ?",
                (run_id,),
            ).fetchone()
        finally:
            conn.close()
        return {
            **dict(run),
            "items": [dict(item) for item in items],
            "tasks": [public_task(dict(task)) for task in tasks],
            "logs": [dict(log) for log in logs],
            "runner_id": str(runner_row["runner_id"]) if runner_row else "default",
            "runner_name": str(runner_row["runner_name"]) if runner_row else "Default",
        }

    def get_item_logs(self, run_id: int, item_id: int) -> list[dict]:
        conn = self.connect()
        try:
            rows = conn.execute(
                "SELECT id, run_id, item_id, ts, stream, text FROM run_logs "
                "WHERE run_id = ? AND item_id = ? ORDER BY id",
                (run_id, item_id),
            ).fetchall()
        finally:
            conn.close()
        return [dict(row) for row in rows]

    def get_recent_logs(self, run_id: int, limit: int = 5000) -> list[dict]:
        """Return up to ``limit`` of the newest logs in chronological order."""
        conn = self.connect()
        try:
            rows = conn.execute(
                "SELECT id, run_id, item_id, ts, stream, text FROM run_logs "
                "WHERE run_id = ? ORDER BY id DESC LIMIT ?",
                (run_id, limit),
            ).fetchall()
        finally:
            conn.close()
        return [dict(row) for row in reversed(rows)]

    def get_stream_logs(
        self, run_id: int, stream: str, limit: int = 5000
    ) -> list[dict]:
        """Return the newest logs of one stream, in chronological order."""
        conn = self.connect()
        try:
            rows = conn.execute(
                "SELECT id, run_id, item_id, ts, stream, text FROM run_logs "
                "WHERE run_id = ? AND stream = ? ORDER BY id DESC LIMIT ?",
                (run_id, stream, limit),
            ).fetchall()
        finally:
            conn.close()
        return [dict(row) for row in reversed(rows)]

    def get_run_item(self, run_id: int, item_id: int) -> dict | None:
        conn = self.connect()
        try:
            row = conn.execute(
                "SELECT * FROM run_items WHERE run_id = ? AND id = ?",
                (run_id, item_id),
            ).fetchone()
        finally:
            conn.close()
        return dict(row) if row else None

    # -- background tasks --------------------------------------------------
    _TASK_FIELDS = (
        "run_id",
        "item_id",
        "parent_task_id",
        "title",
        "command",
        "status",
        "pid",
        "pgid",
        "process_start",
        "detached",
        "created_at",
        "started_at",
        "finished_at",
        "exit_code",
        "last_activity",
        "output_path",
        "output_bytes",
        "note",
    )

    # Columns declared NOT NULL with a SQL default in SCHEMA. Because every
    # field is always present in the INSERT, a Python ``None`` would override
    # the SQL default, so substitute the same value here.
    _TASK_DEFAULTS = {
        "title": "",
        "command": "",
        "status": "running",
        "detached": 0,
        "output_path": "",
        "output_bytes": 0,
    }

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

    def delete_run(self, run_id: int) -> bool:
        conn = self.connect()
        try:
            cursor = conn.execute("DELETE FROM runs WHERE id = ?", (run_id,))
            conn.commit()
            return cursor.rowcount > 0
        finally:
            conn.close()

    def clear_history(self) -> None:
        conn = self.connect()
        try:
            with conn:
                conn.execute("DELETE FROM runs")
        finally:
            conn.close()
        self._vacuum()

    def prune_history(self, keep_runs: int) -> int:
        """Delete all but the newest *keep_runs* runs and reclaim space."""
        keep = max(int(keep_runs), 0)
        if keep <= 0:
            return 0
        conn = self.connect()
        try:
            with conn:
                cutoff = conn.execute(
                    "SELECT id FROM runs ORDER BY id DESC LIMIT 1 OFFSET ?",
                    (keep,),
                ).fetchone()
                if cutoff is None:
                    return 0
                cursor = conn.execute(
                    "DELETE FROM runs WHERE id <= ?", (cutoff["id"],)
                )
                deleted = max(cursor.rowcount, 0)
        finally:
            conn.close()
        if deleted:
            self._vacuum()
        return deleted

    def enforce_history_retention(self) -> int:
        """Apply the stored ``history_retention_runs`` setting, if any.

        ``0`` (the default) keeps every run, preserving the existing behaviour.
        """
        try:
            keep = int(str(self.get_settings().get("history_retention_runs") or "0"))
        except (TypeError, ValueError):
            keep = 0
        return self.prune_history(keep)

    def fail_stale_runs(self) -> int:
        """Mark runs left in 'running' by a crash/restart as failed."""
        conn = self.connect()
        try:
            stale = [
                row["id"]
                for row in conn.execute(
                    "SELECT id FROM runs WHERE status = 'running'"
                ).fetchall()
            ]
            if not stale:
                conn.commit()
            else:
                finished = now_iso()
                conn.execute(
                    "UPDATE runs SET status = 'failed', finished_at = ? WHERE status = 'running'",
                    (finished,),
                )
                placeholders = ",".join("?" for _ in stale)
                conn.execute(
                    f"UPDATE run_items SET status = 'failed', "
                    f"note = 'Interrupted (app restarted)', finished_at = ? "
                    f"WHERE run_id IN ({placeholders}) "
                    f"AND status IN ('running', 'waiting_on_tasks', 'queued')",
                    (finished, *stale),
                )
                conn.commit()
        finally:
            conn.close()
        # Task records are independent of the run-status sweep: a task can be
        # persisted without its run row still saying 'running'.
        self.mark_stale_tasks()
        return len(stale)

    def last_run(self, include_logs: bool = True) -> dict | None:
        conn = self.connect()
        try:
            row = conn.execute(
                "SELECT id FROM runs ORDER BY id DESC LIMIT 1"
            ).fetchone()
        finally:
            conn.close()
        return self.get_run(int(row["id"]), include_logs=include_logs) if row else None
