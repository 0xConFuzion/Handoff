## Summary

<!-- What changes and why. -->

## Verification

- [ ] `.venv/bin/pytest -m "not e2e"` passes
- [ ] `.venv/bin/ruff check .` passes
- [ ] Frontend (if touched): `npm run typecheck && npm run build` run and `frontend/dist/` committed
- [ ] Docs updated (`docs/api.md` for new/changed endpoints, `docs/settings.md` for new settings)

## Notes

<!-- Anything reviewers should look at first, or follow-ups intentionally left out. -->
