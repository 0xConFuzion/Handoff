"""SQLite history for the performance collector.

The performance database is deliberately separate from ``app.db``: it grows
fast, is pruned aggressively, and must never put the queue or run history at
risk. Web request paths open one short-lived connection per call. The sampler
thread instead holds a single persistent write connection for its lifetime
(see :meth:`PerfStore.open_persistent`): keeping one writer open keeps the
``-wal``/``-shm`` sidecars stable instead of creating and tearing them down
on every sample, and lets bursty timing rows land in one transaction.
"""
from __future__ import annotations

import json
import sqlite3
import threading
import time
from pathlib import Path
from typing import Any

SAMPLE_FIELDS = (
    "ts",
    "run_id",
    "item_id",
    "cpu_pct",
    "rss_bytes",
    "pss_bytes",
    "threads",
    "fds",
    "sys_mem_used",
    "sys_mem_total",
    "sys_mem_pct",
    "load1",
    "gpu_util",
    "gpu_mem_used",
    "gpu_mem_total",
    "gpu_power_w",
    "gpu_temp_c",
    "cpu_temp_c",
    "nvme_temp_c",
    "disk_read_bps",
    "disk_write_bps",
    "ai_rss_bytes",
    "ai_cpu_pct",
    "app_cpu_pct",
    "ai_processes",
    "model",
    "kv_cache_pct",
    "llama_prompt_tokens",
    "llama_predicted_tokens",
    "llama_prompt_tps",
    "llama_decode_tps",
    "llama_requests_processing",
    "llama_requests_deferred",
    "context_tokens",
    "context_window",
)

RUN_FIELDS = (
    "run_id",
    "engine",
    "started_at",
    "started_ts",
    "finished_at",
    "wall_s",
    "items",
    "success",
    "failed",
    "cancelled",
    "skipped",
    "peak_rss_bytes",
    "peak_ai_rss_bytes",
    "peak_gpu_mem",
    "peak_gpu_temp_c",
    "peak_cpu_temp_c",
    "gpu_power_avg_w",
    "energy_wh",
    "disk_read_bytes",
    "disk_write_bytes",
    "prompt_tokens",
    "completion_tokens",
    "requests",
    "tokens_per_second",
    "models",
    "peak_context_tokens",
    "context_window",
    "peak_kv_cache_pct",
)

TIMING_FIELDS = (
    "ts",
    "run_id",
    "item_id",
    "step",
    "model",
    "role",
    "wall_ms",
    "ttft_ms",
    "prompt_tokens",
    "completion_tokens",
    "prefill_ms",
    "decode_ms",
    "prefill_tps",
    "decode_tps",
    "context_tokens",
    "context_window",
    "kv_cache_pct",
)

