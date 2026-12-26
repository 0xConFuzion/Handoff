"""Run log writer: in-memory history, batched persistence, live broadcast.

Extracted from ``RunManager`` (which keeps delegating ``log``/``_log``/
``_log_partial``/``_flush_logs`` methods and a ``_logs`` property). Locking
mirrors the original exactly: ``write`` holds the manager's main lock for
append/accounting, ``flush`` takes the log lock then the main lock to swap
the buffer, and ``reset_for_run`` is called with the main lock already held
(it therefore acquires no locks itself — acquiring the log lock there would
invert flush's lock order).
"""
from __future__ import annotations

import threading
import time
from collections import deque
from typing import Any, Callable

from handoff_runner.runner_helpers import _clean_line, _redact
from handoff_runner.store import Store, now_iso

MAX_RUN_LOG_BYTES = 10 * 1024 * 1024
LOG_FLUSH_EVERY = 50
LOG_FLUSH_INTERVAL = 0.25


class RunLogger:
    """Owns one run's log deque, pending DB rows, and byte quota."""

    def __init__(
        self,
        store: Store,
        *,
        broadcast: Callable[[str, Any], None],
        main_lock: threading.RLock,
        current_run: Callable[[], dict | None],
        secrets: Callable[[], tuple[str, ...]],
    ) -> None:
        self._store = store
        self._broadcast = broadcast
        self._main_lock = main_lock
        self._current_run = current_run
        self._secrets = secrets
        self.logs: deque[dict] = deque(maxlen=5000)
        self.buffer: list[tuple[int, int | None, str, str, str]] = []
        self.lock = threading.Lock()
        self.run_log_bytes = 0
        self.truncated = False
        self.last_flush = time.monotonic()

    def reset_for_run(self) -> None:
        """Clear per-run log state. Caller must hold the main lock."""
        self.logs.clear()
        self.buffer.clear()
        self.run_log_bytes = 0
        self.truncated = False
        self.last_flush = time.monotonic()

    def flush(self) -> None:
        with self.lock:
            with self._main_lock:
                rows = self.buffer
                self.buffer = []
                self.last_flush = time.monotonic()
            if rows:
                self._store.append_logs_batch(rows)

    def log(self, item_id: int | None, text: str, stream: str = "stdout") -> None:
        """Public entry point for plugins/services to append a run log line."""
        self.write(item_id, text, stream)

    def write(self, item_id: int | None, text: str, stream: str = "stdout") -> None:
        text = _redact(_clean_line(text), self._secrets())
        broadcast_entry: dict | None = None
        should_flush = False
        with self._main_lock:
            run = self._current_run()
            # SEC-22: per-run byte quota. Past MAX_RUN_LOG_BYTES the run keeps
            # a single truncation marker instead of growing SQLite/DOM forever.
            size = len(text.encode("utf-8", "replace"))
            if run is not None and self.run_log_bytes + size > MAX_RUN_LOG_BYTES:
                if not self.truncated:
                    self.truncated = True
                    marker = {
                        "ts": now_iso(),
                        "text": (
                            f"Run output truncated after "
                            f"{MAX_RUN_LOG_BYTES // (1024 * 1024)} MB; "
                            "later output is not stored."
                        ),
                        "stream": "system",
                        "item_id": item_id,
                    }
                    self.logs.append(marker)
                    run_id = run["id"]
                    self.buffer.append(
                        (run_id, item_id, marker["ts"], "system", marker["text"])
                    )
                    broadcast_entry = marker
                    should_flush = True
            else:
                self.run_log_bytes += size
                broadcast_entry = {
                    "ts": now_iso(),
                    "text": text,
                    "stream": stream,
                    "item_id": item_id,
                }
                self.logs.append(broadcast_entry)
                run_id = run["id"] if run else None
                if run_id is not None:
                    self.buffer.append(
                        (run_id, item_id, broadcast_entry["ts"], stream, text)
                    )
                should_flush = bool(
                    run_id is not None
                    and self.buffer
                    and (
                        len(self.buffer) >= LOG_FLUSH_EVERY
                        or (time.monotonic() - self.last_flush) >= LOG_FLUSH_INTERVAL
                    )
                )
        if broadcast_entry is not None:
            self._broadcast("log", broadcast_entry)
        if should_flush:
            self.flush()

    def write_partial(self, item_id: int | None, text: str, stream: str = "stdout") -> None:
        """Broadcast an in-progress line without persisting it."""
        if not text:
            return
        self._broadcast(
            "log_partial",
            {
                "item_id": item_id,
                "text": text,
                "stream": stream,
                "ts": now_iso(),
            },
        )
