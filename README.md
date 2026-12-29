# Kitline B2B Commerce Platform

A production-oriented, custom full-stack **B2B wholesale ecommerce platform** built with **Next.js 15 (App Router)**, **TypeScript (`strict`)**, **Tailwind CSS**, **Radix UI**, and **Supabase (PostgreSQL, Auth, Row-Level Security, Storage)**.

Inspired by the sharp, high-contrast **neo-brutalist streetwear aesthetic** of [retrokitnepal.com](https://www.retrokitnepal.com/) — crisp `#FFFFFF` surfaces, `2px` solid `#000000` borders, `0px` corners, electric neon lime (`#D4FF00`) accents, **Oswald** display headlines, and **Space Mono** technical typography — re-engineered cleanly for wholesale buyers, bulk ordering, and full SDLC maintainability.

---

## Core Capabilities

- **Gated Wholesale Onboarding** — Company registration with PAN/VAT/Tax ID, business profile, approval workflow (`pending` → `approved` / `suspended`), and role-based pricing visibility (`guest`, `buyer`, `admin`).
- **Tiered Volume Pricing & MOQ Engine** — Pure, unit-tested domain logic for quantity price breaks (e.g., `10–29`, `30–99`, `100+` units), SKU & product MOQ enforcement, VAT calculation, and free-freight thresholds.
- **Bulk Variant Order Matrix** — Grid-based multi-size quantity selector on product pages and CSV quick-order parser so retail partners order full size runs in one action.
- **Cart, RFQ & Proforma Invoices** — Switch between instant PO checkout (Bank Transfer, COD, eSewa, Khalti, Net-30) and **Request a Quote (RFQ)** workflows backed by explicit finite state machines.
- **Buyer Portal & Admin Console** — Order history, one-click reorder, printable Proforma / Tax Invoice view, quote negotiation status, buyer approval queue, and low-stock alerts.
- **Clean Layered Architecture** — Framework-agnostic `src/domain/`, port/adapter `src/repositories/` (Supabase production adapter + explicit in-memory demo adapter for zero-credential UI review), validated REST route handlers, and strict RLS policies.

---

## Documentation Hub (SDLC Suite)

| Document | Purpose |
| --- | --- |
| [docs/00-index.md](./docs/00-index.md) | Documentation map & requirements traceability matrix |
| [docs/01-requirements.md](./docs/01-requirements.md) | PRD, personas, functional (`FR-*`) & non-functional (`NFR-*`) specs |
| [docs/02-architecture.md](./docs/02-architecture.md) | System context, layered architecture, security & env strategy |
| [docs/03-database-and-api.md](./docs/03-database-and-api.md) | ER diagram, table dictionary, RLS matrix, atomic RPCs & API contracts |
| [docs/04-design-system.md](./docs/04-design-system.md) | Neo-brutalist B2B design tokens, typography, components & accessibility |
| [docs/05-sdlc-and-testing.md](./docs/05-sdlc-and-testing.md) | Branching, DoD, testing pyramid, CI/CD gates & ops runbook |
| [docs/adr/](./docs/adr/) | Architecture Decision Records (`0001`–`0004`) |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Local workflow, commits, PR standards |
| [SECURITY.md](./SECURITY.md) | Threat model, security controls & disclosure process |
| [CHANGELOG.md](./CHANGELOG.md) | Semantic release changelog |

---

## Quick Start

### Prerequisites
- **Node.js** `>= 20.11` LTS and **npm** `>= 10`
- **Supabase** project (cloud or local CLI) — *optional for initial UI preview*

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env.local
```
- Leave `DATA_ADAPTER=memory` for zero-backend local preview (uses the explicit in-memory repository adapter with seeded wholesale data).
- Set `DATA_ADAPTER=supabase` with your `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` for full PostgreSQL persistence and Auth.

### 3. Apply Database Migrations (Supabase Mode)
Run the SQL files in order via the Supabase SQL Editor or CLI:
1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_policies.sql`
3. `supabase/migrations/0003_functions.sql`
4. `supabase/seed.sql` (optional sample catalog)

### 4. Run Development Server & Verification
```bash
npm run dev          # Start Next.js dev server at http://localhost:3000
npm run typecheck    # TypeScript strict check
npm run lint         # ESLint check
npm test             # Vitest unit tests
npm run build        # Production build
npm run verify       # Runs typecheck + lint + test + build
```

---

## Project Structure

```text
kitline-b2b/
├── .github/                  # CI workflow & PR template
├── docs/                     # Full SDLC documentation + ADRs
├── supabase/
│   ├── migrations/           # Schema, RLS policies, atomic Postgres RPCs
│   └── seed.sql              # Seeded wholesale catalog & tier pricing
├── src/
│   ├── app/                  # Next.js App Router pages & REST API routes
│   ├── components/           # Neo-brutalist UI primitives, layout, feature modules
│   ├── config/               # Brand tokens, env schema, currency/payment config
│   ├── domain/               # Pure business logic (pricing, MOQ, FSM, CSV, Zod)
│   ├── lib/                  # Supabase SSR clients, formatters, logger, helpers
│   └── repositories/         # Port interfaces + Supabase & memory adapters
└── tests/                    # Vitest unit test suites
```

---

## License

Proprietary template — customize freely for your commercial B2B storefront. Brand copy and assets in `src/config/brand.ts` are placeholders.
