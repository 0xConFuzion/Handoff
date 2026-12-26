"""Unit tests for performance probes, storage, collector, and API routes."""
from __future__ import annotations

import sys
import time
from datetime import datetime, timezone
from pathlib import Path

import pytest

from handoff_runner.performance import probes, storage

# -- parsers -----------------------------------------------------------------
def test_proc_stat_and_cpu_percent():
    first = probes.parse_proc_stat("cpu  100 0 100 800 0 0 0 0 0 0\ncpu0 1 2 3\n")
    second = probes.parse_proc_stat("cpu  200 0 200 1600 0 0 0 0 0 0\n")
    assert first == (1000.0, 800.0)
    assert probes.cpu_percent(first, second) == 20.0
    assert probes.cpu_percent(None, second) is None
    assert probes.cpu_percent(first, first) is None


def test_meminfo_units_and_memory():
    text = (
        "MemTotal:       1000 kB\n"
        "MemFree:         100 kB\n"
        "MemAvailable:    400 kB\n"
        "Buffers:          50 kB\n"
        "Cached:          150 kB\n"
        "HugePages_Total:   0\n"
    )
    values = probes.parse_meminfo(text)
    assert values["MemTotal"] == 1000 * 1024
    assert values["HugePages_Total"] == 0


def test_process_stat_handles_spaces_and_parens_in_comm():
    # /proc/<pid>/stat positions 3.. are state, ppid, …; build a full line so
    # utime (14), stime (15), threads (20), vsize (23) and rss (24) line up.
    fields = ["0"] * 22
    fields[0] = "S"          # state
    fields[1] = "41"         # ppid
    fields[11] = "5"         # utime
    fields[12] = "3"         # stime
    fields[17] = "1"         # num_threads
    fields[20] = "1234"      # vsize
    fields[21] = "42"        # rss pages
    text = "900 (" + "my agent (x)" + ") " + " ".join(fields)
    parsed = probes.parse_process_stat(text)
    assert parsed is not None
    assert parsed["name"] == "my agent (x)"
    assert parsed["ppid"] == 41
    assert (parsed["utime"], parsed["stime"]) == (5, 3)
    assert parsed["threads"] == 1
    assert parsed["vsize"] == 1234
    assert parsed["rss_pages"] == 42


def test_diskstats_skips_partitions_and_virtual_devices():
    text = (
        "   8       0 sda 10 0 200 0 20 0 400 0 0 0 0\n"
        "   8       1 sda1 10 0 100 0 20 0 200 0 0 0 0\n"
        " 259       0 nvme0n1 4 0 80 0 6 0 160 0 0 0 0\n"
        " 259       1 nvme0n1p1 4 0 40 0 6 0 80 0 0 0 0\n"
        "   7       0 loop0 1 0 8 0 0 0 0 0 0 0 0\n"
        " 253       0 dm-0 1 0 8 0 0 0 0 0 0 0 0\n"
        "   1       3 ram0 1 0 8 0 0 0 0 0 0 0 0\n"
    )
    devices = probes.parse_diskstats(text)
    assert set(devices) == {"sda", "nvme0n1"}
    assert devices["sda"] == (200 * 512, 400 * 512)
    rates = probes.io_rates({"sda": (0, 0)}, {"sda": (1024, 2048)}, 2.0)
    assert rates == {
        "read_bytes": 1024,
        "write_bytes": 2048,
        "read_bps": 512.0,
        "write_bps": 1024.0,
    }


def test_classify_temps_prefers_package_and_gpu_edge():
    sensors = [
        {"name": "coretemp", "label": "Core 0", "temp_c": 55},
        {"name": "coretemp", "label": "Package id 0", "temp_c": 61},
        {"name": "amdgpu", "label": "edge", "temp_c": 50},
        {"name": "amdgpu", "label": "junction", "temp_c": 70},
        {"name": "nvme0", "label": "", "temp_c": 40},
    ]
    temps = probes.classify_temps(sensors)
    assert temps["cpu_c"] == 61.0
    assert temps["gpu_c"] == 50.0
    assert temps["nvme_c"] == 40.0


