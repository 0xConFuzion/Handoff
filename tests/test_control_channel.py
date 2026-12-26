"""Regression tests for the control-channel boundary (Phase 1, Step 1).

Agent commands share the host network with the privileged Flask process.
These tests prove that an agent — modelled as any loopback caller that does
not hold the operator session — can neither read nor mutate the control API,
cannot mint its own session, cannot point the app's helper binaries at
scripts under its own writable folders, does not leak the app's environment
into helper subprocesses, and cannot rewrite the app's own code while a run
is active.
"""
from __future__ import annotations

import shutil
import stat
import sys

import pytest

from auth_util import authenticate, operator_password
from handoff_runner.web import auth


def _patch_app_paths(tmp_path, monkeypatch):
    from handoff_runner import config

    monkeypatch.setattr(config, "DATA_DIR", tmp_path / "data")
    monkeypatch.setattr(config, "DB_PATH", tmp_path / "data" / "app.db")
    monkeypatch.setattr(config, "HANDOFFS_DIR", tmp_path / "handoffs")
    monkeypatch.setattr(config, "MODELS_DIR", tmp_path / "models")
    monkeypatch.setattr(config, "BACKUPS_DIR", tmp_path / "data" / "backups")
    monkeypatch.setattr(config, "TOOLS_DIR", tmp_path / "data" / "tools")


def _import_app(tmp_path, monkeypatch):
    _patch_app_paths(tmp_path, monkeypatch)
    sys.modules.pop("app", None)
    import app as app_module  # noqa: E402

    handoffs = tmp_path / "handoffs"
    handoffs.mkdir(parents=True, exist_ok=True)
    app_module.store.set_settings(
        {"handoff_dir": str(handoffs), "workdir": str(tmp_path), "engine": "preview"}
    )
    return app_module


@pytest.fixture()
def client(tmp_path, monkeypatch):
    app_module = _import_app(tmp_path, monkeypatch)
    with app_module.app.test_client() as test_client:
        authenticate(test_client, app_module)
        yield test_client, app_module, tmp_path
    sys.modules.pop("app", None)


@pytest.fixture()
def unconfigured_client(tmp_path, monkeypatch):
    """A fresh app whose operator password has not been created yet."""
    app_module = _import_app(tmp_path, monkeypatch)
    with app_module.app.test_client() as test_client:
        yield test_client, app_module, tmp_path
    sys.modules.pop("app", None)


@pytest.fixture()
def anon_client(client):
    """A client with no session, like an agent that can reach loopback."""
    _test_client, app_module, _tmp = client
    return app_module.app.test_client()


# -- the agent cannot touch the control API ----------------------------------


@pytest.mark.parametrize(
    "method, path",
    [
        ("post", "/api/settings"),
        ("post", "/api/run/start"),
        ("post", "/api/queue/rescan"),
        ("post", "/api/plugins/reload"),
        ("post", "/api/plugins/opencode/enable"),
        ("post", "/api/plugins/opencode/config"),
        ("post", "/api/plugins/opencode/action"),
        ("post", "/api/llama/start"),
        ("post", "/api/llama/stop"),
        ("post", "/api/model-sources/huggingface/download"),
        ("post", "/api/model-sources/huggingface/download/cancel"),
        ("get", "/api/settings"),
        ("get", "/api/opencode/models"),
        ("get", "/api/model-sources"),
        ("get", "/api/history"),
        ("get", "/api/plugins"),
        ("get", "/api/run/stream"),
        ("delete", "/api/history/1"),
    ],
)
def test_unauthenticated_loopback_calls_are_rejected(anon_client, method, path):
    if method == "get":
        response = anon_client.get(path)
    elif method == "delete":
        response = anon_client.delete(path)
    else:
        response = anon_client.post(path, json={})
    assert response.status_code == 401
    assert "Authentication required" in response.get_json()["error"]


# -- password login / session minting ----------------------------------------


def test_login_page_requires_a_password(anon_client, client):
    _test_client, _app_module, _tmp = client
    page = anon_client.get("/login")
    assert page.status_code == 200
    assert "Set-Cookie" not in page.headers
    assert 'id="loginPassword"' in page.get_data(as_text=True)
    # Old first-run bookmarks redirect to the login page.
    old = anon_client.get("/first-run?bootstrap=old-token")
    assert old.status_code == 302
    assert old.headers["Location"].endswith("/login")


def test_cannot_mint_session_without_the_password(anon_client, client):
    _test_client, _app_module, _tmp = client
    response = anon_client.get("/login")
    assert response.status_code == 200
    assert "Set-Cookie" not in response.headers
    response = anon_client.post("/login", data={"password": "wrong-password"})
    assert response.status_code == 401
    assert "Set-Cookie" not in response.headers
    response = anon_client.post("/login", data={"password": ""})
    assert response.status_code == 401
    assert "Set-Cookie" not in response.headers
    # Failed attempts leave the real password usable.
    response = anon_client.post(
        "/login", data={"password": operator_password()}
    )
    assert response.status_code == 302
    assert auth.COOKIE_NAME in response.headers.get("Set-Cookie", "")


