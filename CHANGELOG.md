# Changelog

Notable changes to Handoff Runner. Releases are tagged in git
(`0.1.0.alpha`, `v0.1.1-alpha`, `v0.1.2-alpha`); the current version
source of truth is `VERSION` in `handoff_runner/config.py`.

## Unreleased

### Added

- Lazy-loaded frontend panels: the initial bundle drops from ~516 KB
  to a ~94 KB app shell, with per-tab chunks loaded on first use.
  Panel-load failures now surface a toast and abort navigation
  cleanly instead of failing silently.
- Immutable `Cache-Control` for fingerprinted frontend assets (the
  HTML shell revalidates, so new builds are picked up immediately).
- Ruff lint gate in CI (pyflakes, isort, bugbear, blind-except,
  unused-suppression checks), a version-consistency check across
  `config.py` / `package.json` / README, and npm coverage in
  Dependabot.
- Completed API reference in `docs/api.md` (downloads, plugin test
  probe, background-task endpoints, workspace import, model-profile
  writes, plus the missing SSE event rows).

### Changed

- Internal restructuring with no behaviour change: `RunManager`,
  `Store`, and `ToolExecutor` split into focused modules/mixins;
  settings and queue panels split into per-section components;
  duplicated helpers consolidated (truthiness, slugs, byte
  formatting, GGUF source logic, frontend toast/prefs/icons).
- Docker image Python dependencies are single-sourced from
  `requirements.txt` instead of inline pins.

### Fixed

- Undefined `logger` in the llama.cpp installer worker's generic
  error handler, which would have masked unexpected install
  failures with a `NameError`.
- Model-profile writes are now atomic (temp file + rename), so
  concurrent readers never observe a partial profile file.

### Removed

- Dead stub components and scaffolding (`settings-section` TODO,
  empty modal/base components — since reimplemented for real —
  plus unused `top-bar`, `segmented-nav`, and `history-card`), the
  non-functional ESLint/Prettier configs, and stale docs notes.