def test_nvidia_smi_parser():
    line = "0, NVIDIA RTX 4090, 37, 2048, 24564, 120.5, 52\n"
    parsed = probes.parse_nvidia_smi(line)
    assert parsed is not None
    assert parsed["vendor"] == "nvidia"
    assert parsed["util"] == 37.0
    assert parsed["mem_used"] == 2048 * 1024 * 1024
    assert parsed["power_w"] == 120.5
    assert parsed["temp_c"] == 52.0
    assert probes.parse_nvidia_smi("") is None


def test_prometheus_and_llama_metrics_with_fake_opener():
    body = b"""
# HELP llamacpp_tokens_total tokens
llamacpp:prompt_tokens_total 120
llamacpp:tokens_predicted_total 45
llamacpp:requests_processing 0
llamacpp:kv_cache_usage_ratio 0.25
"""

    class FakeResponse:
        status = 200

        def read(self, _limit=None):
            return body

        def __enter__(self):
            return self

        def __exit__(self, *_exc):
            return False

    metrics = probes.llama_metrics(8090, opener=lambda *_a, **_k: FakeResponse())
    assert metrics["prompt_tokens"] == 120.0
    assert metrics["predicted_tokens"] == 45.0
    assert metrics["kv_cache"] == 0.25
    assert probes.kv_cache_pct_from_metrics(metrics) == 25.0
    assert probes.llama_metrics("nope") is None


def test_slots_activity_supports_old_and_new_slot_shapes():
    import json as _json

    body = _json.dumps(
        [
            {
                "id": 0,
                "n_ctx": 4096,
                "is_processing": True,
                "n_prompt_tokens": 900,
                "next_token": [{"n_decoded": 100}],
            },
            {
                "id": 1,
                "n_ctx": 4096,
                "is_processing": False,
                "n_prompt_tokens_processed": 20,
                "n_decoded": 20,
            },
        ]
    ).encode()

    class FakeResponse:
        def read(self, _limit=None):
            return body

        def __enter__(self):
            return self

        def __exit__(self, *_exc):
            return False

    seen = []
    slots = probes.llama_slots(
        8090, opener=lambda url, **_k: seen.append(url) or FakeResponse()
    )
    assert seen == ["http://127.0.0.1:8090/slots"]
    activity = probes.slot_activity(slots)
    assert activity == {
        "slots": 2,
        "processing": 1,
        "context_tokens": 1040,
        "context_window": 8192,
        "kv_cache_pct": 12.7,
    }

    old = probes.slot_activity([{"n_ctx": 1000, "n_past": 250}])
    assert old["kv_cache_pct"] == 25.0
    assert old["context_tokens"] == 250

    metrics = {"kv_cache_tokens": 25, "kv_cache_cells": 100}
    assert probes.kv_cache_pct_from_metrics(metrics) == 25.0
    assert probes.kv_cache_pct_from_metrics({"kv_cache_tokens": 1, "kv_cache_cells": 0}) is None
    assert probes.slot_activity([]) is None


# -- storage -----------------------------------------------------------------
@pytest.fixture()
def store(tmp_path):
    perf = storage.PerfStore(tmp_path / "perf.db")
    perf.initialize()
    return perf


def _sample(**overrides):
    row = {"ts": time.time(), "cpu_pct": 12.5, "rss_bytes": 1000}
    row.update(overrides)
    return row


def test_storage_samples_series_averages_and_prune(store):
    store.insert_sample(_sample(ts=time.time() - 90 * 86400, cpu_pct=1.0))
    store.insert_sample(
        _sample(
            ts=time.time(),
            cpu_pct=50.0,
            kv_cache_pct=33.0,
            llama_prompt_tps=12.0,
            llama_decode_tps=8.0,
            llama_requests_processing=1,
            context_tokens=1024,
            context_window=4096,
        )
    )
    assert store.counts()["samples"] == 2

    removed = store.prune(days=14)
    assert removed == 1
    assert store.counts()["samples"] == 1

    averages = store.averages(900)
    assert averages["cpu_pct"] == 50.0
    assert averages["kv_cache_pct"] == 33.0
    assert averages["llama_prompt_tps"] == 12.0
    assert averages["llama_decode_tps"] == 8.0
    assert averages["llama_requests_processing"] == 1.0
    assert averages["context_tokens"] == 1024.0
    assert averages["sample_count"] == 1

    series = store.series(900, 10)
    assert len(series["t"]) >= 1
    assert series["cpu"][-1] == 50.0
    assert series["kv_cache"][-1] == 33.0
    assert series["prompt_tps"][-1] == 12.0
    assert series["decode_tps"][-1] == 8.0
    assert series["requests"][-1] == 1.0
    assert series["context_tokens"][-1] == 1024.0