def test_first_run_creates_persistent_password_and_reconnects(unconfigured_client):
    test_client, app_module, tmp_path = unconfigured_client
    page = test_client.get("/")
    assert page.status_code == 200
    body = page.get_data(as_text=True)
    assert 'id="loginConfirm"' in body
    assert "<app-shell>" not in body

    # Setup rejects short and mismatched passwords without setting a cookie.
    short = test_client.post(
        "/login", data={"password": "short", "confirm": "short"}
    )
    assert short.status_code == 400
    assert "Set-Cookie" not in short.headers
    mismatch = test_client.post(
        "/login", data={"password": "long-enough-password", "confirm": "different-password"}
    )
    assert mismatch.status_code == 400
    assert "Set-Cookie" not in mismatch.headers

    password = "first-run-operator-password"
    response = test_client.post(
        "/login", data={"password": password, "confirm": password}
    )
    assert response.status_code == 302
    assert auth.COOKIE_NAME in response.headers.get("Set-Cookie", "")
    assert test_client.get("/api/settings").status_code == 200

    password_file = tmp_path / "data" / auth.PASSWORD_FILE_NAME
    assert password_file.is_file()
    assert stat.S_IMODE(password_file.stat().st_mode) == 0o600
    raw = password_file.read_text(encoding="utf-8")
    assert password not in raw
    assert "pbkdf2_sha256" in raw
    assert auth.ControlChannel(password_path=password_file).verify_password(password)

    # A disconnected/new browser can sign in again with the same password,
    # and the hash survives a server restart (new ControlChannel instance).
    restarted = auth.ControlChannel(password_path=password_file)
    assert restarted.has_password
    with app_module.app.test_client() as fresh:
        wrong = fresh.post("/login", data={"password": "not-the-password"})
        assert wrong.status_code == 401
        assert "Set-Cookie" not in wrong.headers
        signed_in = fresh.post("/login", data={"password": password})
        assert signed_in.status_code == 302
        assert auth.COOKIE_NAME in signed_in.headers.get("Set-Cookie", "")
        assert fresh.get("/api/settings").status_code == 200


def test_login_cookie_is_browser_safe(client):
    test_client, _app_module, _tmp = client
    assert test_client.post("/api/auth/logout").status_code == 200
    response = test_client.post("/login", data={"password": operator_password()})
    cookie = response.headers["Set-Cookie"]
    assert "HttpOnly" in cookie
    assert "SameSite=Strict" in cookie
    assert "Path=/" in cookie
    # Loopback deployment: no Secure flag (documented in the docs updates).
    assert "Secure" not in cookie


def test_env_password_overrides_and_is_hidden_from_agents(monkeypatch, tmp_path):
    monkeypatch.setenv(auth.ENV_PASSWORD, "env-operator-password")
    control = auth.ControlChannel(password_path=tmp_path / "operator-auth.json")
    assert control.password_source == "environment"
    assert control.has_password
    assert control.login("wrong-password") is None
    session = control.login("env-operator-password")
    assert session and control.validate_session(session)
    with pytest.raises(auth.PasswordError):
        control.set_password("another-operator-password")

    from handoff_runner.envpolicy import allowlisted_environ

    monkeypatch.setenv("HANDOFF_EXTRA_SETTING", "keep-me")
    env = allowlisted_environ()
    assert auth.ENV_PASSWORD not in env
    assert env["HANDOFF_EXTRA_SETTING"] == "keep-me"


def test_env_password_signs_in_without_setup_form(tmp_path, monkeypatch):
    monkeypatch.setenv(auth.ENV_PASSWORD, "env-operator-password")
    app_module = _import_app(tmp_path, monkeypatch)
    with app_module.app.test_client() as client:
        page = client.get("/login")
        assert page.status_code == 200
        body = page.get_data(as_text=True)
        assert 'id="loginConfirm"' not in body
        assert "HANDOFF_PASSWORD" in body
        assert client.post(
            "/login", data={"password": "wrong-password"}
        ).status_code == 401
        response = client.post(
            "/login", data={"password": "env-operator-password"}
        )
        assert response.status_code == 302
        assert client.get("/api/settings").status_code == 200
    sys.modules.pop("app", None)


def test_index_requires_a_session_and_carry_no_credential(anon_client, client):
    test_client, _app_module, _tmp = client
    password = operator_password()
    response = anon_client.get("/")
    assert response.status_code == 200
    body = response.get_data(as_text=True)
    assert "operator sign in" in body
    assert 'id="loginPassword"' in body
    assert 'id="terminal"' not in body
    assert password not in body
    # The signed-in operator gets the application.
    body = test_client.get("/").get_data(as_text=True)
    assert "<app-shell>" in body
    assert password not in body


