# ADR-0003: Separate Pure Domain Layer & Repository Adapters

- **Status:** Accepted
- **Date:** 2026-12-28

## Context
Ecommerce apps frequently mix pricing math, MOQ checks, and Supabase queries directly inside React components. That causes bugs, duplicated pricing formulas, and untestable code.

## Decision
1. Isolate all business rules (tiered pricing, MOQ validation, state transitions, CSV parsing, Zod schemas) inside `src/domain/` with **zero framework or database imports**.
2. Define explicit persistence interfaces in `src/repositories/ports.ts`.
3. Provide two explicit adapters selected by `DATA_ADAPTER`:
   - `supabase` (production PostgreSQL + Auth)
   - `memory` (explicit local demo/preview store)

## Consequences
- **Positive:** Fast deterministic unit tests in Vitest, zero silent mock leaks into production components, clear swap path if the backend ever evolves.
- **Negative:** Small boilerplate cost for mapping database rows to domain types (`src/repositories/supabase/`).
