# 02 — System Architecture

**Document Version:** 1.0  
**Related ADRs:** [ADR-0001](./adr/0001-nextjs-app-router-and-supabase.md), [ADR-0003](./adr/0003-pure-domain-layer-and-repository-pattern.md)

## 1. System Context Diagram

```mermaid
flowchart TB
    Buyer["Wholesale Buyer\n(Desktop / Mobile PWA)"]
    Admin["Merchandising Admin\n(Operations Console)"]
    Edge["Next.js 15 App Router\n(RSC + Route Handlers + Edge Middleware)"]
    Domain["Pure Domain Layer\n(Pricing, MOQ, FSM, Zod, CSV)"]
    Repo["Repository Ports & Adapters\n(DATA_ADAPTER switch)"]
    SupaAuth["Supabase Auth\n(JWT + SSR Cookies)"]
    SupaDB["Supabase PostgreSQL\n(Tables + RLS + Atomic RPCs)"]
    SupaStorage["Supabase Storage\n(Product & Invoice Assets)"]
    MemAdapter["In-Memory Dev Adapter\n(Local Preview Only)"]

    Buyer -->|HTTPS| Edge
    Admin -->|HTTPS| Edge
    Edge --> Domain
    Edge --> Repo
    Repo -->|supabase| SupaDB
    Repo -->|supabase| SupaAuth
    Edge -->|media URLs| SupaStorage
    Repo -->|memory| MemAdapter
```

## 2. Layered Codebase Architecture

Dependency direction strictly points **inward** toward `src/domain/`:

```text
src/app/          (UI Pages, Server Actions, REST Route Handlers)
   │
   ▼
src/components/   (Presentational & Interactive Client Components)
   │
   ▼
src/repositories/ (Ports: interfaces | Adapters: supabase/, memory/)
   │
   ▼
src/domain/       (Pure TS: types, pricing, workflow FSM, csv, validation)
   ▲
   │
src/config/ & src/lib/ (Env validation, brand config, currency, logger)
```

### Layer Contracts
- **`src/domain/`** MUST NOT import `react`, `next`, or `@supabase/*`. Every business rule is pure and directly testable in Vitest with zero mocks.
- **`src/repositories/ports.ts`** defines explicit interfaces (`CatalogRepository`, `OrderRepository`, `QuoteRepository`, `CompanyRepository`). Switching from `memory` to `supabase` requires changing only `DATA_ADAPTER` in `.env.local`.
- **`src/app/api/`** validates input with `zod`, checks caller session/role, calls repository/domain methods, and returns standardized `ApiResult<T>` JSON envelopes.
- **`supabase/migrations/`** holds the single source of truth for relational integrity, Row-Level Security, and atomic transactional RPCs.

## 3. Authentication & Authorization Flow

```mermaid
sequenceDiagram
    participant U as Browser
    participant M as Next.js Route / RSC
    participant A as Supabase Auth
    participant P as PostgreSQL (RLS)

    U->>M: POST /api/orders (items, PO#, paymentMethod)
    M->>A: Verify SSR session cookie
    A-->>M: user.id + JWT claims
    M->>P: Query profile & company approval status
    P-->>M: role=buyer, company.status=approved
    M->>M: Zod validate + verify MOQ & tier rules
    M->>P: RPC submit_order_from_cart(...)
    P-->>M: Atomic order + invoice # + stock decremented
    M-->>U: 201 Created { order }
```

### Role Matrix
| Role | Public Catalog | Wholesale Prices | Create Cart / RFQ / Order | Admin Console |
| --- | --- | --- | --- | --- |
| Guest (`unauthenticated`) | Read | MSRP / Teaser (or gated notice) | No | No |
| Buyer (`pending`) | Read | Locked until approved | No | No |
| Buyer (`approved`) | Read | Full Tier Matrix | Yes (own company only) | No |
| Buyer (`suspended`) | Read | Locked | No | No |
| Admin (`admin`) | Read/Write | Full + Cost Margin | Impersonation/Review | Full |

## 4. Environment & Deployment Strategy

| Environment | `DATA_ADAPTER` | Database | Purpose |
| --- | --- | --- | --- |
| Local Preview | `memory` | None (in-process seeded store) | Instant UI/domain review |
| Local Full-Stack | `supabase` | Local Supabase CLI or dev project | Integration & RLS testing |
| Staging | `supabase` | Dedicated Staging Supabase | QA sign-off & UAT |
| Production | `supabase` | Production Supabase (PITR backups) | Live wholesale operations |

## 5. Failure Modes & Resilience
- **Stock Race Condition**: Mitigated via `SELECT ... FOR UPDATE` row locking inside `submit_order_from_cart` RPC.
- **Duplicate Order Clicks**: Client disables submit button during pending state; production roadmap adds `idempotency_key` column unique constraint.
- **Invalid Env Misconfiguration**: `src/config/env.ts` validates required vars with `zod` and fails fast with actionable error messages when `DATA_ADAPTER=supabase` is missing credentials.