_SCHEMA = """
CREATE TABLE IF NOT EXISTS samples (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts REAL NOT NULL,
    run_id INTEGER,
    item_id INTEGER,
    cpu_pct REAL,
    rss_bytes INTEGER,
    pss_bytes INTEGER,
    threads INTEGER,
    fds INTEGER,
    sys_mem_used INTEGER,
    sys_mem_total INTEGER,
    sys_mem_pct REAL,
    load1 REAL,
    gpu_util REAL,
    gpu_mem_used INTEGER,
    gpu_mem_total INTEGER,
    gpu_power_w REAL,
    gpu_temp_c REAL,
    cpu_temp_c REAL,
    nvme_temp_c REAL,
    disk_read_bps REAL,
    disk_write_bps REAL,
    ai_rss_bytes INTEGER,
    ai_cpu_pct REAL,
    app_cpu_pct REAL,
    ai_processes INTEGER,
    model TEXT,
    kv_cache_pct REAL,
    llama_prompt_tokens INTEGER,
    llama_predicted_tokens INTEGER,
    llama_prompt_tps REAL,
    llama_decode_tps REAL,
    llama_requests_processing INTEGER,
    llama_requests_deferred INTEGER,
    context_tokens INTEGER,
    context_window INTEGER
);
CREATE INDEX IF NOT EXISTS idx_samples_ts ON samples(ts);
CREATE INDEX IF NOT EXISTS idx_samples_run ON samples(run_id);

CREATE TABLE IF NOT EXISTS run_stats (
    run_id INTEGER PRIMARY KEY,
    engine TEXT,
    started_at TEXT,
    started_ts REAL,
    finished_at TEXT,
    wall_s REAL,
    items INTEGER,
    success INTEGER,
    failed INTEGER,
    cancelled INTEGER,
    skipped INTEGER,
    peak_rss_bytes INTEGER,
    peak_ai_rss_bytes INTEGER,
    peak_gpu_mem INTEGER,
    peak_gpu_temp_c REAL,
    peak_cpu_temp_c REAL,
    gpu_power_avg_w REAL,
    energy_wh REAL,
    disk_read_bytes INTEGER,
    disk_write_bytes INTEGER,
    prompt_tokens INTEGER,
    completion_tokens INTEGER,
    requests INTEGER,
    tokens_per_second REAL,
    models TEXT,
    peak_context_tokens INTEGER,
    context_window INTEGER,
    peak_kv_cache_pct REAL
);

CREATE TABLE IF NOT EXISTS run_models (
    run_id INTEGER NOT NULL,
    model TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT '',
    PRIMARY KEY (run_id, model, role)
);
CREATE INDEX IF NOT EXISTS idx_run_models_model ON run_models(model);

CREATE TABLE IF NOT EXISTS timings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ts REAL NOT NULL,
    run_id INTEGER,
    item_id INTEGER,
    step INTEGER,
    model TEXT,
    role TEXT,
    wall_ms REAL,
    ttft_ms REAL,
    prompt_tokens INTEGER,
    completion_tokens INTEGER,
    prefill_ms REAL,
    decode_ms REAL,
    prefill_tps REAL,
    decode_tps REAL,
    context_tokens INTEGER,
    context_window INTEGER,
    kv_cache_pct REAL
);
CREATE INDEX IF NOT EXISTS idx_timings_run ON timings(run_id);
CREATE INDEX IF NOT EXISTS idx_timings_model ON timings(model);
"""


