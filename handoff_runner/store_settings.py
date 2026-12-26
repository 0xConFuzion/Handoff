"""Mixin for ``Store``: Settings persistence.

Extracted from ``handoff_runner.store``; methods run on the Store instance
(``self.db_path``/``connect()``/locks are provided by ``Store.__init__``).
"""
from __future__ import annotations

import time
from typing import Any, Callable

# Background loops (command-review every 0.5s, watchdog/notifications every
# 1s, perf-exporter every 15s) and every web request read the settings table.
# One shared short-TTL cache turns those into memory hits: every in-process
# write funnels through set_settings(), which invalidates, so readers never
# see stale data except for out-of-band file replacement (bounded by the TTL).
SETTINGS_CACHE_TTL = 5.0


class SettingsMixin:
    """Settings table access with the shared short-TTL cache."""
    def get_settings(self, *, refresh: bool = False) -> dict[str, str]:
        """Return the whole settings table, served from a short-TTL cache.

        Pass ``refresh=True`` for an honest health signal (e.g. the watchdog
        DB probe): it bypasses the cache so a broken database is detected
        instead of masked. Always returns a copy, so callers can mutate it.
        """
        if not refresh:
            with self._settings_lock:
                cached = self._settings_cache
                if (
                    cached is not None
                    and time.monotonic() - self._settings_cache_ts < SETTINGS_CACHE_TTL
                ):
                    return dict(cached)
        conn = self.connect()
        try:
            rows = conn.execute("SELECT key, value FROM settings").fetchall()
        finally:
            conn.close()
        fresh = {row["key"]: row["value"] for row in rows}
        with self._settings_lock:
            self._settings_cache = fresh
            self._settings_cache_ts = time.monotonic()
        return dict(fresh)

    def invalidate_settings_cache(self) -> None:
        """Drop the cached settings table (e.g. after an out-of-band restore)."""
        with self._settings_lock:
            self._settings_cache = None

    def set_settings(self, values: dict[str, Any]) -> None:
        conn = self.connect()
        try:
            conn.executemany(
                "INSERT INTO settings(key, value) VALUES (?, ?) "
                "ON CONFLICT(key) DO UPDATE SET value = excluded.value",
                [(key, str(value)) for key, value in values.items()],
            )
            conn.commit()
        finally:
            conn.close()
        # Every in-process settings write funnels through here: readers on the
        # cache never observe stale data.
        self.invalidate_settings_cache()

    def ensure_settings(self, defaults: dict[str, str]) -> None:
        # Migrations happen at startup and must see what is actually on disk,
        # not a cache warmed by an earlier read in another Store/open path.
        existing = self.get_settings(refresh=True)
        missing = {key: value for key, value in defaults.items() if key not in existing}
        if missing:
            self.set_settings(missing)

    def migrate_settings(
        self, mutate: Callable[[dict[str, str]], dict[str, str]]
    ) -> dict[str, str]:
        """Apply a one-way settings migration, persisting the changes it returns."""
        changes = mutate(self.get_settings(refresh=True))
        if changes:
            self.set_settings(changes)
        return changes

