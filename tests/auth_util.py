"""Shared test helper for the operator password authentication gate.

The real app signs in with the operator password: the first POST sets the
password in the temp data folder, later POSTs verify it and mint a session
cookie.  Test fixtures use the same path so route tests exercise the real
login handler.  The Werkzeug test client persists the resulting cookie, so
one call authenticates the client for its whole lifetime.
"""
from __future__ import annotations

import os

from handoff_runner.web import auth  # noqa: F401  (re-exported for callers)

TEST_PASSWORD = "test-operator-password"


def operator_password() -> str:
    return os.environ.get(auth.ENV_PASSWORD) or TEST_PASSWORD


def authenticate(client, app_module) -> None:
    """Sign *client* in, creating the temp test password on first use."""
    control = app_module.control
    password = operator_password()
    if control.has_password:
        response = client.post("/login", data={"password": password})
    else:
        response = client.post(
            "/login", data={"password": password, "confirm": password}
        )
    assert response.status_code == 302, (
        f"password sign-in failed: {response.status_code} "
        f"{getattr(response, 'data', b'')[:200]!r}"
    )
