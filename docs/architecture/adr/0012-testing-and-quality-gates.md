# ADR-0012 — Testing and quality gates

- **Status:** Proposed
- **Date:** 2026-12-05
- **Owner decision:** testing stack confirmed; thresholds pending
- **Supersedes:** none

## Context

The site is small but public and personal. Failures are visible and can expose confidential content, break the contact channel, or produce inaccessible pages. The requirements set Lighthouse 95+, WCAG 2.2 AA, LCP ≤2.5s, CLS ≤0.1, INP ≤200ms, 320px support, and real (not fabricated) results.

## Decision

Use layered verification:

- **Type/lint:** `astro check` + `tsc --noEmit`; strict TypeScript.
- **Unit (Vitest):** data integrity, references, locale parity, terminal registry, contact validation, README generator, résumé selection, SEO helpers.
- **E2E (Playwright):** navigation, i18n, terminal keyboard, contact states, filters, 320 overflow, 404, PDF links, reduced motion.
- **Accessibility:** `@axe-core/playwright` on all implemented routes at 320/390/834/1440 + manual keyboard walkthrough.
- **PDF verification:** `pdfinfo`/`pdftotext` in CI.
- **Performance:** Lighthouse CI on a production build; record actual values.
- **CI:** required checks on PR; frozen lockfile; pinned actions.
- **No fabricated results:** reports include environment/date.

Targets:

| Metric                   | Target  |
| ------------------------ | ------- |
| Lighthouse Performance   | ≥95     |
| Lighthouse Accessibility | ≥95     |
| LCP                      | ≤2.5 s  |
| CLS                      | ≤0.1    |
| INP                      | ≤200 ms |
| Axe serious/critical     | 0       |
| 320px horizontal scroll  | 0       |

## Consequences

Positive:

- Regressions caught before deploy.
- Content/security rules enforced.
- Accessibility is measured, not assumed.
- PDFs are verified as text, not just files.

Negative:

- CI time increases (Chromium, Lighthouse, E2E).
- Visual/E2E tests can be flaky.
- Lighthouse lab results vary.
- Maintaining fixtures/mocks takes effort.

Mitigations:

- Cache Bun/Playwright; run heavy jobs only where needed.
- Keep E2E focused on critical paths.
- Use deterministic test data and mocked APIs.
- Record ranges/environment; do not overfit to one run.
- Allow owner-accepted exceptions with documented reasons.

## Alternatives considered

1. **Unit tests only** — misses accessibility/layout/PDF.
2. **Manual QA only** — not repeatable.
3. **Visual regression everywhere** — flaky/costly for a small site.
4. **No Lighthouse CI** — targets become aspirational.

## Follow-up

- Add thresholds to CI after baseline measurement.
- Confirm Lighthouse CI dependency/action.
- Owner approval.
