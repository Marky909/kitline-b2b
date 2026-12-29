# RetroKit B2B — Wholesale Retro Jersey Platform

A custom full-stack **B2B wholesale jersey ecommerce platform** built with **Next.js 15 (App Router)**, **TypeScript (`strict`)**, **Tailwind CSS**, and **Supabase (PostgreSQL, Auth, Row-Level Security)**.

Inspired by the sharp **neo-brutalist streetwear aesthetic** of [retrokitnepal.com](https://www.retrokitnepal.com/) (`#FFFFFF` surfaces, `2px` solid `#0A0A0A` borders, `0px` corners, `#D4FF00` neon-lime accents, **Oswald** + **Space Mono** typography) and **Alibaba-style bulk tier ordering**.

---

## Key Features

- **6-Tier Quantity Pricing (`10 / 50 / 100 / 200 / 500 / 1,000+` pcs)** — Unit price scales purely with combined product quantity across sizes (`S`–`XXL`).
- **Fully Gated Wholesale Access** — Public visitors browse catalog, specs, and categories; 6-tier wholesale rates, bulk matrix ordering, and checkout unlock strictly after an admin approves the registered company account (enforced in both UI and PostgreSQL RLS).
- **Bulk Variant Matrix & CSV Quick-Order** — Order full size runs in one grid or paste `SKU,QTY` CSV rows straight into the cart.
- **Khalti ePayment v2 + Cash on Delivery (COD)** — Clean server-side Khalti initiate + lookup verification flow (with safe local sandbox simulation when `KHALTI_SECRET_KEY` is omitted), plus first-class **COD**, Bank Transfer, and Net-30 terms.
- **3 Explainable, Rule-Based Recommenders (No ML / No Tracking)** —
  1. *Frequently Ordered Together* (historical `order_items` co-occurrence + cold-start fallback)
  2. *Similar Archive Kits* (weighted League / Collection / Era / Cut similarity)
  3. *Comparable Margin Band* (nearest unit-cost & retail margin match)
  Read the full breakdown + SQL + Big-O notes in [docs/06-recommendations-and-seo.md](./docs/06-recommendations-and-seo.md).
- **Subtle, Analytics-Free SEO** — Dynamic Next.js `metadata`, canonical & OpenGraph tags, JSON-LD `Product` schema (without leaking gated wholesale prices), dynamic `sitemap.xml`, and `robots.txt`. Zero Google Analytics, Facebook Pixel, or Twitter tracking scripts.
- **Buyer Portal & Admin Console** — Order history, printable Proforma / VAT invoices, RFQ quote tracking, company approval queue, and low-stock SKU alerts.

---

## Coursework / Syllabus Coverage

Built directly around server-side & client-side web scripting without relying on an off-the-shelf CMS or third-party ad analytics:

| Requirement | Implementation |
| --- | --- |
| Server-side & Client-side Scripting | Next.js App Router Server Components + REST API routes + interactive Client Components |
| Categories & Filtering | `/shop` with URL-synced category, era, size, SKU search & sort |
| Shopping Cart & Checkout | Persistent bulk cart, MOQ validation, CSV import, dual PO / RFQ flow |
| Payment Gateways | **Khalti ePayment v2** (server initiate + lookup verification) + **COD** |
| Subtle SEO | Dynamic Metadata API, JSON-LD `Product`, `sitemap.ts`, `robots.ts` |
| Basic Recommendation System | 3 transparent rule-based algorithms (`src/domain/recommendations.ts`) |
| *Skipped by Choice* | No CMS framework, no Google/Facebook/Twitter Analytics |

---

## SDLC Documentation Hub

| Document | Purpose |
| --- | --- |
| [docs/00-index.md](./docs/00-index.md) | Documentation map & traceability matrix |
| [docs/01-requirements.md](./docs/01-requirements.md) | PRD, personas, functional (`FR-*`) & non-functional (`NFR-*`) specs |
| [docs/02-architecture.md](./docs/02-architecture.md) | System context, layered architecture & security boundaries |
| [docs/03-database-and-api.md](./docs/03-database-and-api.md) | ER diagram, RLS policy matrix, atomic RPCs & API contracts |
| [docs/04-design-system.md](./docs/04-design-system.md) | Neo-brutalist tokens, typography & accessibility spec |
| [docs/05-sdlc-and-testing.md](./docs/05-sdlc-and-testing.md) | Branching, DoD, testing pyramid, CI & runbook |
| [docs/06-recommendations-and-seo.md](./docs/06-recommendations-and-seo.md) | Detailed guide to the 3 recommenders, Khalti v2 flow & subtle SEO |
| [docs/adr/](./docs/adr/) | Architecture Decision Records (`0001`–`0004`) |

---

## Quick Start

### Prerequisites
- **Node.js** `>= 20.11` LTS and **npm** `>= 10`
- **Supabase** project *(optional for local preview)*
- **Khalti Sandbox Key** *(optional — runs local simulation when omitted)*

### 1. Install & Configure
```bash
npm install
cp .env.example .env.local
```
- `DATA_ADAPTER=memory` runs immediately with seeded 6-tier jersey data and historical orders.
- `DATA_ADAPTER=supabase` connects to your live PostgreSQL database using `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, and server-only `SUPABASE_SECRET_KEY`.

### 2. Apply Database Migrations (Supabase Mode)
Execute in order:
1. `supabase/migrations/0001_initial_schema.sql`
2. `supabase/migrations/0002_rls_policies.sql`
3. `supabase/migrations/0003_functions.sql`
4. `supabase/seed.sql`

### 3. Run & Verify
```bash
npm run dev       # http://localhost:3000
npm run typecheck # TypeScript strict mode
npm run lint      # ESLint
npm test          # Vitest unit tests (pricing, workflow, CSV, validation, recommenders)
npm run build     # Next.js production build
npm run verify    # Full CI gate locally
```

---

## Project Structure

```text
retrokit-b2b/
├── .github/                  # CI workflow & PR template
├── docs/                     # Complete SDLC docs, recommender guide & ADRs
├── supabase/
│   ├── migrations/           # Hardened schema, private-schema RLS, atomic RPCs
│   └── seed.sql              # 6-tier wholesale jersey seed data
├── src/
│   ├── app/                  # Pages, API routes, Khalti callback, sitemap & robots
│   ├── components/           # UI primitives, bulk matrix, recommenders, checkout
│   ├── config/               # Brand, env schema, payment methods
│   ├── domain/               # Pure TS: pricing, recommenders, FSM, CSV, Zod
│   ├── lib/                  # Supabase SSR, auth claims, Khalti v2, formatters
│   └── repositories/         # Port interfaces + Supabase & memory adapters
└── tests/                    # Vitest unit tests
```
