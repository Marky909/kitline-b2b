# RetroKit B2B

Minimal, high-contrast **B2B wholesale retro football jersey platform** built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Supabase**.

**Live Demo:** https://kitline-b2b.vercel.app  
**Health Check:** https://kitline-b2b.vercel.app/api/health  
**Repository:** https://github.com/Marky909/kitline-b2b

---

## Overview

RetroKit B2B pairs a neo-brutalist streetwear storefront (inspired by [retrokitnepal.com](https://www.retrokitnepal.com/)) with Alibaba-style wholesale ordering.

- **6-Tier Bulk Pricing (`10 / 50 / 100 / 200 / 500 / 1,000+` pcs)** — Unit rates scale purely with combined quantity across sizes (`S`–`XXL`).
- **Gated Wholesale Access** — Public visitors browse photos, specs, and stock; prices and ordering unlock only after admin approval (UI + PostgreSQL RLS).
- **12 Jerseys · 60 SKUs · 6 Leagues** — Premier League, La Liga, Serie A, Bundesliga, Ligue 1, and International with 9 studio flat-lay photos and clean fallback posters.
- **Bulk Matrix & CSV Import** — Order full size runs in one grid or paste `SKU,QTY` CSV rows directly into the cart.
- **Khalti ePayment v2 + COD** — Server-verified Khalti checkout (safe sandbox simulation when `KHALTI_SECRET_KEY` is unset), Cash on Delivery, and Bank Transfer (`NET-30` removed).
- **Full Admin Catalog CRUD & Strict RBAC** — Administrators can add, edit (details, 6 bulk price tiers, S–XXL stock, photos), and delete/archive jerseys inside `/admin`. Wholesale buyer accounts and guests never see the `ADMIN` nav tab or product management controls.
- **3 Rule-Based Recommenders (No ML)** — *Frequently Ordered Together* (order co-occurrence), *Similar Archive Kits* (weighted attributes), and *Comparable Margin Band*.
- **Subtle SEO (No Tracking)** — Dynamic Metadata API, JSON-LD `Product` schema (omitting gated prices), `sitemap.xml`, and `robots.txt`. Zero ad pixels or analytics scripts.
- **Trade Support** — `markdangal5858@gmail.com` · WhatsApp `+977 9845675657` · Kathmandu, Nepal.

---

## Stack

| Layer | Technology |
| --- | --- |
| Frontend & API | Next.js `15.5.31` (App Router), React `19`, TypeScript (`strict`) |
| Styling | Tailwind CSS, `Oswald` + `Space Mono`, `#FFFFFF` / `#0A0A0A` / `#D4FF00` |
| Database & Auth | Supabase PostgreSQL (`ap-south-1`), SSR `getClaims()` middleware, private-schema RLS |
| Payments | Khalti ePayment v2 + Cash on Delivery (COD) |
| Testing & CI | Vitest (`18` unit tests), ESLint, GitHub Actions |
| Hosting | Vercel (`main` branch auto-deploy) |

---

## Quick Start

```bash
git clone https://github.com/Marky909/kitline-b2b.git
cd kitline-b2b
npm ci
cp .env.example .env.local
npm run dev
```

### Environment Modes
- **`DATA_ADAPTER=memory`** — Runs immediately with seeded data (zero external setup).
- **`DATA_ADAPTER=supabase`** — Connects to live PostgreSQL using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

Apply migrations in order when using your own Supabase project:
```text
supabase/migrations/0001_initial_schema.sql
supabase/migrations/0002_rls_policies.sql
supabase/migrations/0003_functions.sql
supabase/migrations/0004_merge_profiles_update_policy.sql
supabase/migrations/0005_onboarding_trigger.sql
supabase/migrations/0006_product_images_and_catalog.sql
supabase/migrations/0007_product_images_storage.sql
```

### Scripts
```bash
npm run dev        # Local server at http://localhost:3000
npm run typecheck  # TypeScript strict check
npm run lint       # ESLint
npm test           # Vitest unit tests
npm run build      # Production build
npm run verify     # typecheck + lint + test + build
```

---

## Documentations

| Doc | Summary |
| --- | --- |
| [docs/00-index.md](./docs/00-index.md) | SDLC map & requirements traceability |
| [docs/01-requirements.md](./docs/01-requirements.md) | PRD, personas, `FR-*` & `NFR-*` specs |
| [docs/02-architecture.md](./docs/02-architecture.md) | Layered architecture, auth flow & deployment |
| [docs/03-database-and-api.md](./docs/03-database-and-api.md) | Schema ER diagram, RLS matrix & API contracts |
| [docs/04-design-system.md](./docs/04-design-system.md) | Colors, typography, layout & accessibility |
| [docs/05-sdlc-and-testing.md](./docs/05-sdlc-and-testing.md) | Branching, DoD, testing & ops runbook |
| [docs/06-recommendations-and-seo.md](./docs/06-recommendations-and-seo.md) | The 3 recommenders, Khalti v2 flow & SEO |
| [docs/report/PROJECT-REPORT.md](./docs/report/PROJECT-REPORT.md) | Full TU B.Sc. CSIT academic report (diagrams + screenshots + tests) |
| [docs/report/PRINTABLE-REPORT.html](./docs/report/PRINTABLE-REPORT.html) | Print-ready A4 HTML report |
| [docs/report/RETROKIT-B2B-PROJECT-REPORT.pdf](./docs/report/RETROKIT-B2B-PROJECT-REPORT.pdf) | Compiled PDF project report (ready to print & bind) |
| [docs/adr/](./docs/adr/) | Architecture Decision Records (`0001`–`0004`) |

---

## Project Layout

```text
src/
├── app/            # Pages, REST API routes, Khalti callback, sitemap & robots
├── components/     # UI primitives, header/footer, bulk matrix, checkout
├── config/         # Brand copy, env validation, payment options
├── domain/         # Pure TS: pricing, recommenders, FSM, CSV, Zod
├── lib/            # Supabase SSR clients, auth claims, Khalti v2, helpers
└── repositories/   # Interfaces + Supabase & in-memory adapters
supabase/           # Versioned SQL migrations (0001–0006) & seed data
tests/              # Vitest unit tests
docs/               # Concise SDLC documentation & ADRs
```

---

## Governance
- [CONTRIBUTING.md](./CONTRIBUTING.md) · [SECURITY.md](./SECURITY.md) · [CHANGELOG.md](./CHANGELOG.md)
