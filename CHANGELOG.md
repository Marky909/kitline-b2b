# Changelog

All notable changes to **Kitline B2B Commerce Platform** are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- Real eSewa v2 & Khalti server-side payment verification webhooks
- PDF server rendering for tax invoices (`@react-pdf/renderer` or Playwright print route)
- Multi-currency FX rate sync cron & regional tax profiles
- Playwright end-to-end tests in CI against ephemeral Supabase stack
- Multi-warehouse inventory allocation and partial shipment tracking

## [0.1.0] - 2026-12-28

### Added
- **SDLC Documentation Suite** (`docs/00-index.md` through `docs/05-sdlc-and-testing.md`) and Architecture Decision Records (`ADR-0001` to `ADR-0004`).
- **Governance Files**: `CONTRIBUTING.md`, `SECURITY.md`, `.github/workflows/ci.yml`, `.github/pull_request_template.md`, `.editorconfig`.
- **Database & RLS**: PostgreSQL schema migration (`0001_initial_schema.sql`), strict Row-Level Security policies (`0002_rls_policies.sql`), atomic RPCs (`0003_functions.sql`), and realistic B2B seed data (`seed.sql`).
- **Domain Engine** (`src/domain/`): Pure TypeScript modules for tiered volume pricing, MOQ validation, order/quote finite state machines, CSV quick-order parsing, and Zod validation schemas.
- **Repository Layer** (`src/repositories/`): Typed port interfaces with both Supabase SSR and explicit in-memory demo adapters.
- **Neo-Brutalist B2B Design System**: `#FFFFFF` / `#000000` / `#D4FF00` palette, `0px` radii, `2px` solid borders, `Oswald` + `Space Mono` fonts, connected nav tabs, marquee banner, sticky mobile tab bar.
- **Core Pages & API Routes**: Storefront (`/`), Filterable Catalog (`/shop`), Bulk Variant Matrix PDP (`/product/[slug]`), Wholesale Guide (`/wholesale`), Auth/Onboarding (`/login`, `/register`), Cart & RFQ Checkout (`/cart`, `/checkout`), Buyer Portal (`/account`, `/account/orders`, `/account/orders/[id]`, `/account/quotes`), Admin Console (`/admin`), and REST API endpoints (`/api/health`, `/api/products`, `/api/products/[slug]`, `/api/quotes`, `/api/orders`, `/api/admin/companies/[id]/status`).
- **Automated Tests**: Vitest unit tests covering pricing tiers, MOQ rules, state machine transitions, CSV parser, and Zod validation.