def test_storage_run_history_models_and_totals(store):
    now = time.time()
    stats = {
        "run_id": 7,
        "engine": "local",
        "started_at": "2026-01-01T00:00:00+00:00",
        "started_ts": now - 30,
        "finished_at": "2026-01-01T00:01:00+00:00",
        "wall_s": 60,
        "items": 1,
        "success": 1,
        "failed": 0,
        "cancelled": 0,
        "skipped": 0,
        "completion_tokens": 100,
        "requests": 2,
        "tokens_per_second": 10.0,
        "models": '["qwen"]',
        "peak_context_tokens": 1200,
        "context_window": 4096,
        "peak_kv_cache_pct": 25.0,
    }
    store.upsert_run(stats, [("qwen", "code")])
    store.insert_timing(
        {
            "ts": now,
            "run_id": 7,
            "item_id": 1,
            "step": 1,
            "model": "qwen",
            "role": "code",
            "wall_ms": 1000,
            "ttft_ms": 200,
            "prompt_tokens": 30,
            "completion_tokens": 100,
            "decode_tps": 10.0,
            "context_tokens": 1200,
            "context_window": 4096,
            "kv_cache_pct": 25.0,
        }
    )

    longest = store.run_history(10)
    assert longest[0]["run_id"] == 7
    assert longest[0]["models"] == [{"model": "qwen", "role": "code"}]

    models = store.model_stats(3600)
    assert models[0]["model"] == "qwen"
    assert models[0]["runs"] == 1
    assert models[0]["requests"] == 1
    assert models[0]["prompt_tokens"] == 30
    assert models[0]["completion_tokens"] == 100
    assert models[0]["avg_tokens_per_second"] == 10.0
    assert models[0]["peak_context_tokens"] == 1200
    assert models[0]["peak_kv_cache_pct"] == 25.0

    totals = store.totals(3600)
    assert totals["runs"] == 1
    assert totals["completion_tokens"] == 100
    assert totals["requests"] == 2
    timing_totals = store.timing_totals(7)
    assert timing_totals["completion_tokens"] == 100
    assert timing_totals["requests"] == 1
    assert timing_totals["peak_context_tokens"] == 1200
    assert timing_totals["context_window"] == 4096
    assert timing_totals["peak_kv_cache_pct"] == 25.0
    assert store.run_aggregates(7)["sample_count"] == 0

    history = store.run_history(10)[0]
    assert history["requests"] == 2
    assert history["peak_context_tokens"] == 1200
    assert history["context_window"] == 4096
    assert history["peak_kv_cache_pct"] == 25.0

    exported = store.export()
    assert exported["runs"][0]["run_id"] == 7
    assert exported["models"][0]["peak_context_tokens"] == 1200

    store.reset()
    assert store.counts() == {"samples": 0, "timings": 0, "runs": 0}


def test_storage_run_history_paginates(store):
    now = time.time()
    for run_id in range(1, 8):
        store.upsert_run(
            {
                "run_id": run_id,
                "engine": "preview",
                "started_at": "2026-01-01T00:00:00+00:00",
                "started_ts": now - 5,
                "finished_at": "2026-01-01T00:01:00+00:00",
                "wall_s": 1.0,
                "items": 1,
                "success": 1,
                "failed": 0,
                "cancelled": 0,
                "skipped": 0,
            }
        )
    since = now - 60
    assert store.run_history_count(since_ts=since) == 7
    assert [row["run_id"] for row in store.run_history(3, since_ts=since, offset=0)] == [7, 6, 5]
    assert [row["run_id"] for row in store.run_history(3, since_ts=since, offset=3)] == [4, 3, 2]
    assert [row["run_id"] for row in store.run_history(3, since_ts=since, offset=6)] == [1]
    assert store.run_history(3, since_ts=since, offset=99) == []


