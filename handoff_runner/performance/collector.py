"""Background sampler for app, AI, and host performance.

One daemon thread, like the watchdog service: it never runs in the Flask
request path and every failure is contained. Raw samples live in
``data/perf.db``; per-run summaries and per-model averages are derived from
the same rows plus the app's own run records and provider timing events.
"""
from __future__ import annotations

import logging
import os
import sqlite3
import threading
import time
import traceback
from datetime import datetime, timezone
from typing import Any, Callable

from handoff_runner.performance import set_sink
from handoff_runner.performance import probes
from handoff_runner.performance.storage import PerfStore, dumps_models

LOGGER = logging.getLogger(__name__)

TERMINAL = {"success", "failed", "cancelled", "skipped"}
SAMPLE_DEFAULTS = {
    "perf_sample_seconds": 5,
    "perf_history_days": 14,
    "perf_max_mb": 512,
}


def _truthy(value: Any) -> bool:
    return str(value).strip().lower() in {"1", "true", "on", "yes"}


def perf_enabled(settings: dict[str, Any] | None) -> bool:
    """Tracking is strictly opt-in; anything but an explicit yes stays off."""
    return _truthy((settings or {}).get("perf_enabled", "0"))


def _number(value: Any, default: float, low: float, high: float) -> float:
    try:
        number = float(value)
    except (TypeError, ValueError):
        return default
    return max(low, min(high, number))


def _iso_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _parse_iso(value: Any) -> float | None:
    if not value:
        return None
    try:
        parsed = datetime.fromisoformat(str(value))
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.timestamp()


def _average(values: list[float]) -> float:
    return sum(values) / len(values) if values else 0.0


