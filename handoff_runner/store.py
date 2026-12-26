"""SQLite persistence for the queue, runs, logs, and settings."""
from __future__ import annotations

import os
import sqlite3
import threading
from datetime import datetime
from pathlib import Path

from handoff_runner.store_queue import STEP_KEY_RE as STEP_KEY_RE
from handoff_runner.store_queue import QueueMixin
from handoff_runner.store_runners import RunnersMixin
from handoff_runner.store_runs import RunsMixin
from handoff_runner.store_runs import public_task as public_task
from handoff_runner.store_settings import SETTINGS_CACHE_TTL as SETTINGS_CACHE_TTL
from handoff_runner.store_settings import SettingsMixin
from handoff_runner.store_tasks import TasksMixin
from handoff_runner.values import now_iso_local as now_iso  # noqa: F401  (re-exported)

SCHEMA = """
CREATE TABLE IF NOT EXISTS settings (
    key   TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS queue (
    filename       TEXT PRIMARY KEY,
    position       INTEGER NOT NULL,
    enabled        INTEGER NOT NULL DEFAULT 1,
    mode           TEXT NOT NULL DEFAULT 'single',
    steps_importer TEXT NOT NULL DEFAULT 'markdown-tasks',
    steps_mode     TEXT NOT NULL DEFAULT 'auto',
    model          TEXT NOT NULL DEFAULT '',
    model_engine   TEXT NOT NULL DEFAULT '',
    step_models    TEXT NOT NULL DEFAULT '{}',
    github_readonly INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS runs (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    status           TEXT NOT NULL DEFAULT 'running',
    started_at       TEXT NOT NULL,
    finished_at      TEXT,
    total_items      INTEGER NOT NULL DEFAULT 0,
    completed_items  INTEGER NOT NULL DEFAULT 0,
    command_template TEXT NOT NULL,
    workdir          TEXT NOT NULL,
    engine           TEXT NOT NULL DEFAULT '',
    total_steps      INTEGER NOT NULL DEFAULT 0,
    completed_steps  INTEGER NOT NULL DEFAULT 0,
    llama_errors     INTEGER NOT NULL DEFAULT 0,
    llama_warnings   INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS run_items (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    run_id      INTEGER NOT NULL REFERENCES runs(id) ON DELETE CASCADE,
    filename    TEXT NOT NULL,
    position    INTEGER NOT NULL,
    status      TEXT NOT NULL DEFAULT 'queued',
    exit_code   INTEGER,
    note        TEXT,
    started_at  TEXT,
    finished_at TEXT,
    parent_id   INTEGER REFERENCES run_items(id) ON DELETE CASCADE,
    step_index  INTEGER NOT NULL DEFAULT 0,
    step_key    TEXT NOT NULL DEFAULT '',
    title       TEXT,
    model       TEXT NOT NULL DEFAULT '',
    source_start INTEGER,
    source_end   INTEGER,
    kind         TEXT NOT NULL DEFAULT 'task'
);

CREATE TABLE IF NOT EXISTS run_logs (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    run_id  INTEGER NOT NULL REFERENCES runs(id) ON DELETE CASCADE,
    item_id INTEGER,
    ts      TEXT NOT NULL,
    stream  TEXT NOT NULL DEFAULT 'stdout',
    text    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS run_tasks (
    id            TEXT PRIMARY KEY,
    run_id        INTEGER NOT NULL REFERENCES runs(id) ON DELETE CASCADE,
    item_id       INTEGER,
    parent_task_id TEXT,
    title         TEXT NOT NULL DEFAULT '',
    command       TEXT NOT NULL DEFAULT '',
    status        TEXT NOT NULL DEFAULT 'running',
    pid           INTEGER,
    pgid          INTEGER,
    process_start INTEGER,
    detached      INTEGER NOT NULL DEFAULT 0,
    created_at    TEXT NOT NULL,
    started_at    TEXT,
    finished_at   TEXT,
    exit_code     INTEGER,
    last_activity TEXT,
    output_path   TEXT NOT NULL DEFAULT '',
    output_bytes  INTEGER NOT NULL DEFAULT 0,
    note          TEXT
);

CREATE INDEX IF NOT EXISTS idx_run_items_run ON run_items(run_id, position);
CREATE INDEX IF NOT EXISTS idx_run_items_filename ON run_items(filename, id);
CREATE INDEX IF NOT EXISTS idx_run_logs_run ON run_logs(run_id, id);
CREATE INDEX IF NOT EXISTS idx_run_tasks_run_status
    ON run_tasks(run_id, status, created_at);
CREATE INDEX IF NOT EXISTS idx_run_tasks_item ON run_tasks(item_id);

CREATE TABLE IF NOT EXISTS runners (
    id         TEXT PRIMARY KEY,
    name       TEXT NOT NULL,
    position   INTEGER NOT NULL DEFAULT 0,
    settings   TEXT NOT NULL DEFAULT '{}',
    queue      TEXT NOT NULL DEFAULT '[]',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS queue_hidden (
    runner_id TEXT NOT NULL,
    filename  TEXT NOT NULL,
    PRIMARY KEY (runner_id, filename)
);

CREATE TABLE IF NOT EXISTS run_runners (
    run_id      INTEGER PRIMARY KEY REFERENCES runs(id) ON DELETE CASCADE,
    runner_id   TEXT NOT NULL DEFAULT 'default',
    runner_name TEXT NOT NULL DEFAULT 'Default'
);
"""

