# ADR-0004: Explicit FSMs & Atomic PostgreSQL RPCs for Orders/Quotes

- **Status:** Accepted
- **Date:** 2026-12-28

## Context
B2B orders and RFQ quotes have multi-step lifecycles (`draft → submitted → quoted → accepted → converted`, `pending_payment → confirmed → processing → shipped → delivered`). Ad-hoc status updates and client-side stock decrements lead to invalid transitions, price tampering, and overselling.

## Decision
1. Enforce allowed transitions through explicit finite state machines (`src/domain/workflow.ts`) in TypeScript.
2. Execute order creation and stock reservation inside an atomic PostgreSQL RPC (`submit_order_from_cart`) with `SELECT ... FOR UPDATE` row locking and server-side tier price computation.

## Consequences
- **Positive:** Impossible to skip states or submit tampered prices; concurrent bulk orders cannot oversell SKU stock.
- **Negative:** Database migration discipline required whenever pricing or transition rules change (tracked via versioned SQL files).