def test_existing_database_gains_context_columns(tmp_path):
    """An old perf.db keeps its history after the context migration."""
    import sqlite3

    path = tmp_path / "perf.db"
    connection = sqlite3.connect(path)
    connection.executescript(
        """
        CREATE TABLE samples (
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
            model TEXT
        );
        CREATE INDEX idx_samples_ts ON samples(ts);
        CREATE INDEX idx_samples_run ON samples(run_id);
        CREATE TABLE run_stats (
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
            tokens_per_second REAL,
            models TEXT
        );
        CREATE TABLE run_models (
            run_id INTEGER NOT NULL,
            model TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT '',
            PRIMARY KEY (run_id, model, role)
        );
        CREATE INDEX idx_run_models_model ON run_models(model);
        CREATE TABLE timings (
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
            decode_tps REAL
        );
        CREATE INDEX idx_timings_run ON timings(run_id);
        CREATE INDEX idx_timings_model ON timings(model);
        """
    )
    connection.execute("INSERT INTO samples (ts, run_id, cpu_pct) VALUES (?, 3, 12.5)", (time.time(),))
    connection.execute(
        "INSERT INTO timings (ts, run_id, model) VALUES (?, 3, 'qwen')", (time.time(),)
    )
    connection.execute("INSERT INTO run_stats (run_id, engine) VALUES (3, 'local')")
    connection.commit()
    connection.close()

    perf = storage.PerfStore(path)
    perf.initialize()  # must not raise, and must add the new columns

    def columns(table):
        with perf._connect() as check:
            return {row["name"] for row in check.execute(f"PRAGMA table_info({table})")}

    assert {"kv_cache_pct"} <= columns("samples")
    assert {"context_tokens", "context_window", "kv_cache_pct"} <= columns("timings")
    assert {"peak_context_tokens", "context_window", "peak_kv_cache_pct"} <= columns("run_stats")

    # Existing rows survive, and the new columns accept writes.
    assert perf.counts()["samples"] == 1
    assert perf.run_history(5)[0]["run_id"] == 3
    perf.insert_sample({"ts": time.time(), "run_id": 3, "kv_cache_pct": 40.0})
    perf.insert_timing(
        {
            "ts": time.time(),
            "run_id": 3,
            "model": "qwen",
            "context_tokens": 900,
            "context_window": 4096,
            "kv_cache_pct": 40.0,
        }
    )
    totals = perf.timing_totals(3)
    assert totals["peak_context_tokens"] == 900
    assert totals["context_window"] == 4096
    assert totals["peak_kv_cache_pct"] == 40.0

    # Re-running the migration is idempotent.
    perf.initialize()


# -- collector ---------------------------------------------------------------def test_collector_records_a_run_and_flushes_timings(tmp_path):
    from handoff_runner.performance.collector import PerfCollector

    run = {
        "id": 5,
        "status": "running",
        "engine": "local",
        "started_at": "2026-01-01T00:00:00+00:00",
        "finished_at": None,
        "items": [
            {"id": 1, "model": "qwen", "status": "running", "parent_id": None},
        ],
    }

    class FakeLlama:
        def status(self):
            return {"state": "stopped", "model": "", "port": 8090}

    class FakeManager:
        def __init__(self):
            self.llama = FakeLlama()
            self.events = []

        def snapshot(self):
            return {"run": run, "items": []}

        def publish(self, event, data):
            self.events.append((event, data))

    class FakeAppStore:
        def get_run(self, run_id, include_logs=True):
            finished = dict(run)
            finished["status"] = "success"
            finished["finished_at"] = "2026-01-01T00:01:00+00:00"
            return finished

    manager = FakeManager()
    collector = PerfCollector(
        db_path=tmp_path / "perf.db",
        app_store=FakeAppStore(),
        manager=manager,
        settings_getter=lambda: {"perf_enabled": "1"},
    )
    collector.perf.initialize()
    collector._collect_once({"perf_enabled": "1"})
    time.sleep(0.02)
    collector._collect_once({"perf_enabled": "1"})

    latest = collector.perf.latest_sample()
    assert latest is not None
    assert latest["run_id"] == 5
    assert latest["cpu_pct"] is not None

    collector._on_timing(
        {"run_id": 5, "item_id": 1, "step": 1, "model": "qwen", "role": "code", "completion_tokens": 12}
    )
    collector._flush_timings()
    assert collector.perf.timing_totals(5)["completion_tokens"] == 12

    run["status"] = "success"
    run["finished_at"] = "2026-01-01T00:01:00+00:00"
    run["items"][0]["status"] = "success"
    collector._collect_once({"perf_enabled": "1"})

    history = collector.perf.run_history(5)
    assert history and history[0]["run_id"] == 5
    assert history[0]["success"] == 1
    assert any(name == "qwen" for entry in history[0]["models"] for name in entry.values())
    assert manager.events and manager.events[-1][0] == "perf"


