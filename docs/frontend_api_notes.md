# Frontend API Wiring Notes

## Existing endpoints already used
- GET /api/state
- GET /api/settings
- GET /api/settings/schema
- POST /api/settings
- GET /api/history?limit=100
- GET /api/models
- GET /api/performance/summary etc.

## Settings panel wiring needed

### Execution engine
Uses `settings.engine` from `/api/settings`. No new endpoint.

### Workspace & safety
Fields:
- `handoff_dir`, `workdir`, `workspace_root` -> settings
- `repo_url`, `repo_branch` -> settings? No dedicated endpoint. Legacy UI uses settings keys `repo_url` / `repo_branch`? Check settings schema.
- `per_file_timeout`, `stop_on_failure`, `plan_then_code` -> settings
No new endpoint, but import repository action needs:
- POST /api/importers/<id>/fetch  (already exists)
- POST /api/importers/<id>/add   (already exists)

### Data & backups
- `history_retention_runs` -> settings
- `llama_log_history`, `llama_log_max_lines` -> settings
- backup toggles `backup_before_run`, `backup_per_substep` -> settings
- retention policy `backup_retention_mode`, `max_backups`, `backup_retention_days` -> settings
- UI also needs backup list for Data & backups card: GET /api/backups

### Performance
Settings fields:
- `perf_enabled`, `perf_sample_seconds`, `perf_history_days`, `perf_max_mb`, `perfTrackAi` etc -> settings
Live data:
- GET /api/performance/summary
- GET /api/performance/series
- GET /api/performance/history
- GET /api/performance/models
- POST /api/performance/reset

### Plugins
New wiring needed:
- GET /api/plugins -> list providers/importers/workflows/tool sources/services with enabled/healthy state
- POST /api/plugins/reload -> reload plugins
- POST /api/plugins/<id>/enable -> enable/disable
- POST /api/plugins/<id>/config -> save config
- GET /api/plugins/<id>/config schema from plugin descriptor
UI currently shows static placeholders. Needs dynamic list rendering.

### System
- GET /api/system -> version, paths, sandbox, backups totals
- GET /api/state already includes paths, but system endpoint is dedicated
- Refresh button -> re-fetch GET /api/system

## Potential new endpoints to add
None strictly required; all data exists. However for better UX:
- GET /api/settings/ui-groups -> grouped settings by section to avoid client-side mapping of schema
- GET /api/plugins/<id> -> individual plugin details
- POST /api/workspace/import-repo -> wrapper that does fetch + add? Could keep client side.

## Documentation to update
- docs/api.md already covers /api/plugins, /api/system, /api/backups, /api/performance
- Add frontend mapping table in docs/frontend.md

## Next implementation steps
1. Extend `api` service with:
   - `getPlugins()`
   - `reloadPlugins()`
   - `enablePlugin(id, enabled)`
   - `getSystem()`
   - `getBackups()`
2. Refactor settings-panel to render from `schema` instead of static state, using `api.getSettings()` values.
3. Wire Plugins card to dynamic list with enable/reload actions.
4. Wire System card to GET /api/system.