# Indexes that depend on the sub-step columns. They are created after the
# column migration in _init_schema: on a legacy database the columns do not
# exist yet when SCHEMA runs, so creating these indexes there would fail.
STEP_INDEXES = """
CREATE INDEX IF NOT EXISTS idx_run_items_parent ON run_items(parent_id);
CREATE INDEX IF NOT EXISTS idx_run_items_order
    ON run_items(run_id, position, step_index, id);
"""


def iso_from_mtime(timestamp: float) -> str:
    return datetime.fromtimestamp(timestamp).astimezone().isoformat(timespec="seconds")


def _restrict_permissions(path: Path, mode: int) -> None:
    """Best-effort chmod; never fail the caller over permissions."""
    try:
        if path.exists():
            os.chmod(path, mode)
    except OSError:
        pass


class Store(SettingsMixin, QueueMixin, RunnersMixin, RunsMixin, TasksMixin):
    """SQLite persistence, split by area into mixins (settings, queue,
    runners, runs/logs/tasks) sharing this class's connection plumbing."""

    def __init__(self, db_path: str | Path) -> None:
        self.db_path = Path(db_path)
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        _restrict_permissions(self.db_path.parent, 0o700)
        # Concurrent HTTP requests can all reconcile the queue at once. A
        # re-entrant lock lets an importer hold it across file publication and
        # a nested sync_queue() call.
        self._queue_lock = threading.RLock()
        # Guards _settings_cache; get_settings is called from the sampler,
        # every service loop, and web request threads.
        self._settings_lock = threading.Lock()
        self._settings_cache: dict[str, str] | None = None
        self._settings_cache_ts: float = 0.0
        self._init_schema()

    # -- plumbing ---------------------------------------------------------
    def connect(self) -> sqlite3.Connection:
        conn = sqlite3.connect(self.db_path, timeout=30)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys=ON")
        conn.execute("PRAGMA busy_timeout=15000")
        # The database and its WAL/SHM sidecars hold handoff text: owner-only.
        for suffix in ("", "-wal", "-shm"):
            _restrict_permissions(Path(str(self.db_path) + suffix), 0o600)
        return conn

    def _init_schema(self) -> None:
        conn = self.connect()
        try:
            conn.execute("PRAGMA journal_mode=WAL")
            conn.executescript(SCHEMA)
            # Databases shipped before the engine column: keep the explicit
            # check for the column the original migration added.
            columns = {row["name"] for row in conn.execute("PRAGMA table_info(runs)").fetchall()}
            if "engine" not in columns:
                conn.execute("ALTER TABLE runs ADD COLUMN engine TEXT NOT NULL DEFAULT ''")
            # Databases shipped before the sub-step columns: add any that are
            # missing. Safe to run on every startup (idempotent).
            self._ensure_columns(
                conn,
                "queue",
                {
                    "mode": "TEXT NOT NULL DEFAULT 'single'",
                    "steps_importer": "TEXT NOT NULL DEFAULT 'markdown-tasks'",
                    "steps_mode": "TEXT NOT NULL DEFAULT 'auto'",
                    "model": "TEXT NOT NULL DEFAULT ''",
                    "model_engine": "TEXT NOT NULL DEFAULT ''",
                    "step_models": "TEXT NOT NULL DEFAULT '{}'",
                    "github_readonly": "INTEGER NOT NULL DEFAULT 0",
                },
            )
            self._normalise_step_models(conn)
            self._ensure_columns(
                conn,
                "runs",
                {
                    "total_steps": "INTEGER NOT NULL DEFAULT 0",
                    "completed_steps": "INTEGER NOT NULL DEFAULT 0",
                    "llama_errors": "INTEGER NOT NULL DEFAULT 0",
                    "llama_warnings": "INTEGER NOT NULL DEFAULT 0",
                },
            )
            self._ensure_columns(
                conn,
                "run_items",
                {
                    "parent_id": "INTEGER REFERENCES run_items(id) ON DELETE CASCADE",
                    "step_index": "INTEGER NOT NULL DEFAULT 0",
                    "step_key": "TEXT NOT NULL DEFAULT ''",
                    "title": "TEXT",
                    "model": "TEXT NOT NULL DEFAULT ''",
                    "source_start": "INTEGER",
                    "source_end": "INTEGER",
                    "kind": "TEXT NOT NULL DEFAULT 'task'",
                },
            )
            # Create the indexes that depend on the sub-step columns now
            # that they exist (they cannot be part of SCHEMA because a
            # legacy database lacks the columns when SCHEMA runs).
            conn.executescript(STEP_INDEXES)
            # Backfill the step counters from the item counters once, after
            # the columns exist. The WHERE clauses make it a no-op on
            # databases that already carry real step counts.
            conn.execute(
                "UPDATE runs SET total_steps = total_items "
                "WHERE total_steps = 0 AND total_items > 0"
            )
            conn.execute(
                "UPDATE runs SET completed_steps = completed_items "
                "WHERE completed_steps = 0 AND completed_items > 0"
            )
            self._ensure_default_runner(conn)
            conn.commit()
        finally:
            conn.close()

    @staticmethod
    def _ensure_columns(conn: sqlite3.Connection, table: str, columns: dict[str, str]) -> None:
        """Add any missing columns to *table* (idempotent startup migration)."""
        existing = {row["name"] for row in conn.execute(f"PRAGMA table_info({table})")}
        for name, definition in columns.items():
            if name not in existing:
                conn.execute(f"ALTER TABLE {table} ADD COLUMN {name} {definition}")

    def _vacuum(self) -> None:
        """Reclaim disk space after history rows have been deleted."""
        conn = self.connect()
        try:
            # VACUUM cannot run inside an implicit transaction.
            conn.isolation_level = None
            conn.execute("VACUUM")
        finally:
            conn.close()

