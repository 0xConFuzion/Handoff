# Maintainability Guidelines

- Use Lit web components, one file per component.
- Shared styles via `src/styles/shared.ts`.
- State via `src/state/*` with a tiny store.
- API via `src/services/api.ts`.
- Types in `src/types/api.ts`.
- ESLint + Prettier enforced.
- No inline JS in HTML, use event handlers.
- Components emit CustomEvents with `bubbles:true,composed:true`.