class PerfStore:
    """Create, query, prune, and reset the performance history."""

    def __init__(self, path: str | Path) -> None:
        self.path = Path(path)
        # Persistent writer owned by the sampler thread. Web/request threads
        # keep using short-lived connections so a long read never blocks the
        # sampler's writes (and vice versa). Guarded by _writer_lock and
        # opened with check_same_thread=False so start() (web thread) may
        # open it while _loop (sampler thread) uses it.
        self._writer: sqlite3.Connection | None = None
        self._writer_lock = threading.RLock()

    # -- plumbing ----------------------------------------------------------
    def _connect(self) -> sqlite3.Connection:
        connection = sqlite3.connect(self.path, timeout=5.0)
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA busy_timeout=3000")
        return connection

    def open_persistent(self) -> None:
        """Hold one write connection for the sampler's lifetime.

        Idempotent. Keeps the WAL sidecars stable and lets hot-path writes
        reuse the same connection instead of opening/closing per sample.
        """
        with self._writer_lock:
            if self._writer is not None:
                return
            self.path.parent.mkdir(parents=True, exist_ok=True)
            connection = sqlite3.connect(
                self.path, timeout=5.0, check_same_thread=False
            )
            connection.row_factory = sqlite3.Row
            connection.execute("PRAGMA busy_timeout=3000")
            connection.execute("PRAGMA journal_mode=WAL")
            connection.execute("PRAGMA synchronous=NORMAL")
            self._writer = connection

    def close_persistent(self) -> None:
        """Checkpoint and close the sampler's write connection, if any."""
        with self._writer_lock:
            connection, self._writer = self._writer, None
        if connection is not None:
            try:
                connection.execute("PRAGMA wal_checkpoint(PASSIVE)")
                connection.commit()
            except sqlite3.DatabaseError:
                pass
            finally:
                connection.close()

    def _has_writer(self) -> bool:
        with self._writer_lock:
            return self._writer is not None

    def _write(self, sql: str, params: Any = ()) -> int:
        """Run one write on the persistent writer when open, else per-call."""
        with self._writer_lock:
            writer = self._writer
            if writer is not None:
                cursor = writer.execute(sql, params)
                writer.commit()
                return cursor.rowcount
        with self._connect() as connection:
            cursor = connection.execute(sql, params)
            connection.commit()
            return cursor.rowcount

    def _write_many(self, sql: str, seq_of_params: list[Any]) -> None:
        """Run an executemany batch on the writer when open, else per-call."""
        if not seq_of_params:
            return
        with self._writer_lock:
            writer = self._writer
            if writer is not None:
                writer.executemany(sql, seq_of_params)
                writer.commit()
                return
        with self._connect() as connection:
            connection.executemany(sql, seq_of_params)
            connection.commit()

    def _sampler_read_one(self, sql: str, params: Any = ()) -> Any:
        """Single-row read on the sampler thread: prefer the writer conn.

        Reusing the already-open connection avoids an open/close cycle per
        sample for the run-boundary helpers (has_run/timing_totals/
        run_aggregates). Falls back to a short-lived connection when the
        writer is closed (web threads, tests without start()).
        """
        with self._writer_lock:
            writer = self._writer
            if writer is not None:
                return writer.execute(sql, params).fetchone()
        with self._connect() as connection:
            return connection.execute(sql, params).fetchone()

    def _sampler_read_all(self, sql: str, params: Any = ()) -> list[Any]:
        with self._writer_lock:
            writer = self._writer
            if writer is not None:
                return writer.execute(sql, params).fetchall()
        with self._connect() as connection:
            return connection.execute(sql, params).fetchall()

    def initialize(self) -> None:
        self.path.parent.mkdir(parents=True, exist_ok=True)
        with self._connect() as connection:
            connection.execute("PRAGMA auto_vacuum=INCREMENTAL")
            connection.execute("PRAGMA journal_mode=WAL")
            connection.execute("PRAGMA synchronous=NORMAL")
            connection.executescript(_SCHEMA)
            # Databases created before context tracking lack these columns;
            # adding them is idempotent and keeps old history readable.
            self._ensure_columns(
                connection,
                "samples",
                {
                    "kv_cache_pct": "REAL",
                    "llama_prompt_tokens": "INTEGER",
                    "llama_predicted_tokens": "INTEGER",
                    "llama_prompt_tps": "REAL",
                    "llama_decode_tps": "REAL",
                    "llama_requests_processing": "INTEGER",
                    "llama_requests_deferred": "INTEGER",
                    "context_tokens": "INTEGER",
                    "context_window": "INTEGER",
                },
            )
            self._ensure_columns(
                connection,
                "timings",
                {
                    "context_tokens": "INTEGER",
                    "context_window": "INTEGER",
                    "kv_cache_pct": "REAL",
                },
            )
            self._ensure_columns(
                connection,
                "run_stats",
                {
                    "requests": "INTEGER",
                    "peak_context_tokens": "INTEGER",
                    "context_window": "INTEGER",
                    "peak_kv_cache_pct": "REAL",
                },
            )

    @staticmethod
    def _ensure_columns(
        connection: sqlite3.Connection, table: str, columns: dict[str, str]
    ) -> None:
        existing = {row["name"] for row in connection.execute(f"PRAGMA table_info({table})")}
        for name, definition in columns.items():
            if name not in existing:
                connection.execute(f"ALTER TABLE {table} ADD COLUMN {name} {definition}")

    def size_bytes(self) -> int:
        total = 0
        for suffix in ("", "-wal", "-shm"):
            try:
                total += Path(str(self.path) + suffix).stat().st_size
            except OSError:
                continue
        return total

    # -- writes ------------------------------------------------------------
    def insert_sample(self, sample: dict[str, Any]) -> None:
        row = {field: sample.get(field) for field in SAMPLE_FIELDS}
        placeholders = ", ".join("?" for _ in SAMPLE_FIELDS)
        columns = ", ".join(SAMPLE_FIELDS)
        self._write(
            f"INSERT INTO samples ({columns}) VALUES ({placeholders})",
            [row[field] for field in SAMPLE_FIELDS],
        )

    def insert_timing(self, timing: dict[str, Any]) -> None:
        self.insert_timings_batch([timing])

    def insert_timings_batch(self, timings: list[dict[str, Any]]) -> None:
        """Insert many timing rows in a single transaction.

        The sampler flushes provider timings once per sample; batching turns
        N open/commit cycles into one and keeps the WAL append small.
        """
        if not timings:
            return
        placeholders = ", ".join("?" for _ in TIMING_FIELDS)
        columns = ", ".join(TIMING_FIELDS)
        self._write_many(
            f"INSERT INTO timings ({columns}) VALUES ({placeholders})",
            [[entry.get(field) for field in TIMING_FIELDS] for entry in timings],
        )

    def upsert_run(self, stats: dict[str, Any], models: list[tuple[str, str]] | None = None) -> None:
        row = {field: stats.get(field) for field in RUN_FIELDS}
        columns = ", ".join(RUN_FIELDS)
        placeholders = ", ".join("?" for _ in RUN_FIELDS)
        updates = ", ".join(
            f"{field}=excluded.{field}" for field in RUN_FIELDS if field != "run_id"
        )
        sql = (
            f"INSERT INTO run_stats ({columns}) VALUES ({placeholders}) "
            f"ON CONFLICT(run_id) DO UPDATE SET {updates}"
        )
        params: list[Any] = [row[field] for field in RUN_FIELDS]
        model_rows = [
            (int(stats["run_id"]), str(model), str(role or ""))
            for model, role in (models or [])
            if model
        ]
        with self._writer_lock:
            writer = self._writer
            if writer is not None:
                writer.execute(sql, params)
                if model_rows:
                    writer.executemany(
                        "INSERT OR IGNORE INTO run_models (run_id, model, role) VALUES (?, ?, ?)",
                        model_rows,
                    )
                writer.commit()
                return
        with self._connect() as connection:
            connection.execute(sql, params)
            if model_rows:
                connection.executemany(
                    "INSERT OR IGNORE INTO run_models (run_id, model, role) VALUES (?, ?, ?)",
                    model_rows,
                )

    # -- reads -------------------------------------------------------------
    def latest_sample(self) -> dict[str, Any] | None:
        with self._connect() as connection:
            row = connection.execute(
                "SELECT * FROM samples ORDER BY id DESC LIMIT 1"
            ).fetchone()
        return dict(row) if row is not None else None

    def db_stats(self) -> dict[str, Any]:
        result: dict[str, Any] = {
            "path": str(self.path),
            "bytes": self.size_bytes(),
            "samples": 0,
            "runs": 0,
            "first_ts": None,
            "last_ts": None,
        }
        try:
            with self._connect() as connection:
                result["samples"] = int(
                    connection.execute("SELECT COUNT(*) FROM samples").fetchone()[0]
                )
                result["runs"] = int(
                    connection.execute("SELECT COUNT(*) FROM run_stats").fetchone()[0]
                )
                span = connection.execute(
                    "SELECT MIN(ts), MAX(ts) FROM samples"
                ).fetchone()
                if span is not None:
                    result["first_ts"], result["last_ts"] = span[0], span[1]
        except sqlite3.DatabaseError:
            pass
        return result

    def series(self, seconds: float = 900.0, points: int = 60) -> dict[str, list]:
        cutoff = time.time() - max(60.0, float(seconds))
        bucket = max(1.0, float(seconds) / max(1, int(points)))
        with self._connect() as connection:
            rows = connection.execute(
                """
                SELECT CAST((ts - ?) / ? AS INTEGER) AS bucket,
                       AVG(cpu_pct), MAX(rss_bytes), AVG(gpu_util), AVG(gpu_power_w),
                       AVG(cpu_temp_c), AVG(gpu_temp_c), AVG(disk_read_bps),
                       AVG(disk_write_bps), AVG(ai_cpu_pct), AVG(kv_cache_pct),
                       AVG(gpu_mem_used), AVG(gpu_mem_total),
                       AVG(llama_prompt_tps), AVG(llama_decode_tps),
                       AVG(llama_requests_processing), AVG(context_tokens),
                       AVG(context_window)
                FROM samples
                WHERE ts >= ?
                GROUP BY bucket
                ORDER BY bucket
                """,
                (cutoff, bucket, cutoff),
            ).fetchall()
        series: dict[str, list] = {
            "t": [],
            "cpu": [],
            "rss": [],
            "gpu": [],
            "power": [],
            "cpu_temp": [],
            "gpu_temp": [],
            "disk_read": [],
            "disk_write": [],
            "ai_cpu": [],
            "kv_cache": [],
            "gpu_mem_used": [],
            "gpu_mem_total": [],
            "prompt_tps": [],
            "decode_tps": [],
            "requests": [],
            "context_tokens": [],
            "context_window": [],
        }
        for row in rows:
            series["t"].append(round(cutoff + (row[0] or 0) * bucket, 1))
            series["cpu"].append(_round(row[1]))
            series["rss"].append(_round(row[2]))
            series["gpu"].append(_round(row[3]))
            series["power"].append(_round(row[4]))
            series["cpu_temp"].append(_round(row[5]))
            series["gpu_temp"].append(_round(row[6]))
            series["disk_read"].append(_round(row[7]))
            series["disk_write"].append(_round(row[8]))
            series["ai_cpu"].append(_round(row[9]))
            series["kv_cache"].append(_round(row[10]))
            series["gpu_mem_used"].append(_round(row[11]))
            series["gpu_mem_total"].append(_round(row[12]))
            series["prompt_tps"].append(_round(row[13]))
            series["decode_tps"].append(_round(row[14]))
            series["requests"].append(_round(row[15]))
            series["context_tokens"].append(_round(row[16]))
            series["context_window"].append(_round(row[17]))
        return series

    def averages(self, seconds: float = 900.0) -> dict[str, Any]:
        cutoff = time.time() - max(60.0, float(seconds))
        with self._connect() as connection:
            row = connection.execute(
                """
                SELECT AVG(cpu_pct), AVG(rss_bytes), MAX(rss_bytes),
                       AVG(gpu_util), AVG(gpu_mem_used), MAX(gpu_mem_used),
                       AVG(gpu_power_w), MAX(gpu_power_w),
                       AVG(cpu_temp_c), MAX(cpu_temp_c),
                       AVG(gpu_temp_c), MAX(gpu_temp_c),
                       AVG(ai_cpu_pct), MAX(ai_rss_bytes),
                       AVG(disk_read_bps), AVG(disk_write_bps),
                       AVG(kv_cache_pct), MAX(kv_cache_pct),
                       COUNT(*),
                       AVG(llama_prompt_tps), AVG(llama_decode_tps),
                       AVG(llama_requests_processing), AVG(context_tokens),
                       AVG(context_window)
                FROM samples WHERE ts >= ?
                """,
                (cutoff,),
            ).fetchone()
        if row is None:
            return {}
        keys = (
            "cpu_pct",
            "rss_bytes",
            "peak_rss_bytes",
            "gpu_util",
            "gpu_mem_used",
            "peak_gpu_mem",
            "gpu_power_w",
            "peak_gpu_power_w",
            "cpu_temp_c",
            "peak_cpu_temp_c",
            "gpu_temp_c",
            "peak_gpu_temp_c",
            "ai_cpu_pct",
            "peak_ai_rss_bytes",
            "disk_read_bps",
            "disk_write_bps",
            "kv_cache_pct",
            "peak_kv_cache_pct",
            "sample_count",
            "llama_prompt_tps",
            "llama_decode_tps",
            "llama_requests_processing",
            "context_tokens",
            "context_window",
        )
        return {key: _round(value) for key, value in zip(keys, row, strict=True)}

    def run_history(
        self,
        limit: int = 50,
        since_ts: float | None = None,
        offset: int = 0,
    ) -> list[dict[str, Any]]:
        query = "SELECT * FROM run_stats"
        params: list[Any] = []
        if since_ts:
            query += " WHERE COALESCE(started_ts, 0) >= ?"
            params.append(float(since_ts))
        query += " ORDER BY run_id DESC LIMIT ? OFFSET ?"
        params.append(max(1, min(int(limit), 500)))
        params.append(max(0, int(offset)))
        with self._connect() as connection:
            rows = [dict(row) for row in connection.execute(query, params).fetchall()]
            if rows:
                ids = [row["run_id"] for row in rows]
                placeholders = ",".join("?" for _ in ids)
                models: dict[int, list[str]] = {}
                for model_row in connection.execute(
                    f"SELECT run_id, model, role FROM run_models WHERE run_id IN ({placeholders}) "
                    "ORDER BY role, model",
                    ids,
                ):
                    models.setdefault(int(model_row["run_id"]), []).append(
                        {"model": model_row["model"], "role": model_row["role"]}
                    )
                for row in rows:
                    row["models"] = models.get(int(row["run_id"]), [])
        return rows

    def run_history_count(self, since_ts: float | None = None) -> int:
        query = "SELECT COUNT(*) FROM run_stats"
        params: list[Any] = []
        if since_ts:
            query += " WHERE COALESCE(started_ts, 0) >= ?"
            params.append(float(since_ts))
        with self._connect() as connection:
            row = connection.execute(query, params).fetchone()
        return int(row[0] or 0) if row is not None else 0

    def model_stats(self, seconds: float = 0.0) -> list[dict[str, Any]]:
        since = time.time() - float(seconds) if seconds else 0.0
        with self._connect() as connection:
            rows = [
                dict(row)
                for row in connection.execute(
                    """
                    SELECT rm.model,
                           COUNT(DISTINCT rm.run_id) AS runs,
                           SUM(rs.success) AS success,
                           SUM(rs.failed) AS failed,
                           AVG(rs.wall_s) AS avg_wall_s,
                           MAX(rs.wall_s) AS max_wall_s,
                           MAX(rs.finished_at) AS last_used
                    FROM run_models rm
                    JOIN run_stats rs ON rs.run_id = rm.run_id
                    WHERE COALESCE(rs.started_ts, 0) >= ?
                    GROUP BY rm.model
                    ORDER BY runs DESC, rm.model
                    """,
                    (since,),
                ).fetchall()
            ]
            timing = {
                row["model"]: dict(row)
                for row in connection.execute(
                    """
                    SELECT model, AVG(decode_tps) AS avg_tps,
                           SUM(prompt_tokens) AS prompt_tokens,
                           SUM(completion_tokens) AS completion_tokens,
                           COUNT(*) AS requests,
                           AVG(ttft_ms) AS avg_ttft_ms,
                           MAX(context_tokens) AS peak_context_tokens,
                           MAX(context_window) AS context_window,
                           MAX(kv_cache_pct) AS peak_kv_cache_pct
                    FROM timings
                    WHERE ts >= ?
                    GROUP BY model
                    """,
                    (since,),
                )
            }
        for row in rows:
            extra = timing.get(row["model"]) or {}
            row["avg_tokens_per_second"] = _round(extra.get("avg_tps"))
            row["avg_ttft_ms"] = _round(extra.get("avg_ttft_ms"))
            row["prompt_tokens"] = int(extra.get("prompt_tokens") or 0)
            row["completion_tokens"] = int(extra.get("completion_tokens") or 0)
            row["requests"] = int(extra.get("requests") or 0)
            row["peak_context_tokens"] = extra.get("peak_context_tokens") or None
            row["context_window"] = extra.get("context_window") or None
            row["peak_kv_cache_pct"] = _round(extra.get("peak_kv_cache_pct"))
        return rows

    def totals(self, seconds: float = 0.0) -> dict[str, Any]:
        since = time.time() - float(seconds) if seconds else 0.0
        with self._connect() as connection:
            row = connection.execute(
                """
                SELECT COUNT(*), COALESCE(SUM(success), 0), COALESCE(SUM(failed), 0),
                       COALESCE(SUM(wall_s), 0), COALESCE(SUM(prompt_tokens), 0),
                       COALESCE(SUM(completion_tokens), 0), COALESCE(SUM(energy_wh), 0),
                       COALESCE(SUM(requests), 0)
                FROM run_stats WHERE COALESCE(started_ts, 0) >= ?
                """,
                (since,),
            ).fetchone()
        if row is None:
            return {}
        keys = (
            "runs",
            "success",
            "failed",
            "wall_s",
            "prompt_tokens",
            "completion_tokens",
            "energy_wh",
            "requests",
        )
        return {key: _round(value) for key, value in zip(keys, row, strict=True)}

    def timing_totals(self, run_id: int) -> dict[str, Any]:
        """Token and throughput totals reported by providers during one run."""
        if self._has_writer():
            with self._writer_lock:
                writer = self._writer
                if writer is not None:
                    row = writer.execute(
                        """
                        SELECT COALESCE(SUM(prompt_tokens), 0),
                               COALESCE(SUM(completion_tokens), 0),
                               AVG(CASE WHEN role = 'code' THEN decode_tps END),
                               AVG(decode_tps),
                               AVG(ttft_ms),
                               MAX(context_tokens),
                               MAX(context_window),
                               MAX(kv_cache_pct),
                               COUNT(*)
                        FROM timings WHERE run_id = ?
                        """,
                        (int(run_id),),
                    ).fetchone()
                    models = [
                        dict(model_row)
                        for model_row in writer.execute(
                            "SELECT model, role, SUM(completion_tokens) AS completion_tokens, "
                            "AVG(decode_tps) AS decode_tps FROM timings WHERE run_id = ? "
                            "GROUP BY model, role",
                            (int(run_id),),
                        ).fetchall()
                    ]
                    return _timing_totals_payload(row, models)
        with self._connect() as connection:
            row = connection.execute(
                """
                SELECT COALESCE(SUM(prompt_tokens), 0),
                       COALESCE(SUM(completion_tokens), 0),
                       AVG(CASE WHEN role = 'code' THEN decode_tps END),
                       AVG(decode_tps),
                       AVG(ttft_ms),
                       MAX(context_tokens),
                       MAX(context_window),
                       MAX(kv_cache_pct),
                       COUNT(*)
                FROM timings WHERE run_id = ?
                """,
                (int(run_id),),
            ).fetchone()
            models = [
                dict(model_row)
                for model_row in connection.execute(
                    "SELECT model, role, SUM(completion_tokens) AS completion_tokens, "
                    "AVG(decode_tps) AS decode_tps FROM timings WHERE run_id = ? "
                    "GROUP BY model, role",
                    (int(run_id),),
                ).fetchall()
            ]
        return _timing_totals_payload(row, models)

    def run_aggregates(self, run_id: int) -> dict[str, Any]:
        """Peaks and I/O rates recorded while a run was active."""
        row = self._sampler_read_one(
            """
            SELECT MAX(rss_bytes), MAX(ai_rss_bytes), MAX(gpu_mem_used),
                   MAX(gpu_temp_c), MAX(cpu_temp_c),
                   AVG(disk_read_bps), AVG(disk_write_bps),
                   MAX(kv_cache_pct), COUNT(*)
            FROM samples WHERE run_id = ?
            """,
            (int(run_id),),
        )
        keys = (
            "peak_rss_bytes",
            "peak_ai_rss_bytes",
            "peak_gpu_mem",
            "peak_gpu_temp_c",
            "peak_cpu_temp_c",
            "disk_read_bps",
            "disk_write_bps",
            "peak_kv_cache_pct",
            "sample_count",
        )
        if row is None:
            return {key: None for key in keys} | {"sample_count": 0}
        return {key: _round(value) for key, value in zip(keys, row, strict=True)}

    def recent_timings(self, limit: int = 500) -> list[dict[str, Any]]:
        """Return the most recent per-step timing rows, newest first."""
        bounded = max(1, min(int(limit), 5000))
        with self._connect() as connection:
            return [
                dict(row)
                for row in connection.execute(
                    "SELECT * FROM timings ORDER BY ts DESC, id DESC LIMIT ?",
                    (bounded,),
                ).fetchall()
            ]

    def recent_samples(self, limit: int = 500) -> list[dict[str, Any]]:
        """Return the most recent samples in chronological order."""
        bounded = max(1, min(int(limit), 20000))
        with self._connect() as connection:
            samples = [
                dict(row)
                for row in connection.execute(
                    "SELECT * FROM samples ORDER BY ts DESC, id DESC LIMIT ?",
                    (bounded,),
                ).fetchall()
            ]
        samples.reverse()
        return samples

    def export(self, sample_limit: int = 5000) -> dict[str, Any]:
        limit = max(1, min(int(sample_limit), 20000))
        return {
            "exported_at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "totals": self.totals(0),
            "runs": self.run_history(500),
            "models": self.model_stats(0),
            "samples": self.recent_samples(limit),
            "timings": self.recent_timings(limit),
        }

    def counts(self) -> dict[str, int]:
        with self._connect() as connection:
            return {
                "samples": int(connection.execute("SELECT COUNT(*) FROM samples").fetchone()[0]),
                "timings": int(connection.execute("SELECT COUNT(*) FROM timings").fetchone()[0]),
                "runs": int(connection.execute("SELECT COUNT(*) FROM run_stats").fetchone()[0]),
            }

    def has_run(self, run_id: int) -> bool:
        row = self._sampler_read_one(
            "SELECT 1 FROM run_stats WHERE run_id = ? LIMIT 1", (int(run_id),)
        )
        return row is not None

    # -- maintenance -------------------------------------------------------
    def prune(self, days: float = 14.0, max_bytes: int = 0) -> int:
        """Drop old samples and shrink when the configured cap is exceeded.

        Runs on the sampler thread (at most once a minute), so it uses the
        persistent writer when open: one connection instead of one per
        pruning phase.
        """
        removed = 0
        with self._writer_lock:
            writer = self._writer
            if writer is not None:
                if days and days > 0:
                    cutoff = time.time() - float(days) * 86400
                    removed += writer.execute(
                        "DELETE FROM samples WHERE ts < ?", (cutoff,)
                    ).rowcount
                    writer.execute("DELETE FROM timings WHERE ts < ?", (cutoff,))
                    writer.commit()
                if max_bytes and max_bytes > 0:
                    for _ in range(64):
                        if _logical_bytes(writer) <= max_bytes:
                            break
                        cursor = writer.execute(
                            "DELETE FROM samples WHERE id IN "
                            "(SELECT id FROM samples ORDER BY id LIMIT 500)"
                        )
                        writer.commit()
                        writer.execute("PRAGMA incremental_vacuum(256)")
                        if not cursor.rowcount:
                            break
                        removed += cursor.rowcount
                return removed
        if days and days > 0:
            cutoff = time.time() - float(days) * 86400
            with self._connect() as connection:
                removed += connection.execute(
                    "DELETE FROM samples WHERE ts < ?", (cutoff,)
                ).rowcount
                connection.execute("DELETE FROM timings WHERE ts < ?", (cutoff,))
        if max_bytes and max_bytes > 0:
            with self._connect() as connection:
                for _ in range(64):
                    if _logical_bytes(connection) <= max_bytes:
                        break
                    cursor = connection.execute(
                        "DELETE FROM samples WHERE id IN "
                        "(SELECT id FROM samples ORDER BY id LIMIT 500)"
                    )
                    connection.commit()
                    connection.execute("PRAGMA incremental_vacuum(256)")
                    if not cursor.rowcount:
                        break
                    removed += cursor.rowcount
        return removed

    def reset(self) -> None:
        with self._writer_lock:
            writer = self._writer
            if writer is not None:
                writer.execute("DELETE FROM samples")
                writer.execute("DELETE FROM timings")
                writer.execute("DELETE FROM run_models")
                writer.execute("DELETE FROM run_stats")
                writer.commit()
                writer.execute("VACUUM")
                return
        with self._connect() as connection:
            connection.execute("DELETE FROM samples")
            connection.execute("DELETE FROM timings")
            connection.execute("DELETE FROM run_models")
            connection.execute("DELETE FROM run_stats")
            connection.commit()
            connection.execute("VACUUM")


