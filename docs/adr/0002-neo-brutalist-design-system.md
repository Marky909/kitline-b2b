# ADR-0002: Adopt Neo-Brutalist High-Contrast Design System

- **Status:** Accepted
- **Date:** 2026-12-28

## Context
Most B2B wholesale platforms rely on generic, low-contrast enterprise themes that feel sluggish on mobile. The stakeholder explicitly values the sharp, energetic aesthetic of `retrokitnepal.com`.

## Decision
Implement a strict token-driven **neo-brutalist design system**:
- `#FFFFFF` surface, `#0A0A0A` ink/borders, `#D4FF00` neon lime accent, `#F4F4F5` muted panel
- `0px` corners and `2px` solid structural borders
- **Oswald** uppercase display typography paired with **Space Mono** monospace body/data typography (`tabular-nums`)

## Consequences
- **Positive:** Distinctive brand identity, high legibility for tabular SKU/pricing grids, strong WCAG contrast, minimal CSS bloat (no complex shadow/gradient layers).
- **Negative:** Visual density must be carefully balanced on mobile; mitigated via generous cell padding and sticky bottom navigation.
