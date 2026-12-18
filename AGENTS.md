# AGENTS.md

Handoff Runner: a local Flask + SQLite app that runs ordered markdown handoffs through coding agents. Backend entrypoint is `app.py`; core logic lives in `handoff_runner/`. Two frontends coexist: the legacy vanilla JS UI (default) and an in-progress Lit rewrite in `frontend/`.

## Commands

- Run the app: `./run.sh` (options: `--no-open`, `--port 9000`, `--host 0.0.0.0`, `--allow-host`). `run.sh` sources `.venv` when it exists.
- Unit/API tests: `.venv/bin/pytest -m "not e2e"` from the repo root. CI adds `-q -n auto --dist loadscope`.
- One test: `.venv/bin/pytest tests/test_queue.py::test_name -q`.
- E2E tests: `python -m playwright install chromium`, then `.venv/bin/pytest -m e2e`. Fixtures skip instead of failing when Playwright/Chromium is absent.
- Lit frontend: `cd frontend && npm install && npm run typecheck && npm run build`. There is no lint script even though `.eslintrc.json` exists.
- Lit dev server: `./ui-dev-run.sh` (Vite on 5173, proxies `/api` and `/first-run` to Flask on 8765). Start `./run.sh` separately; the script only starts Vite.
- Containers: `docker compose up --build`. Compose publishes `127.0.0.1:8765` only; the container itself binds `0.0.0.0` behind the app's Host allowlist.

## Frontend gotchas

- The default UI is legacy: `templates/index.html` + `static/js/app.js`. The Lit app in `frontend/src/` is served only when `FRONTEND=lit` (see `handoff_runner/web/routes/pages.py`).
- `frontend/dist/` is committed build output. After changing the Lit frontend, run `npm run build` and commit `dist/`, or `FRONTEND=lit` serves stale assets.
- `docs/architecture.md` describes the backend well but its Frontend section predates the Lit migration; trust the code for the Lit side.
- `tests/test_frontend_e2e.py` has no `e2e` marker and expects a frontend server at `http://127.0.0.1:4174/` (it launches Firefox). It fails in a normal suite run unless that server is up; start one or deselect the file.

## Tests

- Run pytest from the repo root. There is no packaging/install step; the root `conftest.py` puts the repo on `sys.path`.
- `tests/conftest.py` patches `config` paths *before* importing `app`, so every test gets its own temp DB and directories. Never point tests at `./data` or `./handoffs`.
- CI: PRs run unit tests on Python 3.10 plus a fixed Playwright smoke subset; `main`/nightly run unit on 3.10 and 3.14, the full e2e suite, and Docker builds.

## Layout

- `app.py` wires Flask, blueprints, request guards, and the entrypoint. Routes are in `handoff_runner/web/routes/`; shared singletons are created in `handoff_runner/web/deps.py` and re-exported from `app.py` for tests/monkeypatching.
- `handoff_runner/` holds the core (store, runner, sandbox, backups, plugins, engines, agent loop). Extensions live in `plugins/<id>/` with a `plugin.json` manifest.
- Runtime state is gitignored: `data/` (app.db, backups, substep scratch), `handoffs/`, `models/`, `frontend/node_modules/`. Do not commit them.

## Conventions and gotchas

- Python 3.10+ is the support floor (the local `.venv` may be newer). Keep syntax compatible with 3.10.
- Every `/api/*` route and the SSE stream requires the operator session from the one-time first-run URL printed at startup; a plain `curl` gets 401. `/healthz` is the unauthenticated exception.
- The version is defined in `handoff_runner/config.py` (`VERSION`), not package metadata. `README.md` and `release-plan.md` disagree on the target version; do not bump it unless asked.
- Docs worth checking before changing behavior: `docs/architecture.md` (backend flow and data model), `docs/api.md` (endpoints/SSE), `docs/plugins.md` (extension contracts), `docs/settings.md` (safety settings).