def test_collector_samples_llama_token_request_and_context_activity(tmp_path, monkeypatch):
    from handoff_runner.performance import probes
    from handoff_runner.performance.collector import PerfCollector

    run = {
        "id": 11,
        "status": "running",
        "engine": "local",
        "started_at": "2026-01-01T00:00:00+00:00",
        "finished_at": None,
        "items": [{"id": 1, "model": "qwen", "status": "running", "parent_id": None}],
    }

    class FakeLlama:
        def status(self):
            return {"state": "running", "model": "qwen", "port": 8090}

    class FakeManager:
        def __init__(self):
            self.llama = FakeLlama()
            self.events = []

        def snapshot(self):
            return {"run": run}

        def publish(self, event, data):
            self.events.append((event, data))

    class FakeAppStore:
        def get_run(self, run_id, include_logs=True):
            finished = dict(run)
            finished["status"] = "success"
            finished["finished_at"] = "2026-01-01T00:01:00+00:00"
            return finished

    calls = {"n": 0}

    def metrics(_port):
        calls["n"] += 1
        return {
            "prompt_tokens": 100 if calls["n"] == 1 else 160,
            "predicted_tokens": 20 if calls["n"] == 1 else 60,
            "requests_processing": 1,
            "requests_deferred": 0,
        }

    monkeypatch.setattr(probes, "llama_metrics", metrics)
    monkeypatch.setattr(
        probes,
        "llama_slots",
        lambda _port: [
            {
                "id": 0,
                "n_ctx": 4096,
                "is_processing": True,
                "n_prompt_tokens": 1200,
                "next_token": [{"n_decoded": 40}],
            }
        ],
    )

    manager = FakeManager()
    collector = PerfCollector(
        db_path=tmp_path / "perf.db",
        app_store=FakeAppStore(),
        manager=manager,
        settings_getter=lambda: {"perf_enabled": "1"},
    )
    collector.perf.initialize()
    collector._collect_once({"perf_enabled": "1"})
    first = collector.perf.latest_sample()
    assert first["context_tokens"] == 1240
    assert first["context_window"] == 4096
    assert first["kv_cache_pct"] == 30.3
    assert first["llama_requests_processing"] == 1
    assert first["llama_requests_deferred"] == 0
    assert first["llama_prompt_tokens"] == 100
    assert first["llama_predicted_tokens"] == 20
    assert first["llama_prompt_tps"] is None

    time.sleep(0.02)
    collector._collect_once({"perf_enabled": "1"})
    second = collector.perf.latest_sample()
    assert second["llama_prompt_tps"] > 0
    assert second["llama_decode_tps"] > 0
    assert second["llama_prompt_tokens"] == 160
    assert second["llama_predicted_tokens"] == 60
    current = collector._current_payload()
    assert current["run_id"] == 11
    assert current["tokens_per_second"] is not None
    assert current["prompt_tokens_per_second"] is not None
    live_summary = collector.summary(include_details=False)
    assert live_summary["current"]["tokens_per_second"] is not None

    collector._on_timing(
        {
            "run_id": 11,
            "item_id": 1,
            "step": 1,
            "model": "qwen",
            "role": "code",
            "prompt_tokens": 100,
            "completion_tokens": 20,
            "context_tokens": 1240,
            "context_window": 4096,
            "kv_cache_pct": 30.3,
        }
    )
    collector._flush_timings()
    run["status"] = "success"
    run["finished_at"] = "2026-01-01T00:01:00+00:00"
    run["items"][0]["status"] = "success"
    collector._collect_once({"perf_enabled": "1"})

    history = collector.perf.run_history(5)
    assert history and history[0]["run_id"] == 11
    assert history[0]["requests"] == 1
    assert history[0]["peak_context_tokens"] == 1240
    assert history[0]["context_window"] == 4096


