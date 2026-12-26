# Lit UI API parity notes

## Route audit vs `0xConFuzion/Handoff` `main`

All 80 HTTP routes exposed by upstream `handoff_runner/web/routes/` are present
in the Lit UI branch. The branch also adds 12 Lit-specific routes:

- `/api/runners` and `/api/runners/<id>` CRUD
- `/api/diagnostics/summary`, `/api/diagnostics/events`,
  `/api/diagnostics/reset`, `/api/diagnostics/export`
- `GET /api/queue` (runner-scoped queue payload)
- `POST /api/llama/preview`
- `GET /<path:filename>` (serves the committed Lit `frontend/dist` bundle)

## Upstream API routes not yet wired in the Lit UI

These backend endpoints exist, but the Lit UI currently only uses a related or
partial path. Planned follow-ups:

1. **Per-handoff and per-step model overrides + structural step editing — implemented**
   - Endpoints: `POST /api/queue/model`, `POST /api/queue/step-model`,
     `PATCH /api/queue/files/<filename>` (including `replace_step_models`).
   - Lit maps queue model/step-model fields, provides inline handoff and
     per-step model overrides in the row's Tasks & models panel, and a full
     Edit handoff modal for markdown, run mode, parser, enabled, handoff model,
     and step models with key migration on content reparse.
   - The Edit handoff modal also supports document-safe structural step editing:
     add a custom step (with optional body and insertion point), reorder steps,
     and delete steps by rewriting task blocks in the markdown source and
     reparsing. Step-model overrides migrate with the resulting step keys.
   - Executable step actions are implemented with a real parser/runner contract:
     `[action:backup]`, `[action:agent]` (engine/model switch for following
     steps), and `[action:command]` (approved, sandboxed custom command).
     The Edit handoff modal's **Add step or action** form writes them into
     markdown and the Runner/History show action children.
2. **Download polling fallback — implemented**
   - Endpoint: `GET /api/model-sources/<id>/download/status` via
     `api.getModelDownloadStatus`.
   - SSE stays primary. On SSE reconnect/disconnect and when returning from a
     hidden tab, the Models store reconciles `/api/downloads` manifests and
     polls the active download status once per second until it reaches a
     terminal state, with stale-response protection against late SSE updates.
3. **Runner task-list fallback — implemented**
   - Endpoint: `GET /api/runs/<id>/tasks` via `api.getRunTasks(runId)`.
   - The Runner tab refreshes the task list from that endpoint after loading
     its snapshot, and the Runner store refreshes it again after an SSE
     reconnect so background tasks are recoverable without a new snapshot.
4. **Dedicated Performance history/models/series — implemented**
   - Endpoints: `GET /api/performance/series`, `/history`, `/models`, plus
     `GET /api/performance/summary?light=1` for the core stats/status/health.
   - The Performance panel loads trends, run history, and model aggregates from
     their dedicated endpoints with independent range selectors (trend window,
     run-history days, model days). Polling refreshes the light summary, trends,
     and llama status; run history/model aggregates refresh every third poll,
     on manual refresh/reset, and when returning to the tab, avoiding a full
     summary fetch on every refresh.
5. **Session logout control — implemented**
   - Endpoint: `POST /api/auth/logout` via `api.logout()`.
   - The sidebar footer **Session** menu has **Log out**, which revokes the
     server session, disconnects SSE, clears the client queue/runner/history/
     models/runners/settings stores (and the saved active-runner key), then
     navigates to the `/login` password sign-in page.
6. **Sandbox & limits settings parity — implemented**
   - Added the **Sandbox & limits** Settings category (`#settings/sandbox`)
     covering `sandbox_runs`, `sandbox_unshare_net`, `sandbox_unshare_pid`,
     `sandbox_memory_limit_mb`, `sandbox_max_file_size_mb`,
     `sandbox_cpu_seconds`, `sandbox_max_procs`, `sandbox_max_open_files`,
     and `sandbox_tmpfs_size_mb` (plus `per_file_timeout`, moved from
     Workspace). The panel shows bubblewrap/prlimit availability notes and
     retires the old duplicate confinement control from Workspace.
   - Settings panel deep-link section changes now stay in sync when the
     route hash changes while the panel is mounted.
7. **Browser E2E coverage port — implemented**
   - Deleted the remaining legacy `tests/test_e2e_workspace.py` and the
     redundant `tests/test_e2e_settings_schema.py` duplicate (the schema is
     covered by `tests/test_settings_schema.py`).
   - Lit Playwright coverage now spans focused specs:
     - `tests/test_e2e_lit_smoke.py` — shell/navigation, deep links, queue
       step editing and model overrides, executable actions, models download
       polling fallback, runner task fallback, ranged performance endpoints,
       logout, and Sandbox & limits settings (CI PR smoke set).
     - `tests/test_e2e_lit_workspace.py` — repository import/restore round trip
       through Lit Settings and confirmation dialog.
     - `tests/test_e2e_lit_runner_history.py` — real CLI streaming/cancel,
       tool approval allow flow, and History detail lazy logs.
     - `tests/test_e2e_lit_models_layout.py` — local model selection, mocked
       source browse/detail, 390px overflow checks across every tab and
       Settings section (including open plugin config/backups and the
       New-handoff dialog), and theme persistence.
     - `tests/test_e2e_lit_settings_panels.py` — backups browser selection and
       deletion, plugin workflow toggle persistence, inline Hugging Face
       token configuration, and model profile save/update/reload/delete.
