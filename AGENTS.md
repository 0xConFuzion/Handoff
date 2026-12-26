# AGENTS.md

Handoff Runner: a local Flask + SQLite app that runs ordered markdown handoffs through coding agents. Backend entrypoint is `app.py`; core logic lives in `handoff_runner/`. The UI is a Lit + TypeScript app in `frontend/`; Flask serves the committed `frontend/dist/` build.

## Commands

- Run the app: `./run.sh` (options: `--no-open`, `--port 9000`, `--host 0.0.0.0`, `--allow-host`). `run.sh` sources `.venv` when it exists.
- Unit/API tests: `.venv/bin/pytest -m "not e2e"` from the repo root. CI adds `-q -n auto --dist loadscope`.
- One test: `.venv/bin/pytest tests/test_queue.py::test_name -q`.
- Lint (Python): `.venv/bin/ruff check .` — rules in `ruff.toml` (pyflakes + isort only); CI runs it in the unit job.
- E2E tests: `python -m playwright install chromium`, then `.venv/bin/pytest -m e2e`. Fixtures skip instead of failing when Playwright/Chromium is absent.
- Lit frontend: `cd frontend && npm install && npm run typecheck && npm run build`. No frontend lint/format gate is configured; strict typecheck is the gate.
- Lit dev server: `./ui-dev-run.sh` (Vite on 5173, proxies `/api`, `/login`, and `/first-run` to Flask on 8765). Start `./run.sh` separately; the script only starts Vite.
- Containers: `docker compose up --build`. Compose publishes `127.0.0.1:8765` only; the container itself binds `0.0.0.0` behind the app's Host allowlist.

## Frontend gotchas

- The Lit app in `frontend/src/` is the only UI. Flask serves `frontend/dist/` via `handoff_runner/web/routes/pages.py`; there is no legacy `templates/index.html` or `static/js/app.js` UI anymore.
- `frontend/dist/` is committed build output. After changing the Lit frontend, run `npm run typecheck && npm run build` and commit `dist/`.
- Lit Playwright tests: `tests/test_e2e_lit_smoke.py` is the CI smoke suite; focused specs cover workspace import/restore, runner/history/approval, models/layout/theme, and settings panels. All use the shared fixtures in `tests/conftest.py` and the legacy `tests/test_e2e_workspace.py`/`tests/test_e2e_settings_schema.py` files are gone.

## Tests

- Run pytest from the repo root. There is no packaging/install step; the root `conftest.py` puts the repo on `sys.path`.
- `tests/conftest.py` patches `config` paths *before* importing `app`, so every test gets its own temp DB and directories. Never point tests at `./data` or `./handoffs`.
- CI: PRs run unit tests on Python 3.10, the Lit frontend typecheck/build plus committed-`dist/` check, and the Lit Playwright suites; `main`/nightly run unit on 3.10 and 3.14, the full e2e suite (Lit + containers), and Docker builds.

## Layout

- `app.py` wires Flask, blueprints, request guards, and the entrypoint. Routes are in `handoff_runner/web/routes/`; shared singletons are created in `handoff_runner/web/deps.py` and re-exported from `app.py` for tests/monkeypatching.
- `handoff_runner/` holds the core (store, runner, sandbox, backups, plugins, engines, agent loop). Extensions live in `plugins/<id>/` with a `plugin.json` manifest.
- Runtime state is gitignored: `data/` (app.db, operator-auth.json, backups, substep scratch), `handoffs/`, `models/`, `frontend/node_modules/`. Do not commit them.

## Conventions and gotchas

- Python 3.10+ is the support floor (the local `.venv` may be newer). Keep syntax compatible with 3.10.
- Every `/api/*` route and the SSE stream requires an operator session from `/login` (password hash in `data/operator-auth.json`, or `HANDOFF_PASSWORD`); a plain `curl` gets 401. `/healthz` is the unauthenticated exception.
- The version is defined in `handoff_runner/config.py` (`VERSION`), not package metadata. Keep `frontend/package.json` and `README.md` in sync (CI checks); do not bump it unless asked.
- Docs worth checking before changing behavior: `docs/architecture.md` (backend flow and data model), `docs/api.md` (endpoints/SSE), `docs/plugins.md` (extension contracts), `docs/settings.md` (safety settings).