def test_collector_finalizes_a_run_that_never_became_active(tmp_path):
    """Runs shorter than the sample interval still get a summary row."""
    from handoff_runner.performance.collector import PerfCollector

    finished = "2026-01-01T00:00:02+00:00"
    run = {
        "id": 9,
        "status": "success",
        "engine": "preview",
        "started_at": "2026-01-01T00:00:00+00:00",
        "finished_at": finished,
        "items": [{"id": 1, "model": "", "status": "success", "parent_id": None}],
    }

    class FakeLlama:
        def status(self):
            return {"state": "stopped", "port": 8090}

    class FakeManager:
        def __init__(self):
            self.llama = FakeLlama()
            self.events = []

        def snapshot(self):
            return {"run": run}

        def publish(self, event, data):
            self.events.append((event, data))

    class FakeAppStore:
        def get_run(self, run_id, include_logs=True):
            return run

    manager = FakeManager()
    collector = PerfCollector(
        db_path=tmp_path / "perf.db",
        app_store=FakeAppStore(),
        manager=manager,
        settings_getter=lambda: {"perf_enabled": "1"},
    )
    collector.perf.initialize()
    # Make the run look freshly finished so the collector records it.
    run["finished_at"] = datetime.now(timezone.utc).isoformat()
    collector._collect_once({"perf_enabled": "1"})
    history = collector.perf.run_history(5)
    assert history and history[0]["run_id"] == 9
    assert history[0]["success"] == 1

    # A second tick must not duplicate or re-publish the run.
    events = len(manager.events)
    collector._collect_once({"perf_enabled": "1"})
    assert len(manager.events) == events
    assert len(collector.perf.run_history(5)) == 1


def test_collector_ignores_old_terminal_runs(tmp_path):
    """Enabling tracking must not backfill a run that ended long ago."""
    from handoff_runner.performance.collector import PerfCollector

    run = {
        "id": 11,
        "status": "success",
        "engine": "preview",
        "started_at": "2020-01-01T00:00:00+00:00",
        "finished_at": "2020-01-01T00:01:00+00:00",
        "items": [],
    }

    class FakeManager:
        def __init__(self):
            self.llama = type("L", (), {"status": lambda self: {"state": "stopped"}})()

        def snapshot(self):
            return {"run": run}

        def publish(self, event, data):
            pass

    collector = PerfCollector(
        db_path=tmp_path / "perf.db",
        app_store=None,
        manager=FakeManager(),
        settings_getter=lambda: {"perf_enabled": "1"},
    )
    collector.perf.initialize()
    collector._collect_once({"perf_enabled": "1"})
    assert collector.perf.run_history(5) == []


# -- app routes --------------------------------------------------------------
@pytest.fixture()
def app_module(tmp_path, monkeypatch):
    from handoff_runner import config

    monkeypatch.setattr(config, "DATA_DIR", tmp_path / "data")
    monkeypatch.setattr(config, "DB_PATH", tmp_path / "data" / "app.db")
    monkeypatch.setattr(config, "HANDOFFS_DIR", tmp_path / "handoffs")
    monkeypatch.setattr(config, "MODELS_DIR", tmp_path / "models")
    monkeypatch.setattr(config, "BACKUPS_DIR", tmp_path / "data" / "backups")
    monkeypatch.setattr(config, "TOOLS_DIR", tmp_path / "data" / "tools")

    sys.modules.pop("app", None)
    import app as module

    handoffs = tmp_path / "handoffs"
    handoffs.mkdir(parents=True, exist_ok=True)
    module.store.set_settings(
        {"handoff_dir": str(handoffs), "workdir": str(tmp_path), "engine": "preview"}
    )
    yield module
    module.deps.stop_performance()
    sys.modules.pop("app", None)


def test_performance_routes_are_disabled_by_default(app_module):
    from auth_util import authenticate

    client = app_module.app.test_client()
    authenticate(client, app_module)

    summary = client.get("/api/performance/summary")
    assert summary.status_code == 200
    assert summary.get_json()["enabled"] is False
    assert not (app_module.config.DATA_DIR / "perf.db").exists()

    for path in ("/api/performance/series", "/api/performance/history", "/api/performance/models"):
        assert client.get(path).get_json()["enabled"] is False

    assert client.get("/api/performance/export").status_code == 409
    assert client.post("/api/performance/reset").status_code == 409


