# Lit Migration Status

## Phase 0 – Scaffold
- [x] Vite + Lit + TS setup
- [x] tokens.css + global.css (minimal safe)
- [x] app-shell with topbar/segmented nav + shared styles
- [x] FRONTEND env switch wired
- [x] Build passes: ✓ 39 modules transformed
- [x] ESLint + Prettier config added for maintainability
- [x] Fixed vite outDir to dist, index.html theme-init inline, build artifacts correct

## Phase 1 – Settings slice
- [x] settings-panel.ts dynamic schema rendering
- [x] settings-state stub
- [x] settings-section stub
- [x] Save / dirty guard wired
- [x] API integration fixed: schema + settings fetch, options mapping, type normalization

## Phase 2 – Queue slice
- [x] queue-panel.ts fetch render
- [x] queue-row stub

## Phase 3 – Runner slice
- [x] runner-panel.ts fetch render
- [x] terminal-view.ts imperative SSE with RAF batching
- [x] Terminal stream endpoint corrected to /api/run/stream, terminal embedded in runner panel

## Phase 4 – History slice
- [x] history-panel.ts fetch render
- [x] history-card stub

## Phase 5 – Models slice
- [x] models-panel.ts fetch render
- [x] model-card stub

## Phase 6 – Cutover
- [x] FRONTEND env switch functional
- [ ] Flip default FRONTEND=lit – pending final verification
- [ ] Remove legacy assets – pending final verification

Next: continue incremental porting.