class PerfCollector:
    def __init__(
        self,
        *,
        db_path: str | os.PathLike[str],
        app_store: Any,
        manager: Any,
        settings_getter: Callable[[], dict[str, Any]],
        log: Callable[[str], None] | None = None,
    ) -> None:
        self.perf = PerfStore(db_path)
        self._app_store = app_store
        self._manager = manager
        self._get_settings = settings_getter
        self._log = log or (lambda _text: None)
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None
        self._lock = threading.RLock()
        self._pending_timings: list[dict[str, Any]] = []
        self._prev_cpu: tuple[float, float] | None = None
        self._prev_app_cpu: float | None = None
        self._prev_tree_cpu: float | None = None
        self._prev_tree_io: dict[int, tuple[int, int]] = {}
        self._prev_disk: dict[str, tuple[int, int]] | None = None
        self._prev_rapl: tuple[int, float] | None = None
        self._llama_prev: dict[str, float] | None = None
        self._gpu_cache: dict[str, Any] | None = None
        self._gpu_unavailable_until = 0.0
        self._llama_unavailable_until = 0.0
        # hwmon sysfs barely moves between samples; cache it so the hot path
        # does ~15 fewer sysfs reads per sample (see _cached_temps).
        self._temps_cache: dict[str, float | None] | None = None
        self._temps_until = 0.0
        # Persistent app.db read connection held for the sampler's lifetime.
        # One open handle keeps the -wal/-shm sidecars stable instead of
        # creating and tearing them down on every sample's get_settings().
        # Only the sampler thread touches it (guarded by _app_lock);
        # Store keeps owning all writes and every other reader.
        self._app_conn: sqlite3.Connection | None = None
        self._app_lock = threading.Lock()
        self._active: dict[str, Any] | None = None
        self._last_sample_mono: float | None = None
        self._last_prune = 0.0
        self._last_publish = 0.0
        self._status: dict[str, Any] = {
            "running": False,
            "started_at": None,
            "last_sample_at": None,
            "last_error": "",
            "samples": 0,
            "run_id": None,
        }

    # -- lifecycle ---------------------------------------------------------
    def start(self) -> None:
        with self._lock:
            if self._thread is not None and self._thread.is_alive():
                return
            self.perf.initialize()
            # One writer for the sampler's whole lifetime: WAL sidecars stay
            # stable and every sample is a single INSERT on an open handle.
            self.perf.open_persistent()
            self._open_app_conn()
            self._stop = threading.Event()
            self._status.update({"running": True, "started_at": _iso_now(), "last_error": ""})
            set_sink(self._on_timing)
            self._thread = threading.Thread(
                target=self._loop, name="perf-monitor", daemon=True
            )
            self._thread.start()

    def stop(self) -> None:
        self._stop.set()
        set_sink(None)
        with self._lock:
            thread, self._thread = self._thread, None
        if thread is not None:
            thread.join(timeout=2)
        with self._lock:
            self._status["running"] = False
        self._close_app_conn()
        self.perf.close_persistent()

    # -- persistent app.db handle ------------------------------------------
    def _app_db_path(self) -> str | None:
        store = self._app_store
        path = getattr(store, "db_path", None)
        return str(path) if path else None

    def _open_app_conn(self) -> None:
        """Open the sampler's long-lived app.db read handle (best effort)."""
        path = self._app_db_path()
        if path is None:
            return
        with self._app_lock:
            if self._app_conn is not None:
                return
            try:
                connection = sqlite3.connect(path, timeout=5.0, check_same_thread=False)
                connection.row_factory = sqlite3.Row
                connection.execute("PRAGMA busy_timeout=3000")
                self._app_conn = connection
            except sqlite3.Error:
                self._app_conn = None

    def _close_app_conn(self) -> None:
        with self._app_lock:
            connection, self._app_conn = self._app_conn, None
        if connection is not None:
            try:
                connection.close()
            except sqlite3.Error:
                pass

    def _read_settings(self) -> dict[str, Any]:
        """Settings for one sample, preferring the persistent handle.

        Falls back to the injected getter (tests, stores without a path,
        or a broken handle) so sampling never fails for want of settings.
        """
        with self._app_lock:
            connection = self._app_conn
            if connection is not None:
                try:
                    rows = connection.execute("SELECT key, value FROM settings").fetchall()
                    return {row["key"]: row["value"] for row in rows}
                except sqlite3.Error:
                    LOGGER.debug("Perf collector settings query failed", exc_info=True)
        try:
            return self._get_settings() or {}
        except Exception:  # noqa: BLE001 - settings must never stop sampling
            LOGGER.warning("Performance settings getter failed", exc_info=True)
            return {}

    # -- public data -------------------------------------------------------
    def status(self) -> dict[str, Any]:
        with self._lock:
            status = dict(self._status)
        status["db"] = self.perf.db_stats()
        return status

    def summary(self, include_details: bool = True) -> dict[str, Any]:
        averages = self.perf.averages(900)
        current = self._current_payload()
        payload: dict[str, Any] = {
            "enabled": True,
            "running": bool(self._status.get("running")),
            "status": self.status(),
            "live": self.perf.latest_sample() or {},
            "current": current,
            "averages": averages,
            "totals": {
                "today": self.perf.totals(86400),
                "all": self.perf.totals(0),
            },
        }
        # The Performance tab polls the lightweight core summary and fetches
        # trends, run history, and model aggregates from their dedicated,
        # independently ranged endpoints instead of recomputing them here.
        if include_details:
            payload.update(
                {
                    "series": self.perf.series(900, 60),
                    "runs": self.perf.run_history(10),
                    "models": self.perf.model_stats(30 * 86400),
                }
            )
        return payload

    def history(
        self, days: int = 14, limit: int = 50, offset: int = 0
    ) -> list[dict[str, Any]]:
        seconds = max(1, int(days)) * 86400
        return self.perf.run_history(
            limit, since_ts=time.time() - seconds, offset=offset
        )

    def history_total(self, days: int = 14) -> int:
        seconds = max(1, int(days)) * 86400
        return self.perf.run_history_count(since_ts=time.time() - seconds)

    def models(self, days: int = 30) -> list[dict[str, Any]]:
        return self.perf.model_stats(max(1, int(days)) * 86400)

    def export(self) -> dict[str, Any]:
        return self.perf.export()

    def reset(self) -> None:
        self.perf.reset()
        with self._lock:
            self._active = None
            self._pending_timings = []

    # -- timing ingestion (provider threads) -------------------------------
    def _on_timing(self, payload: dict[str, Any]) -> None:
        entry = dict(payload)
        entry["ts"] = time.time()
        with self._lock:
            if len(self._pending_timings) < 2000:
                self._pending_timings.append(entry)

    def _flush_timings(self) -> None:
        with self._lock:
            pending, self._pending_timings = self._pending_timings, []
        if not pending:
            return
        try:
            # One transaction per flush, not one connection per row.
            self.perf.insert_timings_batch(pending)
        except Exception:  # noqa: BLE001
            self._record_error(traceback.format_exc())

    # -- sampler -----------------------------------------------------------
    def _loop(self) -> None:
        # start() opens these on the web thread, but tests drive
        # _collect_once without start(): open lazily so the sampler thread
        # always has its persistent handles.
        self.perf.open_persistent()
        self._open_app_conn()
        while not self._stop.is_set():
            try:
                settings = self._read_settings()
                interval = _number(
                    settings.get("perf_sample_seconds"),
                    SAMPLE_DEFAULTS["perf_sample_seconds"],
                    1,
                    3600,
                )
                self._collect_once(settings)
                self._flush_timings()
                if time.monotonic() - self._last_prune > 60:
                    self._last_prune = time.monotonic()
                    self._prune(settings)
            except Exception:  # noqa: BLE001 - the loop must survive anything
                self._record_error(traceback.format_exc())
            self._stop.wait(interval)

    def _collect_once(self, settings: dict[str, Any] | None = None) -> dict[str, Any]:
        settings = settings or {}
        now = time.time()
        mono = time.monotonic()
        elapsed = max(0.001, mono - self._last_sample_mono) if self._last_sample_mono else 0.0
        self._last_sample_mono = mono

        sample: dict[str, Any] = {"ts": now}

        cpu_times = probes.read_cpu_times()
        sample["cpu_pct"] = probes.cpu_percent(self._prev_cpu, cpu_times)
        self._prev_cpu = cpu_times or self._prev_cpu

        memory = probes.read_memory()
        if memory:
            sample.update(
                {
                    "sys_mem_used": memory["used"],
                    "sys_mem_total": memory["total"],
                    "sys_mem_pct": memory["pct"],
                }
            )
        sample["load1"] = probes.read_loadavg()

        app_pid = os.getpid()
        app_process = probes.read_process(app_pid)
        if app_process:
            sample["rss_bytes"] = app_process["rss_bytes"]
            sample["pss_bytes"] = app_process["pss_bytes"]
            sample["threads"] = app_process["threads"]
            sample["fds"] = app_process["fds"]
            cpu_seconds = float(app_process.get("cpu_seconds") or 0.0)
            if self._prev_app_cpu is not None and elapsed > 0:
                sample["app_cpu_pct"] = round(
                    max(0.0, (cpu_seconds - self._prev_app_cpu) / elapsed * 100), 1
                )
            self._prev_app_cpu = cpu_seconds

        snapshot = self._manager_run_snapshot()
        run = snapshot.get("run")
        self._track_run(run)
        active = self._active
        run_id = active["run_id"] if active else None
        current_item = self._running_item(run)
        model = ""
        if current_item and current_item.get("model"):
            model = str(current_item["model"])
        sample["run_id"] = run_id
        sample["item_id"] = current_item.get("id") if current_item else None

        tree_pids: list[int] = []
        if _truthy(settings.get("perf_track_ai", "1")):
            # One /stat read per pid (no smaps_rollup page-table walk, no fd
            # readdir per process) — the full read_process is reserved for the
            # app pid itself above.
            tree = probes.process_tree_cpu_rss(app_pid)
            if tree:
                tree_pids = list(tree.get("pid_list") or [])
                ai_rss = max(0, int(tree["rss_bytes"]) - int(sample.get("rss_bytes") or 0))
                sample["ai_rss_bytes"] = ai_rss
                sample["ai_processes"] = max(0, int(tree["pids"]) - 1)
                tree_cpu = float(tree.get("cpu_seconds") or 0.0)
                if self._prev_tree_cpu is not None and elapsed > 0:
                    tree_pct = max(0.0, (tree_cpu - self._prev_tree_cpu) / elapsed * 100)
                    # The tree includes the app itself; AI share is the rest.
                    app_pct = float(sample.get("app_cpu_pct") or 0.0)
                    sample["ai_cpu_pct"] = round(max(0.0, tree_pct - app_pct), 1)
                self._prev_tree_cpu = tree_cpu
            llama = self._manager.llama.status()
            llama_state = str(llama.get("state") or "")
            if llama_state in {"running", "starting"}:
                model = model or str(llama.get("model") or "")
                self._sample_llama(llama, active, now, sample)
            else:
                self._llama_prev = None

        gpu = None
        if _truthy(settings.get("perf_track_gpu", "1")):
            if mono >= self._gpu_unavailable_until:
                gpu = probes.read_gpu()
                if gpu is None:
                    self._gpu_unavailable_until = mono + 60
                self._gpu_cache = gpu
            else:
                gpu = self._gpu_cache
        if gpu:
            sample["gpu_util"] = gpu.get("util")
            sample["gpu_mem_used"] = gpu.get("mem_used")
            sample["gpu_mem_total"] = gpu.get("mem_total")
            sample["gpu_power_w"] = gpu.get("power_w")
            sample["gpu_temp_c"] = gpu.get("temp_c")

        if _truthy(settings.get("perf_track_temps", "1")):
            temps = self._cached_temps()
            sample["cpu_temp_c"] = temps.get("cpu_c")
            sample["nvme_temp_c"] = temps.get("nvme_c")
            if sample.get("gpu_temp_c") is None:
                sample["gpu_temp_c"] = temps.get("gpu_c")

        if _truthy(settings.get("perf_track_disk_io", "1")):
            current_disk = probes.read_diskstats()
            if self._prev_disk is not None and elapsed > 0:
                rates = probes.io_rates(self._prev_disk, current_disk, elapsed)
                if rates:
                    sample["disk_read_bps"] = rates["read_bps"]
                    sample["disk_write_bps"] = rates["write_bps"]
            self._prev_disk = current_disk
            if active and tree_pids:
                reads, writes = self._tree_io(tree_pids)
                if reads is not None:
                    active["disk_read_bytes"] += reads
                    active["disk_write_bytes"] += writes

        if active:
            sample["model"] = model
            self._accumulate(active, sample, elapsed)

        self.perf.insert_sample(sample)
        with self._lock:
            self._status["last_sample_at"] = _iso_now()
            self._status["samples"] = int(self._status.get("samples") or 0) + 1
            self._status["run_id"] = run_id
        self._publish_live(sample)
        return sample

    def _sample_llama(
        self,
        llama: dict[str, Any],
        active: dict[str, Any] | None,
        now: float,
        sample: dict[str, Any] | None = None,
    ) -> None:
        if now < self._llama_unavailable_until:
            return
        port = llama.get("port")
        metrics = probes.llama_metrics(port)
        slots = probes.llama_slots(port)
        activity = probes.slot_activity(slots)
        if not metrics and not activity:
            self._llama_unavailable_until = now + 60
            return

        kv_pct = probes.kv_cache_pct_from_metrics(metrics)
        if kv_pct is None and activity:
            kv_pct = activity.get("kv_cache_pct")
        if sample is not None:
            if kv_pct is not None:
                sample["kv_cache_pct"] = kv_pct
            if activity:
                if activity.get("context_tokens") is not None:
                    sample["context_tokens"] = activity["context_tokens"]
                if activity.get("context_window") is not None:
                    sample["context_window"] = activity["context_window"]
                if activity.get("processing") is not None:
                    sample["llama_requests_processing"] = int(activity["processing"])

        metrics = metrics or {}
        requests = metrics.get("requests_processing")
        if requests is None:
            requests = metrics.get("requests")
        if sample is not None and requests is not None and not isinstance(requests, bool):
            try:
                sample["llama_requests_processing"] = max(0, int(round(float(requests))))
            except (TypeError, ValueError):
                pass
        deferred = metrics.get("requests_deferred")
        if sample is not None and deferred is not None and not isinstance(deferred, bool):
            try:
                sample["llama_requests_deferred"] = max(0, int(round(float(deferred))))
            except (TypeError, ValueError):
                pass

        prompt = metrics.get("prompt_tokens")
        predicted = metrics.get("predicted_tokens")
        if sample is not None:
            if prompt is not None and not isinstance(prompt, bool):
                try:
                    sample["llama_prompt_tokens"] = max(0, int(round(float(prompt))))
                except (TypeError, ValueError):
                    pass
            if predicted is not None and not isinstance(predicted, bool):
                try:
                    sample["llama_predicted_tokens"] = max(0, int(round(float(predicted))))
                except (TypeError, ValueError):
                    pass
        if prompt is None and predicted is None:
            return
        previous = self._llama_prev
        self._llama_prev = {
            "prompt": float(prompt or 0.0),
            "predicted": float(predicted or 0.0),
            "ts": now,
        }
        if previous:
            elapsed = max(0.001, now - float(previous["ts"]))
            prompt_delta = max(0.0, float(prompt or 0.0) - previous["prompt"])
            predicted_delta = max(0.0, float(predicted or 0.0) - previous["predicted"])
            if sample is not None:
                sample["llama_prompt_tps"] = round(prompt_delta / elapsed, 1)
                sample["llama_decode_tps"] = round(predicted_delta / elapsed, 1)
            if active:
                active["llama_prompt"] += int(prompt_delta)
                active["llama_predicted"] += int(predicted_delta)
                recent = active.setdefault("recent_prompt", [])
                recent.append(prompt_delta / elapsed)
                del recent[:-20]
                recent_decode = active.setdefault("recent_tokens", [])
                recent_decode.append(predicted_delta / elapsed)
                del recent_decode[:-20]

    def _tree_io(self, pids: list[int]) -> tuple[int | None, int]:
        current: dict[int, tuple[int, int]] = {}
        for pid in pids:
            info = probes.read_process_io(pid)
            if info is None:
                continue
            current[pid] = (int(info.get("read_bytes") or 0), int(info.get("write_bytes") or 0))
        if not current or not self._prev_tree_io:
            self._prev_tree_io = current
            return None, 0
        reads = 0
        writes = 0
        for pid, (read, write) in current.items():
            old = self._prev_tree_io.get(pid)
            if old is None:
                continue
            reads += max(0, read - old[0])
            writes += max(0, write - old[1])
        self._prev_tree_io = current
        return reads, writes

    # -- run bookkeeping ---------------------------------------------------
    def _track_run(self, run: dict[str, Any] | None) -> None:
        if self._active is not None:
            run_id = run.get("id") if run else None
            finished = run is None or run_id != self._active["run_id"] or str(
                run.get("status") or ""
            ) in TERMINAL
            if finished:
                active, self._active = self._active, None
                self._safe_finalize(active)
        if self._active is not None or not run:
            return
        status = str(run.get("status") or "")
        if status == "running":
            self._active = self._new_active(run)
            return
        if status not in TERMINAL:
            return
        # A run that started and finished between two samples never became
        # active. Record its summary while it is still fresh, but never
        # backfill history from before tracking was enabled.
        run_id = int(run.get("id") or 0)
        finished = _parse_iso(run.get("finished_at")) or time.time()
        if not run_id or finished < time.time() - 60:
            return
        if not self.perf.has_run(run_id):
            self._safe_finalize(self._new_active(run))

    @staticmethod
    def _new_active(run: dict[str, Any]) -> dict[str, Any]:
        return {
            "run_id": int(run["id"]),
            "started_ts": _parse_iso(run.get("started_at")) or time.time(),
            "energy_wh": 0.0,
            "disk_read_bytes": 0,
            "disk_write_bytes": 0,
            "llama_prompt": 0,
            "llama_predicted": 0,
            "peak_rss_bytes": None,
            "peak_ai_rss_bytes": None,
            "peak_gpu_mem": None,
            "peak_gpu_temp_c": None,
            "peak_cpu_temp_c": None,
            "peak_kv_cache_pct": None,
            "peak_context_tokens": None,
            "context_window": None,
            "gpu_power_sum": 0.0,
            "gpu_power_samples": 0,
            "recent_tokens": [],
            "recent_prompt": [],
        }

    def _safe_finalize(self, active: dict[str, Any]) -> None:
        try:
            self._finalize_run(active)
        except Exception:  # noqa: BLE001 - one bad run must not stop the sampler
            self._record_error(traceback.format_exc())

    @staticmethod
    def _running_item(run: dict[str, Any] | None) -> dict[str, Any] | None:
        if not run:
            return None
        for item in run.get("items") or []:
            if item.get("status") == "running":
                return item
        return None

    def _accumulate(self, active: dict[str, Any], sample: dict[str, Any], elapsed: float) -> None:
        peaks = {
            "rss_bytes": "peak_rss_bytes",
            "ai_rss_bytes": "peak_ai_rss_bytes",
            "gpu_mem_used": "peak_gpu_mem",
            "gpu_temp_c": "peak_gpu_temp_c",
            "cpu_temp_c": "peak_cpu_temp_c",
            "kv_cache_pct": "peak_kv_cache_pct",
            "context_tokens": "peak_context_tokens",
            "context_window": "context_window",
        }
        for source, target in peaks.items():
            value = sample.get(source)
            if value is None:
                continue
            current = active.get(target)
            active[target] = float(value) if current is None else max(float(current), float(value))
        power = sample.get("gpu_power_w")
        if power is not None and elapsed > 0:
            active["energy_wh"] += float(power) * elapsed / 3600.0
            active["gpu_power_sum"] += float(power)
            active["gpu_power_samples"] += 1
        rapl = probes.read_rapl_energy_uj()
        if rapl is not None and elapsed > 0:
            if self._prev_rapl is not None:
                delta = rapl - self._prev_rapl[0]
                if 0 < delta < 10**12:
                    active["energy_wh"] += delta / 3.6e9
            self._prev_rapl = (rapl, time.monotonic())

    def _finalize_run(self, active: dict[str, Any]) -> None:
        run_id = int(active["run_id"])
        try:
            run = self._app_store.get_run(run_id, include_logs=False)
        except Exception:  # noqa: BLE001
            LOGGER.warning(
                "Could not load run %s while finalizing performance stats",
                run_id,
                exc_info=True,
            )
            run = None
        items = (run or {}).get("items") or []
        top = [item for item in items if item.get("parent_id") is None] or items
        counts = {status: 0 for status in TERMINAL}
        for item in top:
            status = str(item.get("status") or "")
            if status in counts:
                counts[status] += 1
        models: list[dict[str, str]] = []
        seen: set[tuple[str, str]] = set()
        for item in items:
            model = str(item.get("model") or "").strip()
            if model and (model, "code") not in seen:
                seen.add((model, "code"))
                models.append({"model": model, "role": "code"})
        timings = self.perf.timing_totals(run_id)
        for entry in timings.get("models", []):
            model = str(entry.get("model") or "").strip()
            role = str(entry.get("role") or "code")
            if model and (model, role) not in seen:
                seen.add((model, role))
                models.append({"model": model, "role": role})

        wall_s = None
        started = _parse_iso((run or {}).get("started_at"))
        finished = _parse_iso((run or {}).get("finished_at"))
        if started is not None and finished is not None:
            wall_s = max(0.0, finished - started)
        elif started is not None:
            wall_s = max(0.0, time.time() - started)

        aggregates = self.perf.run_aggregates(run_id)
        disk_read = int(active.get("disk_read_bytes") or 0)
        disk_write = int(active.get("disk_write_bytes") or 0)
        if not disk_read and not disk_write and aggregates.get("sample_count") and wall_s:
            disk_read = int((aggregates.get("disk_read_bps") or 0) * wall_s)
            disk_write = int((aggregates.get("disk_write_bps") or 0) * wall_s)

        completion = int(timings.get("completion_tokens") or 0)
        prompt = int(timings.get("prompt_tokens") or 0)
        if not completion:
            completion = int(active.get("llama_predicted") or 0)
            prompt = prompt or int(active.get("llama_prompt") or 0)
        tokens_per_second = timings.get("avg_decode_tps")
        if not tokens_per_second and wall_s and completion:
            tokens_per_second = round(completion / wall_s, 1)
        peak_context = int(timings.get("peak_context_tokens") or 0) or None
        if peak_context is None and active.get("peak_context_tokens") is not None:
            peak_context = int(round(float(active["peak_context_tokens"])))
        context_window = int(timings.get("context_window") or 0) or None
        if context_window is None and active.get("context_window") is not None:
            context_window = int(round(float(active["context_window"])))
        peak_kv = timings.get("peak_kv_cache_pct")
        if peak_kv is None:
            peak_kv = aggregates.get("peak_kv_cache_pct")
        if peak_kv is None:
            peak_kv = active.get("peak_kv_cache_pct")

        stats = {
            "run_id": run_id,
            "engine": str((run or {}).get("engine") or ""),
            "started_at": (run or {}).get("started_at"),
            "started_ts": started,
            "finished_at": (run or {}).get("finished_at"),
            "wall_s": round(wall_s, 2) if wall_s is not None else None,
            "items": len(top),
            "success": counts["success"],
            "failed": counts["failed"],
            "cancelled": counts["cancelled"],
            "skipped": counts["skipped"],
            "peak_rss_bytes": int(aggregates.get("peak_rss_bytes") or active.get("peak_rss_bytes") or 0) or None,
            "peak_ai_rss_bytes": int(aggregates.get("peak_ai_rss_bytes") or active.get("peak_ai_rss_bytes") or 0) or None,
            "peak_gpu_mem": int(aggregates.get("peak_gpu_mem") or active.get("peak_gpu_mem") or 0) or None,
            "peak_gpu_temp_c": aggregates.get("peak_gpu_temp_c") or active.get("peak_gpu_temp_c"),
            "peak_cpu_temp_c": aggregates.get("peak_cpu_temp_c") or active.get("peak_cpu_temp_c"),
            "gpu_power_avg_w": round(
                active["gpu_power_sum"] / active["gpu_power_samples"], 1
            )
            if active.get("gpu_power_samples")
            else None,
            "energy_wh": round(float(active.get("energy_wh") or 0.0), 3) or None,
            "disk_read_bytes": disk_read or None,
            "disk_write_bytes": disk_write or None,
            "prompt_tokens": prompt or None,
            "completion_tokens": completion or None,
            "requests": int(timings.get("requests") or 0) or None,
            "tokens_per_second": tokens_per_second,
            "models": dumps_models(models),
            "peak_context_tokens": peak_context,
            "context_window": context_window,
            "peak_kv_cache_pct": peak_kv,
        }
        self.perf.upsert_run(stats, [(m["model"], m["role"]) for m in models])
        self._manager.publish("perf", {"run_finished": run_id})

    # -- helpers -----------------------------------------------------------
    def _manager_run_snapshot(self) -> dict[str, Any]:
        """Return ``{"run": ...}`` without the per-sample app.db hit.

        Prefers the lightweight :meth:`RunManager.run_snapshot` (in-memory
        deepcopy, no ``list_tasks`` query). Falls back to the full
        ``snapshot()`` for third-party managers in tests/plugins.
        """
        getter = getattr(self._manager, "run_snapshot", None)
        if callable(getter):
            try:
                return getter() or {"run": None}
            except Exception:  # noqa: BLE001 - never break sampling
                LOGGER.warning(
                    "Run snapshot getter failed; falling back to full snapshot",
                    exc_info=True,
                )
        try:
            return self._manager.snapshot()
        except Exception:  # noqa: BLE001
            LOGGER.warning("Could not read run snapshot for performance", exc_info=True)
            return {"run": None}

    def _cached_temps(self, ttl: float = 30.0) -> dict[str, float | None]:
        """hwmon readings cached for *ttl* seconds (temps move slowly).

        A full scan walks every hwmon folder plus one file per sensor; at a
        5s sample interval that is ~6x fewer sysfs reads with no visible
        change on the Performance tab.
        """
        now = time.monotonic()
        if self._temps_cache is not None and now < self._temps_until:
            return self._temps_cache
        try:
            temps = probes.read_hwmon_temps()
        except Exception:  # noqa: BLE001
            LOGGER.warning("Could not read hardware temperatures", exc_info=True)
            return self._temps_cache or {}
        self._temps_cache = temps
        self._temps_until = now + max(1.0, ttl)
        return temps

    def _current_payload(self) -> dict[str, Any]:
        active = self._active
        if not active:
            return {}
        recent = active.get("recent_tokens") or []
        prompt_recent = active.get("recent_prompt") or []
        return {
            "run_id": active["run_id"],
            "energy_wh": round(float(active.get("energy_wh") or 0.0), 3),
            "tokens_per_second": round(_average(recent), 1) if recent else None,
            "prompt_tokens_per_second": round(_average(prompt_recent), 1) if prompt_recent else None,
        }

    def _publish_live(self, sample: dict[str, Any]) -> None:
        now = time.monotonic()
        if now - self._last_publish < 2:
            return
        self._last_publish = now
        payload = {
            "live": {
                key: sample.get(key)
                for key in (
                    "ts",
                    "cpu_pct",
                    "rss_bytes",
                    "pss_bytes",
                    "threads",
                    "fds",
                    "load1",
                    "sys_mem_pct",
                    "gpu_util",
                    "gpu_mem_used",
                    "gpu_mem_total",
                    "gpu_power_w",
                    "gpu_temp_c",
                    "cpu_temp_c",
                    "disk_read_bps",
                    "disk_write_bps",
                    "ai_cpu_pct",
                    "app_cpu_pct",
                    "ai_rss_bytes",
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
            },
            "current": self._current_payload(),
        }
        try:
            self._manager.publish("perf", payload)
        except Exception:  # noqa: BLE001
            LOGGER.warning("Could not publish live performance sample", exc_info=True)

    def _prune(self, settings: dict[str, Any]) -> None:
        days = _number(settings.get("perf_history_days"), SAMPLE_DEFAULTS["perf_history_days"], 0, 3650)
        max_mb = _number(settings.get("perf_max_mb"), SAMPLE_DEFAULTS["perf_max_mb"], 0, 100000)
        try:
            self.perf.prune(days, int(max_mb * 1024 * 1024))
        except Exception:  # noqa: BLE001
            self._record_error(traceback.format_exc())

    def _record_error(self, message: str) -> None:
        clean = " ".join(str(message).strip().splitlines()[-2:])[:300] or "unknown error"
        with self._lock:
            self._status["last_error"] = clean
        try:
            self._log(f"performance: {clean}")
        except Exception:  # noqa: BLE001
            LOGGER.warning("Could not write performance log line", exc_info=True)