def _timing_totals_payload(row: Any, models: list[dict[str, Any]]) -> dict[str, Any]:
    if row is None:
        return {"models": []}
    avg_code, avg_all = row[2], row[3]
    return {
        "prompt_tokens": int(row[0] or 0),
        "completion_tokens": int(row[1] or 0),
        "avg_decode_tps": _round(avg_code) if avg_code is not None else _round(avg_all),
        "avg_ttft_ms": _round(row[4]),
        "peak_context_tokens": int(row[5]) if row[5] is not None else None,
        "context_window": int(row[6]) if row[6] is not None else None,
        "peak_kv_cache_pct": _round(row[7]),
        "requests": int(row[8] or 0),
        "models": [entry for entry in models if entry.get("model")],
    }


def _round(value: Any, digits: int = 1) -> Any:
    try:
        return round(float(value), digits)
    except (TypeError, ValueError):
        return None


def _logical_bytes(connection: sqlite3.Connection) -> int:
    try:
        page_count = int(connection.execute("PRAGMA page_count").fetchone()[0])
        page_size = int(connection.execute("PRAGMA page_size").fetchone()[0])
    except (sqlite3.DatabaseError, TypeError, ValueError):
        return 0
    return page_count * page_size


def dumps_models(models: list[dict[str, str]]) -> str:
    return json.dumps([item["model"] for item in models if item.get("model")])
