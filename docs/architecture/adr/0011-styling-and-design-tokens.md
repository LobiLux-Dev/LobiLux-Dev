# ADR-0011 — Tailwind CSS + native CSS tokens

- **Status:** Accepted with amendments (Phase 03.1)
- **Date:** 2026-12-05
- **Owner decision:** stack confirmed; token corrections approved

## Phase 03.1 amendment

- Add `--border-control: #646464` for essential control boundaries/focus/state (3:1+). Keep `#292929` for subtle decorative hairlines.
- Typography guidelines: decorative metadata 10–11px, terminal labels 12px, navigation 14px, form labels 14px, body 16px. Justified responsive exceptions allowed.
- Update Pencil tokens/components when these changes are implemented.
- **Supersedes:** none

## Context

The design is bespoke and editorial. It needs consistent tokens, responsive layout, and custom effects (blueprint grid, outlined surname, terminal, timeline, print). A component library or utility-only approach would either fight the design or scatter values.

## Decision

Use **Tailwind CSS v4 + native CSS**:

- `src/styles/tokens.css` — canonical CSS custom properties for color, type, spacing, radii, borders, motion, widths.
- `@theme inline` maps tokens to Tailwind utilities.
- Tailwind for layout/spacing/typography utilities.
- Native CSS for feature-heavy components: grid, outlined name, terminal, timeline, print.
- Astro scoped styles for component geometry.
- No CSS-in-JS, no runtime style injection, no component library.
- Fonts via Astro Fonts API; no remote font requests.
- Icons: small inline Lucide SVG set with attribution.
- Accessibility override: `--border-control: #646464` for essential control boundaries (3:1); decorative hairlines remain `#292929`.

## Consequences

Positive:

- Design tokens are centralized and themeable.
- Tailwind speeds layout; native CSS handles unique effects.
- Smaller CSS than a component library.
- Print CSS can diverge cleanly.
- Accessibility overrides are explicit.

Negative:

- Two styling approaches require conventions.
- Tailwind v4 is new; plugin/config behavior must be verified.
- Arbitrary values can creep in without review.
- Micro-type tokens need design approval.

Mitigations:

- Lint/review for raw hex values outside tokens.
- Document utility vs native CSS boundaries.
- Verify Tailwind v4 + Vite 8 in the scaffold.
- Visual QA at all breakpoints.

## Alternatives considered

1. **CSS Modules only** — more verbose, no utility speed.
2. **Component library** — violates visual direction.
3. **Tailwind only** — awkward for terminal/grid/print.
4. **Sass/Less** — native CSS custom properties are sufficient.

## Follow-up

- Confirm control-border override and micro-type minimum.
- Add token documentation to `DESIGN_HANDOFF.md`.
- Owner approval.
