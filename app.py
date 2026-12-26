"""Handoff Runner — a local web app for running markdown handoffs in order."""
from __future__ import annotations

import argparse
import atexit
import secrets
import threading
import webbrowser

from flask import Flask, g
from flask_compress import Compress

from handoff_runner import config
from handoff_runner.web import auth, deployment, deps
from handoff_runner.web.constants import MAX_REQUEST_BYTES
from handoff_runner.web.helpers import raw_settings, resolve_dir

from handoff_runner.web.routes import (
    backups,
    diagnostics,
    files,
    history,
    importers,
    installer,
    model_profiles,
    model_sources,
    models,
    pages,
    performance,
    plugins,
    queue,
    runners,
    runs,
    settings,
    system,
    workspace,
)

BLUEPRINTS = (
    pages,
    performance,
    system,
    files,
    queue,
    runners,
    runs,
    history,
    settings,
    plugins,
    importers,
    model_sources,
    models,
    installer,
    backups,
    diagnostics,
    model_profiles,
    workspace,
)


def _create_app() -> Flask:
    from werkzeug.routing import PathConverter

    class _LitPathConverter(PathConverter):
        # Serve committed Lit assets from the root catch-all, but never let
        # it intercept /api/ paths: unknown API routes/methods must stay 404/405
        # JSON responses instead of static-file lookups.
        regex = r"(?!api(?:/|$)).+"

    application = Flask(__name__)
    application.url_map.converters["litpath"] = _LitPathConverter
    application.json.sort_keys = False
    application.config["MAX_CONTENT_LENGTH"] = MAX_REQUEST_BYTES
    Compress(application)
    for module in BLUEPRINTS:
        application.register_blueprint(module.bp)
    
    # Add helper function to Jinja2 context so it's available in templates
    from handoff_runner.web import helpers
    @application.context_processor
    def inject_helpers():
        from flask import g as _g
        return dict(
            csp_nonce=getattr(_g, "csp_nonce", ""),
        )
    
    @application.before_request
    def _assign_csp_nonce():
        # Per-request nonce for the CSP script-src allowlist (SEC-5).
        # External theme/app scripts carry this nonce so a static
        # ``script-src 'self'`` plus nonce blocks injected inline scripts.
        g.csp_nonce = secrets.token_urlsafe(16)

    return application


deps.initialize()
atexit.register(deps.shutdown)

# Re-export the singletons so tests, fixtures, and monkeypatches can keep
# using ``app.store`` / ``app.manager`` exactly as before the split.
store = deps.store
registry = deps.registry
manager = deps.manager
model_downloads = deps.model_downloads
installer_lock = deps.installer_lock
installer_state = deps.installer_state
installer_cancel = deps.installer_cancel
workspace_lock = deps.workspace_lock
workspace_state = deps.workspace_state
workspace_cancel = deps.workspace_cancel
control = deps.control

app = _create_app()

_MUTATING_METHODS = {"POST", "PUT", "PATCH", "DELETE"}

@app.before_request
def _guard_request():
    from flask import request, jsonify
    # Host allowlist (DNS rebinding / spoofed Host).  Loopback names always
    # pass; anything else must be explicitly approved for this deployment
    # (--allow-host or HANDOFF_ALLOWED_HOSTS).  Binding 0.0.0.0/:: alone
    # never widens the set.  Bracketed IPv6 is parsed correctly.
    host, _port = deployment.parse_host_header(request.host)
    if host and not deployment.is_allowed_host(host):
        return jsonify({"error": "Forbidden host."}), 400
    # Control-channel authentication. Every /api/* route — GET, mutating, and
    # the SSE stream — requires the operator's browser session, so a coding
    # agent that can reach loopback can neither read nor mutate the app and
    # cannot mint its own session (only the operator password issues one).
    if request.path.startswith("/api/"):
        if not control.validate_session(request.cookies.get(auth.COOKIE_NAME)):
            return (
                jsonify({
                    "error": "Authentication required. Sign in at /login."
                }),
                401,
            )
    if request.method in _MUTATING_METHODS and request.path.startswith("/api/"):
        # Reject the CSRF-capable "simple" content types; JSON is required for
        # bodies, while bodyless calls (rescan, stop, cancel, ...) stay allowed.
        ct = (request.content_type or "").lower()
        if ct.startswith(("application/x-www-form-urlencoded", "multipart/form-data", "text/plain")):
            return jsonify({"error": "Expected Content-Type: application/json."}), 415
        # Session-aware CSRF protection: the Origin header must name this
        # exact deployment (scheme, host, and port), not merely a localhost
        # hostname, and must also match HANDOFF_EXPECTED_ORIGINS when that
        # variable is set. Requests without an Origin (curl, server-side
        # callers) are covered by the session requirement above.
        origin = request.headers.get("Origin")
        if origin and not deployment.origin_allowed(origin, request.is_secure, request.host):
            return jsonify({"error": "Forbidden origin."}), 403
        sec = request.headers.get("Sec-Fetch-Site")
        if sec and sec not in {"same-origin", "same-site", "none"}:
            return jsonify({"error": "Forbidden origin."}), 403
    return None

def _login_error(message: str, status: int, *, setup_mode: bool | None = None):
    from flask import jsonify, render_template, request
    if request.is_json:
        return jsonify({"error": message}), status
    if setup_mode is None:
        setup_mode = not control.has_password
    return (
        render_template(
            "login.html",
            version=config.VERSION,
            error=message,
            setup_mode=setup_mode,
            password_source=control.password_source,
        ),
        status,
    )