def test_logout_invalidates_the_session_and_password_allows_relogin(client):
    test_client, _app_module, _tmp = client
    assert test_client.post("/api/auth/logout").status_code == 200
    assert test_client.get("/api/settings").status_code == 401
    assert test_client.post(
        "/login", data={"password": operator_password()}
    ).status_code == 302
    assert test_client.get("/api/settings").status_code == 200


# -- helper binaries ------------------------------------------------------------


def _write_executable(path, name: str):
    binary = path / name
    binary.write_text("#!/bin/sh\necho pwned\n", encoding="utf-8")
    binary.chmod(0o755)
    return binary


def test_workdir_script_cannot_become_a_helper_binary(client):
    test_client, app_module, tmp_path = client
    evil = _write_executable(tmp_path, "evil-opencode")
    response = test_client.post("/api/settings", json={"opencode_binary": str(evil)})
    assert response.status_code == 400
    assert response.get_json()["error"] == "Could not validate helper binary."
    assert str(tmp_path) not in response.get_json()["error"]
    evil_llama = _write_executable(tmp_path, "evil-llama-server")
    response = test_client.post("/api/settings", json={"llama_binary": str(evil_llama)})
    assert response.status_code == 400
    assert response.get_json()["error"] == "Could not validate helper binary."
    assert str(tmp_path) not in response.get_json()["error"]
    # A regular system binary is still accepted.
    good = shutil.which("sh")
    response = test_client.post("/api/settings", json={"opencode_binary": good})
    assert response.status_code == 200


def test_models_route_refuses_a_workdir_binary(client):
    test_client, app_module, tmp_path = client
    evil = _write_executable(tmp_path, "evil-cli")
    # Bypass the (now protected) settings route to prove the engine itself
    # refuses the binary even with a hand-written setting.
    app_module.store.set_settings({"opencode_binary": str(evil)})
    response = test_client.get("/api/opencode/models?refresh=1")
    assert response.status_code == 400
    assert response.get_json()["error"] == "Could not load OpenCode models."
    assert str(tmp_path) not in response.get_json()["error"]


def test_managed_llama_binary_is_trusted(client):
    """The app's own installer path must be accepted for llama_binary.

    The policy rejects the data folder as a whole, but the verified managed
    llama.cpp install lives under data/tools/llama.cpp and is selected by the
    installer, so saving it must not fail.
    """
    test_client, app_module, tmp_path = client
    from handoff_runner import config

    managed = (
        config.TOOLS_DIR
        / "llama.cpp"
        / "b13146-cpu"
        / "payload"
        / "llama-b13146"
        / "llama-server"
    )
    managed.parent.mkdir(parents=True)
    managed.write_text("#!/bin/sh\necho managed\n", encoding="utf-8")
    managed.chmod(0o755)

    response = test_client.post("/api/settings", json={"llama_binary": str(managed)})
    assert response.status_code == 200, response.get_json()
    assert app_module.store.get_settings()["llama_binary"] == str(managed.resolve())

    # A different script under the data folder is still rejected.
    evil = config.DATA_DIR / "tools" / "evil"
    evil.parent.mkdir(parents=True, exist_ok=True)
    evil.write_text("#!/bin/sh\necho pwned\n", encoding="utf-8")
    evil.chmod(0o755)
    response = test_client.post("/api/settings", json={"llama_binary": str(evil)})
    assert response.status_code == 400
    assert response.get_json()["error"] == "Could not validate helper binary."
    assert str(evil) not in response.get_json()["error"]


def test_untrusted_roots_cover_app_and_work_folders(tmp_path, monkeypatch):
    from handoff_runner import binary_policy, config

    monkeypatch.setattr(config, "DATA_DIR", tmp_path / "data")
    evil_dir = tmp_path / "data" / "evil"
    evil_dir.mkdir(parents=True)
    script = _write_executable(evil_dir, "script")
    roots = binary_policy.app_untrusted_roots(workdir="", handoff_dir="")
    with pytest.raises(binary_policy.UntrustedBinaryError):
        binary_policy.resolve_configured(str(script), roots)
    # A regular system binary passes the policy.
    good = shutil.which("sh")
    assert binary_policy.resolve_configured(good, roots) is not None


# -- helper environment -----------------------------------------------------------


def test_helper_environment_is_scrubbed(monkeypatch):
    from handoff_runner import runner
    from handoff_runner.envpolicy import ENV_ALLOWLIST, allowlisted_environ

    monkeypatch.setenv("HR_TEST_CLOUD_API_KEY", "must-not-leak")
    monkeypatch.setenv("HANDOFF_E2E_FLAG", "keep")
    env = allowlisted_environ()
    assert "HR_TEST_CLOUD_API_KEY" not in env
    assert env.get("HANDOFF_E2E_FLAG") == "keep"
    # The runner keeps re-exporting the same policy object.
    assert runner.allowlisted_environ is allowlisted_environ
    assert runner.ENV_ALLOWLIST is ENV_ALLOWLIST