def test_enabling_performance_starts_the_collector_and_api(app_module):
    from auth_util import authenticate

    client = app_module.app.test_client()
    authenticate(client, app_module)

    response = client.post("/api/settings", json={"perf_enabled": True})
    assert response.status_code == 200
    assert response.get_json()["settings"]["perf_enabled"] is True
    assert (app_module.config.DATA_DIR / "perf.db").exists()
    assert app_module.deps.performance is not None

    summary = client.get("/api/performance/summary").get_json()
    assert summary["enabled"] is True
    assert "status" in summary and "series" in summary

    app_module.deps.performance.perf.insert_sample(
        {"ts": time.time(), "cpu_pct": 42.0, "rss_bytes": 4096}
    )
    series = client.get("/api/performance/series?seconds=60&points=10").get_json()
    assert series["enabled"] is True
    assert series["series"]["cpu"][-1] == 42.0

    reset = client.post("/api/performance/reset")
    assert reset.status_code == 200
    assert reset.get_json()["ok"] is True

    # Turning tracking off stops the sampler but keeps the history on disk.
    response = client.post("/api/settings", json={"perf_enabled": False})
    assert response.status_code == 200
    assert app_module.deps.performance is None


def test_performance_history_api_paginates(app_module):
    from auth_util import authenticate

    client = app_module.app.test_client()
    authenticate(client, app_module)
    assert client.post("/api/settings", json={"perf_enabled": True}).status_code == 200
    now = time.time()
    perf = app_module.deps.performance.perf
    for run_id in range(1, 8):
        perf.upsert_run(
            {
                "run_id": run_id,
                "engine": "preview",
                "started_at": "2026-01-01T00:00:00+00:00",
                "started_ts": now - 5,
                "finished_at": "2026-01-01T00:01:00+00:00",
                "wall_s": 1.0,
                "items": 1,
                "success": 1,
                "failed": 0,
                "cancelled": 0,
                "skipped": 0,
            }
        )
    response = client.get("/api/performance/history?days=1&limit=3&offset=3")
    assert response.status_code == 200
    data = response.get_json()
    assert data["enabled"] is True
    assert data["total"] == 7
    assert data["limit"] == 3
    assert data["offset"] == 3
    assert [row["run_id"] for row in data["runs"]] == [4, 3, 2]


def test_healthz_is_public_and_minimal(app_module):
    client = app_module.app.test_client()
    response = client.get("/healthz")
    assert response.status_code == 200
    payload = response.get_json()
    assert payload["ok"] is True
    assert payload["db"] == "ok"
    assert payload["version"]
    assert "llama" in payload


def test_healthz_reports_a_broken_database(app_module, monkeypatch):
    client = app_module.app.test_client()

    def broken_connect():
        raise __import__("sqlite3").OperationalError("unreadable")

    monkeypatch.setattr(app_module.store, "connect", broken_connect)
    response = client.get("/healthz")
    assert response.status_code == 503
    assert response.get_json()["ok"] is False


def test_light_summary_omits_dedicated_sections(app_module):
    from auth_util import authenticate

    client = app_module.app.test_client()
    authenticate(client, app_module)
    response = client.post("/api/settings", json={"perf_enabled": True})
    assert response.status_code == 200

    light = client.get("/api/performance/summary?light=1").get_json()
    assert light["enabled"] is True
    assert "status" in light and "live" in light and "averages" in light
    assert "series" not in light
    assert "runs" not in light
    assert "models" not in light
    # Dedicated endpoints remain available for those sections.
    for path in ("/api/performance/series", "/api/performance/history", "/api/performance/models"):
        assert client.get(path).get_json()["enabled"] is True


def test_emit_timing_logs_sink_failure(caplog):
    import logging

    from handoff_runner.performance import emit_timing, set_sink

    def broken_sink(_payload):
        raise RuntimeError("sink exploded")

    set_sink(broken_sink)
    try:
        with caplog.at_level(
            logging.WARNING, logger="handoff_runner.performance"
        ):
            emit_timing({"run_id": 1})
    finally:
        set_sink(None)
    assert "timing sink failed" in caplog.text.lower()


def test_collector_logs_settings_getter_failure(tmp_path, caplog):
    import logging

    from handoff_runner.performance.collector import PerfCollector

    def broken_settings():
        raise RuntimeError("settings unavailable")

    collector = PerfCollector(
        db_path=tmp_path / "perf.db",
        app_store=object(),
        manager=object(),
        settings_getter=broken_settings,
    )
    with caplog.at_level(
        logging.WARNING, logger="handoff_runner.performance.collector"
    ):
        assert collector._read_settings() == {}
    assert "settings getter failed" in caplog.text.lower()
