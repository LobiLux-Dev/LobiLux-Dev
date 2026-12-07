# Phase 03.2.2 Delivery Report — Design Parity & Case Study Refinement

**Status:** Implemented. Awaiting owner visual approval.
**Date:** 2026-12-07
**Repository:** `LobiLux-Dev/LobiLux-Dev`
**Branch:** `main` (no push, no deployment)

---

## 1. Design inconsistencies discovered

- DISAGS case-study headings and contents navigation used decorative `01–10` numbering.
- Case-study technical decisions used decorative `A/B/C` markers in Pencil.
- Case-study contents navigation was a static list with no active-section state.
- Mobile case-study contents used a persistent two-column list instead of a compact collapsible index.
- Authorization was described as RBAC-only in MDX, Pencil, the architecture diagram and supporting documentation.
- Case-study copy referenced quotation approval workflows and approval states that were not verified.
- The architecture diagram presented authorization as a separate node that could be mistaken for an independently deployed service.
- Services collaboration used decorative `01–05` labels and a `05 STEPS` heading.
- The homepage project card did not receive the published case-study set, so its Case study action was missing while the Projects index had it.
- Terminal design references still contained removed demo project names, an OS field, and “not public” social labels.
- Design QA notes still referenced four selected projects.

## 2. Decisions taken and justification

- Use meaningful section comments (`// context`, `// constraints`, etc.) instead of numeric article prefixes.
- Keep the contents nav functional but visually unnumbered.
- Use IntersectionObserver plus a lightweight scroll/RAF fallback for scrollspy; no React or dependency added.
- Keep the sticky contents nav constrained by the article layout container so it stops before media/footer.
- Use a native `<details>` index on narrow viewports; no custom disclosure JavaScript is required.
- Use `aria-current="location"` for the active section; no `aria-live` announcements on scroll.
- Correct authorization to the confirmed hybrid model: RBAC + grouped PBAC policies + employee-level permission overrides.
- Treat authorization as a backend responsibility; do not imply an external policy engine.
- Remove unverified quotation approval states and approval views; retain catalog and quotation preparation.
- Replace service numbering with connected rules and dot markers; keep the ordered list semantics.
- Pass the published case-study set to the homepage card through the existing shared project helpers.
- Preserve the approved single-project wide catalog card and all unrelated homepage compositions.

## 3. Exact changes to Pencil and implementation

### Pencil

- Case-study desktop/tablet/mobile section labels replaced with comments:
  - `// context`, `// constraints`, `// responsibilities`, `// technical_decisions`, `// architecture`, `// modules`, `// interfaces`, `// challenges_lessons`, `// status`, `// related`.
- TOC numeric prefixes removed from desktop, tablet and mobile.
- Representative active states added:
  - Desktop: Architecture.
  - Tablet: Interfaces.
  - Mobile: Status.
- Mobile contents converted to a compact collapsed bar with active section; a separate expanded-state frame added.
- `A/B/C` decision markers removed.
- Authorization wording corrected to hybrid RBAC + PBAC + employee overrides.
- Architecture diagram authorization labels/details corrected:
  - `AUTHORIZATION`
  - `Hybrid · RBAC + PBAC`
- SAP node retained across desktop, tablet and mobile diagrams.
- Unverified quotation approval states removed; quotation preparation retained.
- Services numbers replaced with dot markers; `COLLABORATION / 05 STEPS` changed to `COLLABORATION PROCESS`; CTA aligned to “Start a conversation”.
- Terminal design references updated: demo projects removed, OS removed, GitHub/LinkedIn marked confirmed, route list corrected.
- Design QA note updated from four selected projects to the single-project state.
- `DESIGN.pen` saved.

### Implementation

- Added `CaseStudyNav.astro` with desktop sticky nav, mobile `<details>` index, generated links, active-section state and hash-lock handling.
- Removed numbering from the rendered contents navigation and technical decisions.
- Added MDX section comments in English and Spanish.
- Corrected hybrid authorization terminology and removed approval-state claims in both locales.
- Updated the architecture diagram component to `AUTHORIZATION / Hybrid · RBAC + PBAC`.
- Removed service process numbers; added connected dot markers and updated the collaboration heading.
- Updated homepage projects to receive the published case-study set.
- Added tests for card actions, scrollspy, direct hashes, sticky boundaries, mobile contents, no-JS anchors, hybrid terminology, service markers and numbering absence.

## 4. Content corrections

- Authorization:
  - EN: “Hybrid authorization combining role-based access control (RBAC), grouped authorization policies (PBAC) and granular employee-level permission overrides.”
  - ES: “Autorización híbrida que combina el control de acceso basado en roles (RBAC), políticas de autorización agrupadas (PBAC) y permisos granulares a nivel de empleado.”
- Removed unverified approval workflows/states/views.
- Retained catalog management and quotation preparation at a high level.
- Clarified that authorization is enforced at the backend API layer.
- Stated that SAP Business One is external and not reimplemented.
- No metrics, customer data, pricing logic, internal endpoints or proprietary rules were added.

## 5. Scrollspy behavior and accessibility