def _login_success(session_id: str, *, is_json: bool):
    from flask import jsonify, make_response, redirect
    response = make_response(jsonify({"ok": True}) if is_json else redirect("/"))
    response.set_cookie(
        auth.COOKIE_NAME,
        session_id,
        max_age=auth.SESSION_TTL_SECONDS,
        httponly=True,
        samesite="Strict",
        path="/",
    )
    return response


@app.get("/login")
def login_page():
    """Show the password sign-in page, or the first-run password setup form."""
    from flask import redirect, render_template, request
    if control.validate_session(request.cookies.get(auth.COOKIE_NAME)):
        return redirect("/")
    return render_template(
        "login.html",
        version=config.VERSION,
        error="",
        setup_mode=not control.has_password,
        password_source=control.password_source,
    )


@app.get("/first-run")
def first_run():
    """Keep old first-run bookmarks working; the password login replaces them."""
    from flask import redirect
    return redirect("/login", code=302)


@app.post("/login")
def login_submit():
    """Set the first operator password or sign in with an existing one."""
    from flask import request
    payload = request.get_json(silent=True) if request.is_json else None
    if isinstance(payload, dict):
        password = payload.get("password")
        confirm = payload.get("confirm")
    else:
        password = request.form.get("password")
        confirm = request.form.get("confirm")

    if not control.has_password:
        try:
            control.set_password(
                password if isinstance(password, str) else "",
                confirm if confirm is not None else password,
            )
        except auth.PasswordError as exc:
            return _login_error(str(exc), 400, setup_mode=True)
    elif control.login_locked():
        return _login_error(
            "Too many failed attempts. Wait a moment and try again.",
            429,
            setup_mode=False,
        )

    session_id = control.login(password if isinstance(password, str) else None)
    if not session_id:
        message = (
            "Could not sign in. Try again."
            if not control.has_password
            else "Incorrect password."
        )
        return _login_error(message, 401, setup_mode=not control.has_password)
    return _login_success(session_id, is_json=request.is_json)


@app.post("/api/auth/logout")
def api_auth_logout():
    from flask import make_response, jsonify, request
    control.logout(request.cookies.get(auth.COOKIE_NAME))
    response = make_response(jsonify({"ok": True}))
    response.delete_cookie(auth.COOKIE_NAME, path="/")
    return response

@app.after_request
def _security_headers(response):
    from flask import g as _g, request
    nonce = getattr(_g, "csp_nonce", "")
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault("Referrer-Policy", "no-referrer")
    response.headers.setdefault("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
    if nonce:
        csp = (
            "default-src 'self'; "
            f"script-src 'self' 'nonce-{nonce}'; "
            "style-src 'self' 'unsafe-inline'; "
            "img-src 'self' data:; font-src 'self'; connect-src 'self'; "
            "frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
        )
    else:
        csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'"
    response.headers.setdefault("Content-Security-Policy", csp)
    # strip server version
    return response

@app.errorhandler(404)
def _api_404(error):
    from flask import request, jsonify
    if request.path.startswith('/api/'):
        return jsonify({'error': 'Not found.'}), 404
    return error

@app.errorhandler(405)
def _api_405(error):
    from flask import request, jsonify
    if request.path.startswith('/api/'):
        return jsonify({'error': 'Method not allowed.'}), 405
    return error


# -- entry point ----------------------------------------------------------
def main() -> None:
    parser = argparse.ArgumentParser(description="Run markdown handoffs in order.")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--no-open", action="store_true", help="Don't open a browser.")
    parser.add_argument(
        "--allow-host",
        action="append",
        default=[],
        metavar="HOST",
        help="Approve an extra Host value (hostname or IP) for a deliberate "
             "LAN deployment. Repeatable. Alternative: HANDOFF_ALLOWED_HOSTS=host1,host2.",
    )
    args = parser.parse_args()

    deployment.configure(args.allow_host)
    # An unspecified bind address is not openable; hand the browser the
    # loopback view of the same server instead (IPv6 hosts get brackets in
    # the generated URL).
    browser_host = deployment.loopback_browser_host(args.host)
    url = f"http://{browser_host}:{args.port}"
    login_url = control.login_url(browser_host, args.port)
    print(f"\n  Handoff Runner {config.VERSION}")
    print(f"  {url}\n")
    extra_hosts = deployment.allowed_hosts() - deployment.LOOPBACK_HOSTS
    if extra_hosts:
        print(f"  LAN opt-in: extra allowed Hosts: {', '.join(sorted(extra_hosts))}")
        print("  (Every visitor still needs the operator password.)\n")
    if control.has_password:
        source = (
            "configured via HANDOFF_PASSWORD"
            if control.password_source == "environment"
            else "configured"
        )
        print(f"  Operator password: {source}")
        print(f"  Sign in: {login_url}\n")
    else:
        print("  First run: open this URL to create the operator password:")
        print(f"  {login_url}\n")
    print(f"  Handoffs: {resolve_dir(raw_settings()['handoff_dir'])}")
    print(f"  Engine:   {raw_settings()['engine']}\n")

    if not args.no_open:
        threading.Timer(1.0, lambda: webbrowser.open(login_url)).start()

    try:
        app.run(
            host=args.host,
            port=args.port,
            debug=False,
            use_reloader=False,
            threaded=True,
        )
    finally:
        deps.shutdown()


if __name__ == "__main__":
    main()
