"""Operator password authentication for the control API.

Handoff Runner is a single-user local administration tool, but the agent
processes it launches share the host network and can reach the app over
loopback.  The operator sets a password on first run (or supplies one with
``HANDOFF_PASSWORD``); signing in with that password sets a server-side
session cookie (HttpOnly, SameSite=Strict).

Unlike the old one-time startup token, the password persists across browser
disconnects and process restarts, so a lost session can be renewed from the
login page without restarting the app.  Password hashes are stored in
``data/operator-auth.json`` (PBKDF2-HMAC-SHA256 with a per-install salt) and
never appear in API responses, logs, handoffs, or agent environments.
"""
from __future__ import annotations

import base64
import hashlib
import json
import os
import secrets
import threading
import time
from pathlib import Path

from handoff_runner import config

COOKIE_NAME = "hr_session"
# Sessions slide: every authenticated request extends the window.
SESSION_TTL_SECONDS = 12 * 60 * 60
PASSWORD_FILE_NAME = "operator-auth.json"
ENV_PASSWORD = "HANDOFF_PASSWORD"
PASSWORD_MIN_LENGTH = 8
PASSWORD_MAX_LENGTH = 1024
PBKDF2_ITERATIONS = 310_000
LOGIN_MAX_FAILURES = 10
LOGIN_LOCKOUT_SECONDS = 30


class PasswordError(ValueError):
    """A rejected password setup attempt."""


def _hash_password(
    password: str, *, salt: bytes | None = None, iterations: int = PBKDF2_ITERATIONS
) -> dict[str, object]:
    salt = salt or secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt, int(iterations)
    )
    return {
        "algorithm": "pbkdf2_sha256",
        "iterations": int(iterations),
        "salt": base64.b64encode(salt).decode("ascii"),
        "hash": base64.b64encode(digest).decode("ascii"),
    }


def _verify_hash(password: str, record: dict[str, object]) -> bool:
    try:
        if record.get("algorithm") != "pbkdf2_sha256":
            return False
        iterations = int(record.get("iterations") or 0)
        if iterations <= 0:
            return False
        salt = base64.b64decode(str(record.get("salt") or ""), validate=True)
        expected = base64.b64decode(str(record.get("hash") or ""), validate=True)
    except (TypeError, ValueError):
        return False
    digest = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt, iterations
    )
    return secrets.compare_digest(digest, expected)


class ControlChannel:
    """Owns the operator password verifier and browser sessions.

    One instance per app process; ``deps.initialize()`` recreates it so the
    test harness (which re-imports ``app`` per test) always gets a fresh
    in-memory session table while the password file stays on disk.
    """

    def __init__(self, password_path: Path | None = None) -> None:
        self._lock = threading.Lock()
        self._password_path = (
            Path(password_path)
            if password_path is not None
            else config.DATA_DIR / PASSWORD_FILE_NAME
        )
        self._sessions: dict[str, float] = {}
        self._failed_logins = 0
        self._locked_until = 0.0

    # -- password storage ------------------------------------------------
    @property
    def env_password(self) -> str:
        return os.environ.get(ENV_PASSWORD, "")

    @property
    def password_source(self) -> str:
        if self.env_password:
            return "environment"
        if self._read_record() is not None:
            return "file"
        return "none"

    @property
    def has_password(self) -> bool:
        return self.password_source != "none"

    def _read_record(self) -> dict[str, object] | None:
        try:
            data = json.loads(self._password_path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return None
        return data if isinstance(data, dict) else None

    def _write_record(self, record: dict[str, object]) -> None:
        self._password_path.parent.mkdir(parents=True, exist_ok=True)
        payload = json.dumps(record, sort_keys=True)
        temp = self._password_path.with_name(
            f".{self._password_path.name}.{secrets.token_hex(6)}.tmp"
        )
        try:
            fd = os.open(temp, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
            with os.fdopen(fd, "w", encoding="utf-8") as handle:
                handle.write(payload)
            os.replace(temp, self._password_path)
        finally:
            try:
                temp.unlink()
            except FileNotFoundError:
                pass

    def set_password(self, password: str, confirm: str | None = None) -> None:
        """Create or replace the stored operator password."""
        if self.env_password:
            raise PasswordError(
                "The operator password is configured by HANDOFF_PASSWORD."
            )
        if not isinstance(password, str) or not password:
            raise PasswordError("Enter a password.")
        if len(password) < PASSWORD_MIN_LENGTH:
            raise PasswordError(
                f"Use at least {PASSWORD_MIN_LENGTH} characters for the operator password."
            )
        if len(password) > PASSWORD_MAX_LENGTH:
            raise PasswordError("That password is too long.")
        if confirm is not None and password != confirm:
            raise PasswordError("The passwords do not match.")
        self._write_record(_hash_password(password))
        with self._lock:
            self._failed_logins = 0
            self._locked_until = 0.0

    def verify_password(self, password: str | None) -> bool:
        if not isinstance(password, str) or not password:
            return False
        if len(password) > PASSWORD_MAX_LENGTH:
            return False
        env = self.env_password
        if env:
            return secrets.compare_digest(password, env)
        record = self._read_record()
        if record is None:
            return False
        return _verify_hash(password, record)

    # -- sessions --------------------------------------------------------
    def login(self, password: str | None) -> str | None:
        """Verify *password* and mint a session id, or return ``None``."""
        now = time.monotonic()
        with self._lock:
            if now < self._locked_until:
                return None
        if not self.verify_password(password):
            with self._lock:
                self._failed_logins += 1
                if self._failed_logins >= LOGIN_MAX_FAILURES:
                    self._locked_until = time.monotonic() + LOGIN_LOCKOUT_SECONDS
                    self._failed_logins = 0
            return None
        with self._lock:
            self._failed_logins = 0
            self._locked_until = 0.0
            session_id = secrets.token_urlsafe(32)
            self._sessions[session_id] = now
            self._purge_locked()
            return session_id

    def login_locked(self) -> bool:
        with self._lock:
            return time.monotonic() < self._locked_until

    def login_url(self, host: str, port: int) -> str:
        hostpart = f"[{host}]" if ":" in host else host
        return f"http://{hostpart}:{port}/login"

    def validate_session(self, session_id: str | None) -> bool:
        if not session_id:
            return False
        now = time.monotonic()
        with self._lock:
            seen = self._sessions.get(session_id)
            if seen is None:
                return False
            if now - seen > SESSION_TTL_SECONDS:
                self._sessions.pop(session_id, None)
                return False
            self._sessions[session_id] = now  # sliding expiry
            return True

    def logout(self, session_id: str | None) -> None:
        if not session_id:
            return
        with self._lock:
            self._sessions.pop(session_id, None)

    def _purge_locked(self) -> None:
        now = time.monotonic()
        for stale in (
            sid
            for sid, seen in self._sessions.items()
            if now - seen > SESSION_TTL_SECONDS
        ):
            self._sessions.pop(stale, None)