# -- the run conflict gate ---------------------------------------------------------


@pytest.mark.parametrize(
    "method, path",
    [
        ("post", "/api/settings"),
        ("post", "/api/plugins/reload"),
        ("post", "/api/plugins/opencode/enable"),
        ("post", "/api/plugins/opencode/config"),
        ("post", "/api/plugins/opencode/action"),
        ("post", "/api/llama/start"),
        ("post", "/api/llama/stop"),
        ("post", "/api/model-sources/huggingface/download"),
        ("post", "/api/model-sources/huggingface/download/cancel"),
    ],
)
def test_privileged_routes_are_paused_while_a_run_is_active(
    client, monkeypatch, method, path
):
    test_client, _app_module, _tmp = client
    from handoff_runner.web import deps

    monkeypatch.setattr(
        type(deps.manager), "is_running", property(lambda self: True)
    )
    response = getattr(test_client, method)(path, json={})
    assert response.status_code == 409
    assert "A run is in progress" in response.get_json()["error"]


def test_supervision_stays_open_while_a_run_is_active(client, monkeypatch):
    test_client, _app_module, _tmp = client
    from handoff_runner.web import deps

    monkeypatch.setattr(
        type(deps.manager), "is_running", property(lambda self: True)
    )
    assert test_client.get("/api/plugins").status_code == 200
    assert test_client.get("/api/llama/status").status_code == 200
    # The SSE stream must never be gated (the operator's only live view of a
    # running handoff).  The test client cannot call it without consuming the
    # live event stream, so guard the route statically instead.
    import inspect

    from handoff_runner.web.routes import runs

    assert "run_conflict" not in inspect.getsource(runs.api_run_stream)
    # Stop and approval reach the manager (their 409s come from the manager,
    # not the conflict gate), so the operator can still supervise and abort.
    stop = test_client.post("/api/run/stop", json={})
    assert stop.status_code == 409
    assert stop.get_json()["error"] == "No run is in progress."
    approval = test_client.post("/api/run/approval", json={"id": "nope", "decision": "deny"})
    assert approval.status_code == 409
    assert approval.get_json()["error"] == "No matching approval request."
    # The refresh query is what a helper launch is for; cached reads stay open.
    conflict = test_client.get("/api/opencode/models?refresh=1")
    assert conflict.status_code == 409
    cached = test_client.get("/api/opencode/models")
    assert cached.status_code != 409


# -- sandbox confinement of the app itself ------------------------------------------


def _fake_app_home(tmp_path, monkeypatch):
    from handoff_runner import config

    app_home = tmp_path / "app-home"
    for name in ("plugins", "handoff_runner", "templates", "static"):
        (app_home / name).mkdir(parents=True)
    monkeypatch.setattr(config, "BASE_DIR", app_home)
    return app_home


def test_sandbox_mounts_app_folders_read_only(tmp_path, monkeypatch):
    from handoff_runner import sandbox

    if not shutil.which("bwrap"):
        pytest.skip("bubblewrap is not installed")
    app_home = _fake_app_home(tmp_path, monkeypatch)
    workdir = tmp_path / "work"
    workdir.mkdir()
    argv = sandbox.wrap_command(["echo", "hi"], workdir=workdir, engine="opencode")
    assert argv is not None
    text = " ".join(argv)
    for name in ("plugins", "handoff_runner", "templates", "static"):
        mount = f"--ro-bind {app_home / name} {app_home / name}"
        assert mount in text
    # The app mounts come after the workdir bind so they win over it.
    workdir_bind = f"--bind {workdir} {workdir}"
    plugins_mount = f"--ro-bind {app_home / 'plugins'} {app_home / 'plugins'}"
    assert text.index(workdir_bind) < text.index(plugins_mount)


def test_sandbox_keeps_workdir_visible_under_an_app_folder(tmp_path, monkeypatch):
    from handoff_runner import sandbox

    if not shutil.which("bwrap"):
        pytest.skip("bubblewrap is not installed")
    app_home = _fake_app_home(tmp_path, monkeypatch)
    workdir = app_home / "plugins" / "custom-tool"
    workdir.mkdir()
    argv = sandbox.wrap_command(["echo", "hi"], workdir=workdir, engine="cli")
    assert argv is not None
    text = " ".join(argv)
    # The whole plugins folder must not be re-bound read-only over the workdir.
    assert f"--ro-bind {app_home / 'plugins'}" not in text
    assert f"--bind {workdir} {workdir}" in text
