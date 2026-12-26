# Maintainability Guidelines

- Use Lit web components, one file per component. Settings sections are
  render functions in `src/components/settings/` taking the panel host —
  keep new sections there rather than growing `settings-panel.ts`.
- Shared styles via `src/styles/shared.ts`.
- State via `src/state/*` on the tiny store in `src/state/store.ts`.
- API via `src/services/api.ts`; cross-panel helpers in `src/services/toast.ts`
  and `src/utils/` (`format.ts`, `prefs.ts`, `icons.ts`, `dom.ts`).
- Types in `src/types/api.ts`.
- Quality gate: `npm run typecheck` (strict TS) plus the build in CI. No
  ESLint/Prettier is configured — don't add config files without the matching
  dependency, package.json script, and CI step.
- No inline JS in HTML, use event handlers.
- Components emit CustomEvents with `bubbles:true,composed:true`.
