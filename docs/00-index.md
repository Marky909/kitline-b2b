# Documentation Index

**Live:** https://kitline-b2b.vercel.app · **Repo:** https://github.com/Marky909/kitline-b2b

```mermaid
flowchart LR
    P1["Requirements"] --> P2["Architecture"]
    P2 --> P3["Database & API"]
    P3 --> P4["Design System"]
    P4 --> P5["Build & Tests"]
    P5 --> P6["Vercel Deploy"]
```

## SDLC Docs

| Document | Scope |
| --- | --- |
| [01-requirements.md](./01-requirements.md) | PRD, personas, `FR-*` & `NFR-*` |
| [02-architecture.md](./02-architecture.md) | System boundaries, auth flow & deployment |
| [03-database-and-api.md](./03-database-and-api.md) | ER diagram, RLS matrix, RPCs & REST API |
| [04-design-system.md](./04-design-system.md) | Neo-brutalist tokens & typography |
| [05-sdlc-and-testing.md](./05-sdlc-and-testing.md) | Workflow, DoD, tests, CI & runbook |
| [06-recommendations-and-seo.md](./06-recommendations-and-seo.md) | 3 rule-based recommenders, Khalti v2 & SEO |

## ADRs

| ID | Decision |
| --- | --- |
| [ADR-0001](./adr/0001-nextjs-app-router-and-supabase.md) | Next.js App Router + Supabase full-stack core |
| [ADR-0002](./adr/0002-neo-brutalist-design-system.md) | Neo-brutalist high-contrast design system |
| [ADR-0003](./adr/0003-pure-domain-layer-and-repository-pattern.md) | Pure domain layer & repository adapters |
| [ADR-0004](./adr/0004-state-machines-and-atomic-rpc-orders.md) | Explicit FSMs & atomic PostgreSQL RPCs |

## Traceability Snapshot

| Requirement | Code | Verification |
| --- | --- | --- |
| 6-tier bulk pricing & MOQ | `src/domain/pricing.ts` | `tests/pricing.test.ts` |
| CSV quick-order import | `src/domain/csv.ts` | `tests/csv.test.ts` |
| Company onboarding & gating | `0002_rls_policies.sql`, `0005_onboarding_trigger.sql` | Supabase Advisors + live QA |
| Order & RFQ state machines | `src/domain/workflow.ts`, `0003_functions.sql` | `tests/workflow.test.ts` |
| 3 explainable recommenders | `src/domain/recommendations.ts` | `tests/recommendations.test.ts` |
| Khalti v2 & COD checkout | `src/lib/payments/khalti.ts`, `/api/payments/khalti/*` | Build + sandbox flow |
| Subtle SEO (no analytics) | `sitemap.ts`, `robots.ts`, `product/[slug]/page.tsx` | Live route verification |