- Contents links are generated from actual rendered `##` headings.
- Desktop nav is sticky at `88px` and stops at the article layout boundary before the footer.
- Active section uses orange text and a subtle 2px vertical accent indicator.
- `aria-current="location"` is applied to the active link only.
- No `aria-live` announcements are used for scroll-driven state.
- IntersectionObserver plus a passive scroll listener with `requestAnimationFrame` updates active state in both scroll directions.
- Direct hash navigation and browser history are handled with a hash-target lock that is cleared by real user scrolling.
- Mobile uses a native `<details>` summary showing the current section; selecting a link closes the index.
- No-JS anchor navigation remains functional.
- Headings use `scroll-margin-top` for the fixed header.
- Native smooth scrolling is retained; no custom motion was added, and reduced-motion behavior remains governed by the existing global rules.

## 6. Confidentiality audit

- No screenshots are published.
- No customer names, prices, quotation formulas, proprietary rules, internal endpoints, credentials or infrastructure details were added.
- The case study remains high-level and includes an explicit disclosure boundary.
- `ProjectMedia` remains the only media model; only `approved: true` media renders.
- No fake screenshots or placeholders were created.
- Pencil does not contain new confidential screenshots.

## 7. Before/after screenshot paths

- `test-results/phase0322/before/{en,es}-{case,services,projects,home}-{1440,390}.png`
- `test-results/phase0322/after/{en,es}-case-{1920,1440,1366,1280,834,402,390,320}.png`
- `test-results/phase0322/after/{en,es}-{services,projects,home}-{1440,390}.png`
- `test-results/phase0322/after/{en,es}-case-1440-active-{context,architecture,status}.png`
- `test-results/phase0322/after/{en,es}-case-390-contents-{collapsed,open}.png`

## 8. Actual regression results

```text
bun install --frozen-lockfile  PASS (no changes)
bun run lint                    PASS
bun run format:check            PASS
bun run check                   PASS
bun run validate:content        PASS
bun run test                    PASS (42/42)
bun run build                   PASS (12 static pages)
bun run test:e2e                PASS (141/141)
```

- Axe: zero serious/critical violations on all implemented routes, including the case study at 1440/390 in EN/ES.
- Lighthouse 13.7.0, local preview, headless Chromium:

| Page              | Locale | Performance | Accessibility | Best Practices | SEO | LCP   | CLS | TBT  |
| ----------------- | ------ | ----------- | ------------- | -------------- | --- | ----- | --- | ---- |
| Home              | EN     | 100         | 100           | 100            | 100 | 0.9 s | 0   | 0 ms |
| Projects          | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| DISAGS case study | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Services          | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Home              | ES     | 100         | 100           | 100            | 100 | 0.9 s | 0   | 0 ms |
| Projects          | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| DISAGS case study | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Services          | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |

Production canonical URLs and sitemap entries continue to use `https://lobilux.dev`.

## 9. Remaining limitations

- Pencil active-section states are static representative frames; live scroll behavior exists only in the implementation.
- The mobile expanded contents state is a separate design frame, not an interactive Pencil prototype.
- No approved screenshots have been supplied; media sections remain omitted.
- Firefox/WebKit are unavailable in the local Playwright cache; cross-browser verification was not performed.
- Owner visual approval remains open.
- Phase 03.3, résumé PDFs, README changes, contact Worker and deployment were not started.

### Design references not synchronized

- Multi-project catalog stress-test specimens remain intentionally as internal design references and still contain fictional sample content. They are not production routes.
- Future Writing, Uses, Lab and Contact page compositions remain future references; they are not implemented or published.

## 10. Acceptance checklist

| Criterion                                           | Status                  |
| --------------------------------------------------- | ----------------------- |
| Case study action on homepage and Projects          | PASS                    |
| Localized case-study links                          | PASS                    |
| Private source is non-clickable                     | PASS                    |
| Single-project catalog preserved                    | PASS                    |
| Case-study heading/contents numbering removed       | PASS                    |
| Meaningful section comments                         | PASS                    |
| Technical decision A/B/C markers removed            | PASS                    |
| Sticky desktop contents nav                         | PASS                    |
| Scrollspy active state both directions              | PASS                    |
| Direct hash navigation                              | PASS                    |
| Sticky nav stops before footer                      | PASS                    |
| Mobile collapsible contents                         | PASS                    |
| No-JS anchor navigation                             | PASS                    |
| `aria-current="location"`, no scroll aria-live      | PASS                    |
| Hybrid authorization terminology EN/ES              | PASS                    |
| Authorization represented as backend responsibility | PASS                    |
| SAP boundary in all responsive diagrams             | PASS                    |
| Unverified approval claims removed                  | PASS                    |
| Services numbering removed, markers added           | PASS                    |
| Mobile services composition                         | PASS                    |
| Permanent numbering rule documented                 | PASS                    |
| Terminal design references updated                  | PASS                    |
| Confidentiality audit                               | PASS                    |
| Full regression suite                               | PASS — 42 unit, 141 E2E |
| Lighthouse ≥95                                      | PASS — 100              |
| Owner visual approval                               | OPEN                    |
| Phase 03.3 / deploy / push / README                 | PASS — not started      |
