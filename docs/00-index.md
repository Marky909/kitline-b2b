# SDLC Documentation Index

Welcome to the engineering documentation for **Kitline B2B Commerce Platform**. Every document maps directly to a phase of the Software Development Life Cycle (SDLC).

```mermaid
flowchart LR
    P1["1. Requirements\n(PRD & FR/NFR)"] --> P2["2. Architecture\n(& ADRs)"]
    P2 --> P3["3. Data & API\n(Schema, RLS, RPC)"]
    P3 --> P4["4. Design System\n(Tokens & UI Spec)"]
    P4 --> P5["5. Implementation\n(src/ + tests/)"]
    P5 --> P6["6. CI/CD & Ops\n(Runbook & Release)"]
```

## Document Map

| Phase | Document | Owner Role | Status |
| --- | --- | --- | --- |
| Overview | [00-index.md](./00-index.md) | Tech Lead | Active |
| Discovery & Requirements | [01-requirements.md](./01-requirements.md) | Product / BA | Baseline v1.0 |
| System Architecture | [02-architecture.md](./02-architecture.md) | Architect | Baseline v1.0 |
| Data Model & API Contracts | [03-database-and-api.md](./03-database-and-api.md) | Backend Lead | Baseline v1.0 |
| UI/UX & Design Tokens | [04-design-system.md](./04-design-system.md) | Design Lead | Baseline v1.0 |
| SDLC, QA & Operations | [05-sdlc-and-testing.md](./05-sdlc-and-testing.md) | QA / DevOps | Baseline v1.0 |
| Recommenders, Khalti & SEO | [06-recommendations-and-seo.md](./06-recommendations-and-seo.md) | Tech Lead | Baseline v1.0 |

## Architecture Decision Records (ADRs)

| ID | Title | Status |
| --- | --- | --- |
| [ADR-0001](./adr/0001-nextjs-app-router-and-supabase.md) | Use Next.js App Router + Supabase as Full-Stack Core | Accepted |
| [ADR-0002](./adr/0002-neo-brutalist-design-system.md) | Adopt Neo-Brutalist High-Contrast Design System | Accepted |
| [ADR-0003](./adr/0003-pure-domain-layer-and-repository-pattern.md) | Separate Pure Domain Logic & Repository Adapters | Accepted |
| [ADR-0004](./adr/0004-state-machines-and-atomic-rpc-orders.md) | Explicit FSMs & Atomic PostgreSQL RPCs for Orders/Quotes | Accepted |

## Requirements Traceability Matrix (Sample)

| Requirement ID | Implementation Module | Test / Verification |
| --- | --- | --- |
| `FR-01` Catalog & faceted filtering | `src/app/shop/page.tsx`, `src/repositories/` | Manual UI + `/api/products` |
| `FR-02` Tiered volume pricing | `src/domain/pricing.ts`, `supabase/migrations/0001_initial_schema.sql` | `tests/pricing.test.ts` |
| `FR-03` MOQ enforcement | `src/domain/pricing.ts`, `src/components/product/bulk-matrix.tsx` | `tests/pricing.test.ts` |
| `FR-04` Bulk variant matrix | `src/components/product/bulk-matrix.tsx` | Component review + typecheck |
| `FR-05` CSV quick-order parser | `src/domain/csv.ts` | `tests/csv.test.ts` |
| `FR-06` Company onboarding & approval | `src/app/register/page.tsx`, `src/app/admin/page.tsx` | `tests/validation.test.ts` |
| `FR-07` RFQ quote workflow | `src/domain/workflow.ts`, `src/app/api/quotes/route.ts` | `tests/workflow.test.ts` |
| `FR-08` Atomic order submission | `supabase/migrations/0003_functions.sql`, `src/app/api/orders/route.ts` | `tests/workflow.test.ts` + SQL review |
| `FR-09` Proforma / VAT invoice view | `src/app/account/orders/[id]/page.tsx` | Print stylesheet review |
| `NFR-01` Strict multi-tenant isolation | `supabase/migrations/0002_rls_policies.sql` | RLS policy matrix review |
