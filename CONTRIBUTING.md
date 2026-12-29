# Contributing Guide

Thank you for maintaining high engineering quality on **Kitline B2B Commerce Platform**.

## Development Workflow

1. **Create a branch** from `main`:
   - `feat/<short-scope>` — new capability
   - `fix/<short-scope>` — bug fix
   - `docs/<short-scope>` — documentation or ADR updates
   - `chore/<short-scope>` — tooling, deps, or CI
2. **Design first for non-trivial changes**:
   - Update `docs/01-requirements.md` with new `FR-*` / `NFR-*` IDs if scope changes.
   - Add an Architecture Decision Record in `docs/adr/` for significant technical decisions.
3. **Keep architecture boundaries clean**:
   - Put business rules in `src/domain/` (no React, Next.js, or Supabase imports).
   - Put persistence behind `src/repositories/` interfaces.
   - Validate every external input with `zod`.
   - Never commit secrets or `.env.local`.
4. **Verify before opening a PR**:
   ```bash
   npm run verify
   ```
5. **Open a Pull Request** using `.github/pull_request_template.md`.

## Commit Convention

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<scope>): <concise imperative summary>
```

Examples:
- `feat(pricing): add compound carton discount tier`
- `fix(rls): restrict draft quote visibility to owning company`
- `docs(adr): add ADR-0005 for webhook idempotency keys`
- `test(csv): cover duplicate SKU aggregation`

## Code Quality Rules

- TypeScript `strict: true` — no `any`, no unchecked casts.
- Prefer explicit error envelopes (`ApiResult<T>`) over swallowed exceptions.
- All financial calculations happen in **integer minor units or verified numeric rounding** (`roundCurrency`) — never trust client-submitted prices during order creation.
- Update `CHANGELOG.md` under `[Unreleased]` for user-visible changes.
