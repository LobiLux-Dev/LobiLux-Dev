# ADR-0001 — Astro with React islands

- **Status:** Proposed
- **Date:** 2026-12-05
- **Owner decision:** pending
- **Supersedes:** none

## Context

The portfolio is content-heavy, mostly static, and visually bespoke. It needs:

- Fast first paint and strong SEO.
- Minimal JavaScript on most pages.
- A rich interactive terminal and a stateful contact form.
- A component model that supports a long-lived personal site.
- No database, auth, CMS, or SPA routing.

The approved stack explicitly names Astro with static output and React for interactive islands.

## Decision

Use **Astro 7** with `output: 'static'` and **React 19** via `@astrojs/react`.

- Pages, layouts, and most components are `.astro`.
- React is used only for:
  - `Terminal.tsx` (`client:idle`).
  - `ContactForm.tsx` (`client:visible`).
- The terminal's initial fastfetch output is server-rendered by an Astro component so it is present before hydration.
- Header/dropdown/drawer, project filters, and simple search/filter use native HTML + small vanilla TypeScript.
- No client-side router, no global state library, no full-page hydration.

## Consequences

Positive:

- Static HTML for every route; excellent LCP/SEO baseline.
- JavaScript is isolated to two islands.
- Astro's content collections and i18n routing fit the content model.
- React ecosystem is available where interaction genuinely needs it.

Negative:

- Two component mental models (`.astro` + `.tsx`).
- Island hydration boundaries require discipline.
- React adds ~45 KB gzipped to pages with the terminal.
- Astro 7 is a new major (Vite 8, Sätteri, Rust compiler); ecosystem compatibility must be verified early.

Mitigations:

- Keep the terminal island small and server-render its initial output.
- Put shared pure logic in `src/lib/` used by both Astro and React.
- Measure JS per route; fail CI if budgets are exceeded.
- Pin versions and run the scaffold spike before broad implementation.

## Alternatives considered

1. **Next.js / React full-page** — rejected: more client JS, server/runtime complexity, unnecessary for a static portfolio.
2. **Astro + Svelte/Preact** — technically valid, but the approved stack specifies React.
3. **Plain HTML/CSS/TS** — minimal, but weaker content collections, i18n, and component composition for a long-lived site.
4. **Astro + React everywhere** — rejected: violates minimal-JS principle.

## Follow-up

- Verify `@astrojs/react@7.1.9` with React 19.3.1 in the Phase 03.1 scaffold.
- Define JS budgets in CI.
- Owner approval to proceed.
