## Summary
<!-- What does this PR change and why? Reference FR-*/NFR-* or ADR IDs if applicable. -->

- Related Requirement / Issue: `FR-__`

## Type of Change
- [ ] `feat`: New feature
- [ ] `fix`: Bug fix
- [ ] `docs`: Documentation / ADR update
- [ ] `refactor`: Internal restructure (no behavior change)
- [ ] `chore`: Tooling, dependencies, or CI

## SDLC & Quality Checklist
- [ ] Business logic lives in `src/domain/` (pure, zero framework imports)
- [ ] Inputs validated with `zod`; prices/totals computed server-side
- [ ] RLS / authorization checked for any new data access
- [ ] Database changes include versioned SQL migration in `supabase/migrations/`
- [ ] Unit tests added or updated in `tests/`
- [ ] Docs / `CHANGELOG.md` updated as needed
- [ ] `npm run verify` passes locally (`typecheck`, `lint`, `test`, `build`)

## Verification Notes
<!-- Commands run, test output summary, or screenshots for UI changes -->
