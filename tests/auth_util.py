"""Shared test helper for the control-channel authentication gate.

The real app issues operator sessions exactly one way: the operator opens
the one-time first-run URL printed at startup and presses Sign in.  Merely
opening the URL never consumes the token (prefetchers and double-opens
must not burn the single use); only the explicit POST exchanges it.
Test fixtures mint a session the same way.  The Werkzeug test client
persists the resulting cookie, so one call authenticates the client for
its whole lifetime.
"""
from __future__ import annotations

from handoff_runner.web import auth  # noqa: F401  (re-exported for callers)


def authenticate(client, app_module) -> None:
    """Exchange the one-time bootstrap token so *client* holds a session."""
    control = app_module.control
    page = client.get(f"/first-run?{control.bootstrap_query()}")
    assert page.status_code == 200, (
        f"first-run page failed: {page.status_code} "
        f"{getattr(page, 'data', b'')[:200]!r}"
    )
    response = client.post(
        "/first-run", data={"bootstrap": control.bootstrap_token}
    )
    assert response.status_code == 302, (
        f"bootstrap exchange failed: {response.status_code} "
        f"{getattr(response, 'data', b'')[:200]!r}"
    )
