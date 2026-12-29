# ADR-0001: Use Next.js App Router + Supabase as Full-Stack Core

- **Status:** Accepted
- **Date:** 2026-12-28

## Context
We need a clean, maintainable full-stack B2B ecommerce platform that delivers:
- High-performance storefront & SEO for public wholesale landing pages
- Authenticated buyer & admin portals with strict multi-tenant data isolation
- Fast delivery without managing standalone Express/Django servers or custom auth infrastructure

Notably, our visual reference (`retrokitnepal.com`) also runs on a custom React + Tailwind + Radix + Supabase stack.

## Decision
Use **Next.js 15 (App Router, TypeScript strict)** as the unified frontend + server/API layer, paired with **Supabase (PostgreSQL, Auth, Row-Level Security, Storage)** as the backend platform.

## Consequences
- **Positive:** Single TypeScript codebase, SSR/RSC speed, native PostgreSQL relational modeling + RLS multi-tenancy, zero custom password/JWT management, clean deploy path on Vercel + Supabase Cloud.
- **Negative:** Tighter coupling to Next.js App Router conventions (async `params`/`cookies`); mitigated via `src/domain/` and `src/repositories/` abstraction boundaries.
- **Alternatives Considered:** Shopify Plus B2B (high recurring cost & less visual control), Medusa.js (strong for ERP teams, heavier ops footprint for v0.1).
