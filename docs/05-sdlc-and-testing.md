# 05 — SDLC, Testing Strategy & Operations Runbook

## 1. Software Development Life Cycle

We operate a disciplined, lightweight **iterative SDLC** with enforced quality gates:

```mermaid
flowchart LR
    A["1. Spec\n(PRD / ADR)"] --> B["2. Branch\n(feat/ or fix/)"]
    B --> C["3. Build\n(Domain + UI + SQL)"]
    C --> D["4. Test\n(Vitest + Typecheck)"]
    D --> E["5. Review\n(PR Checklist + CI)"]
    E --> F["6. Release\n(Tag + Changelog)"]
    F --> G["7. Monitor\n(/api/health + Logs)"]
```

### Branching & Release Rules
- `main` is always deployable (protected branch; no direct pushes in team repos).
- Short-lived feature branches: `feat/<scope>`, `fix/<scope>`, `docs/<scope>`.
- Squash-merge PRs using Conventional Commits.
- Tag releases with SemVer (`v0.1.0`, `v0.2.0`, ...) and update `CHANGELOG.md`.

## 2. Definition of Done (DoD)

A feature or fix is **Done** only when:
- [ ] Requirement ID (`FR-*` / `NFR-*`) is met and linked in the PR description.
- [ ] Pure domain logic lives in `src/domain/` with Vitest unit tests passing.
- [ ] New API inputs are validated with `zod`; errors return structured `ApiResult`.
- [ ] Database changes include forward SQL migration + RLS review in `supabase/migrations/`.
- [ ] `npm run verify` (`typecheck`, `lint`, `test`, `build`) passes with zero errors.
- [ ] Documentation (`docs/`, `README.md`, or `CHANGELOG.md`) is updated if behavior changed.

## 3. Testing Pyramid

| Level | Tool | Scope | Target |
| --- | --- | --- | --- |
| **Unit Tests** | Vitest | `src/domain/` (pricing tiers, MOQ, FSM transitions, CSV parser, Zod schemas) | `>= 90%` branch coverage on `src/domain/` |
| **Static Analysis** | TypeScript `strict` + ESLint | Entire `src/` and `tests/` | Zero errors, zero `any` |
| **Integration (Planned)** | Vitest + Local Supabase | Repository adapters, RLS tenant isolation, atomic RPC stock locking | Critical checkout/quote paths |
| **E2E (Planned)** | Playwright | Register → Approve → Bulk Matrix → Cart → Order/RFQ → Invoice | Top 5 B2B journeys |

## 4. CI/CD Pipeline

Defined in [`.github/workflows/ci.yml`](../.github/workflows/ci.yml):
1. Checkout & setup Node.js 20 LTS (`npm ci`)
2. `npm run typecheck` (`tsc --noEmit`)
3. `npm run lint` (`eslint .`)
4. `npm test` (`vitest run`)
5. `npm run build` (`next build` with `DATA_ADAPTER=memory` smoke check)

## 5. Operations Runbook

### Health Check
```bash
curl -fsS https://kitline-b2b.vercel.app/api/health
```
Expected `200 OK`:
```json
{ "ok": true, "data": { "status": "healthy", "adapter": "supabase", "timestamp": "..." } }
```

### Rollback Procedure
1. **Application**: Revert to previous Vercel deployment (or `git revert <merge-sha>` on `main`).
2. **Database**: Migrations must be backward-compatible (expand → migrate → contract). Never drop active columns in the same release that stops writing them.

### Incident Response Priorities
- **P1 (Checkout down / data leak)**: Enable maintenance flag, inspect Supabase logs & RLS policies, roll back latest deploy immediately.
- **P2 (Pricing tier discrepancy / invoice rendering bug)**: Pause affected SKU (`is_active = false`), add regression test in `tests/pricing.test.ts`, ship hotfix.
