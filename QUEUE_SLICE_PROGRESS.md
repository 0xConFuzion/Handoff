# Queue Slice – Front-end Rewrite Progress

**Repo:** `handoffrunner-newfront end`  
**Path:** `frontend/src/components/queue-panel.ts`, `frontend/src/components/queue-row.ts`, `frontend/src/state/queue-state.ts`  
**Status reference:** `MIGRATION_STATUS.md` Phase 2 – Queue slice

## Current state
- [x] `queue-panel.ts` fetch render implemented
  - `api.getQueue()` + `api.getFileSteps()` enrichment
  - Section/step grouping, excerpt lines
  - Inline drag-drop reorder
- [x] `queue-row` stub exists
- [x] `queue-state.ts` minimal stub `{ files: [] }`
- [ ] Full UX parity with `docs/queue-and-runs.md`

## Steps to go from stub to working Queue page

### 1. Component split & data flow
- [x] Make `queue-row` a real Lit component with props: `file`, `index`, `total`, `isRunning`
- [x] Move per-file rendering out of `queue-panel.renderTree` into `queue-row`
- [x] Replace local `@state() files` with shared reactive store via `queue-state.ts`
- [x] Ensure panel subscribes to store for reorder/enable updates

### 2. API wiring for mutations
- [x] `api.reorderQueue(newOrder)` on drop / up-down
- [x] `api.setFileEnabled(filename, enabled)` for pause switch
- [x] `api.deleteFile(filename)` for row delete
- [x] `api.runFile(filename)` for row Run button
- [x] Disable actions while a run is active

### 3. Row UI – core controls
- [x] Title, drag handle, up/down buttons
- [x] Keyboard `Alt+↑/↓` handler
- [x] Enable/pause switch with dimmed styling + `Paused` badge
- [x] Badges: Ran/Failed/Stopped with relative time, Changed, GitHub RO, Steps
- [x] Spark button to toggle Steps mode
- [x] Chevron to preview detected tasks read-only
- [x] Row menu: GitHub read-only toggle, import, delete

### 4. List-level features
- [x] Filter input matching filename/title with inline reset
- [x] Add handoff affordances: drop target, Choose files, + button, New handoff, Import tasks
- [x] Empty state “Queue empty” and loading state
- [x] Mobile fallback for reorder – up/down always visible

### 5. Sub-steps & Steps mode
- [ ] Steps badge and preview panel with task title, line range, model override
- [ ] Re-parse with row’s step parser on run
- [ ] Show parent run item with indented child steps in Runner

### 6. UX polish
- [ ] Disable reorder/run/delete during active run
- [ ] Disable Run with explanation when no handoff enabled
- [ ] Accessibility for drag handles and focus
- [ ] Toast on successful reorder/enable change

### 7. State & error handling
- [ ] Centralise loading/error in `queue-state`
- [ ] Per-file `getFileSteps` failure handling → “No steps detected”
- [ ] Consistent error logging

### 8. Tests
- [ ] Unit tests for store, reorder, filter
- [ ] E2E: add via drop, reorder drag/buttons, toggle enable, toggle Steps, filter

## Notes
- Spec source: `docs/queue-and-runs.md`
- Migration refs: `MIGRATION_STATUS.md`, `MIGRATION_SUMMARY.md`
- Update this file as items are completed.
