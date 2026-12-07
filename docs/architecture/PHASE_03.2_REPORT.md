# Phase 03.2 Delivery Report — Core Content Routes

**Status:** Implemented. Awaiting owner content and visual review.
**Date:** 2026-12-06
**Superseded in part by Phase 03.2.1:** the public project inventory and DISAGS case-study publication status changed. See `PHASE_03.2.1_REPORT.md`.
**Repository:** `LobiLux-Dev/LobiLux-Dev`
**Branch:** `main` (no push, no deployment)

---

## 1. Implemented routes and locale equivalents

| Page               | English            | Spanish               | Status                                               |
| ------------------ | ------------------ | --------------------- | ---------------------------------------------------- |
| About              | `/about`           | `/es/about`           | Implemented                                          |
| Projects catalog   | `/projects`        | `/es/projects`        | Implemented                                          |
| Project case study | `/projects/[slug]` | `/es/projects/[slug]` | Infrastructure implemented; 0 published case studies |
| Experience         | `/experience`      | `/es/experience`      | Implemented                                          |
| Services           | `/services`        | `/es/services`        | Implemented                                          |

The static build now produces 10 pages: homepage EN/ES plus the four Phase 03.2 route pairs. Dynamic case-study routes are generated only from published, non-draft MDX entries. No case study is currently published.

---

## 2. Architecture amendments

No architectural replacement was introduced.

- Added a reusable `src/components/pages/` layer shared by English and Spanish route files.
- Extended canonical `Profile` with `focusAreas` and `environment`.
- Added canonical About curiosity records in `src/data/about.ts`.
- Added canonical project category filter definitions in `src/data/projects.ts`.
- Added pure project helpers in `src/lib/projects.ts` for filtering, action visibility, and published case-study selection.
- Added a project MDX frontmatter field `scope`; `draft` remains the publication gate.
- Added a reusable accessible `ArchitectureDiagram` MDX component.
- Added `src/styles/pages.css`; no design tokens were changed.

---

## 3. Files created and modified

### Created

- `src/components/pages/PageHeader.astro`
- `src/components/pages/AboutPage.astro`
- `src/components/pages/ProjectsPage.astro`
- `src/components/pages/ProjectDetailPage.astro`
- `src/components/pages/ExperiencePage.astro`
- `src/components/pages/ServicesPage.astro`
- `src/components/mdx/ArchitectureDiagram.astro`
- `src/data/about.ts`
- `src/lib/projects.ts`
- `src/styles/pages.css`
- `src/pages/about.astro`
- `src/pages/projects/index.astro`
- `src/pages/projects/[slug].astro`
- `src/pages/experience.astro`
- `src/pages/services.astro`
- `src/pages/es/about.astro`
- `src/pages/es/projects/index.astro`
- `src/pages/es/projects/[slug].astro`
- `src/pages/es/experience.astro`
- `src/pages/es/services.astro`
- `src/content/projects/en/disags-erp.mdx` (draft)
- `src/content/projects/es/disags-erp.mdx` (draft)
- `tests/unit/projects.test.ts`
- `tests/e2e/routes.spec.ts`
- `docs/architecture/PHASE_03.2_REPORT.md`

### Modified

- `src/components/astro/Header.astro` — real routes, active states, localized contact anchor.
- `src/components/astro/Footer.astro` — localized route links and contact anchor.
- `src/components/astro/Hero.astro` — primary action to `/projects`; contact anchor localized.
- `src/components/astro/ProjectCard.astro` — catalog variant, heading level, published-case-study actions.
- `src/components/astro/ProjectsSection.astro` — `All projects` link.
- `src/components/astro/Timeline.astro` — `variant="page"` stacked composition.
- `src/components/islands/Terminal.tsx` — real-route navigation.
- `src/components/ui/Icon.astro` — `arrow-left`.
- `src/components/ui/LanguageSwitcher.astro` — preserves search query and hash.
- `src/content.config.ts` — optional project `scope`.
- `src/data/profile.ts`, `src/data/types.ts`, `src/data/schemas.ts` — About identity fields.
- `src/data/projects.ts` — category filter definitions.
- `src/data/site.ts` — real navigation/footer routes.
- `src/i18n/routes.ts` — localized homepage anchors.
- `src/i18n/ui.ts` — page metadata, filters, empty state, About, Services, case-study strings.
- `src/lib/terminal/registry.ts` — real routes in `cd` and `ls`.
- `src/lib/validation/content.ts` — About and project-category validation.
- `src/styles/app.css` — imports page styles.
- `tests/e2e/a11y.spec.ts`, `tests/e2e/home.spec.ts`, `tests/e2e/terminal.spec.ts`
- `tests/unit/content.test.ts`, `tests/unit/terminal.test.ts`
- `DESIGN.pen` — synchronized About and footer corrections.
- `docs/architecture/ROUTES.md`, `CONTENT_MODEL.md`, `IMPLEMENTATION_PLAN.md` — status/route updates.

`README.md` was not modified. No dependencies were added.

---

## 4. Canonical content-model changes

- `Profile.focusAreas` and `Profile.environment` added; validated by Zod.
- `AboutCuriosity` records added and validated for unique IDs, localized title and description.
- Project filter categories added: all, professional, personal, academic, open-source.
- Project category references are validated against the canonical filter set.
- Project MDX frontmatter accepts optional `scope` and remains draft-by-default.
- Case-study publication derives from `draft: false` plus locale parity; no duplicate publication flag exists.
- Services continue to use the existing canonical `summary`, `deliverables`, and `goodFit` fields. No pricing, guarantees, testimonials, or metrics were added.

---

## 5. Project catalog and filtering behavior

- The catalog renders all public projects from `src/data/projects.ts`, sorted by canonical `order`.
- Cards are rendered as Astro HTML; no catalog island is hydrated.
- Filters: All, Professional, Personal, Academic, Open source.
- Small vanilla JavaScript filters existing cards, updates `aria-pressed`, shows an honest empty state, and syncs `?category=` with `history.replaceState`.
- Invalid query values normalize to `all`.
- The unfiltered catalog is fully present without JavaScript; the filter controls are hidden under `noscript`.
- Empty categories show `No projects in this category` and a `Show all projects` reset action.
- Unit tests exercise filtering with 1, 4, 8, 12 and 20 fixture projects.
- No fixture content is published.
- Projects without images use the approved typographic cover; no empty image placeholders are rendered.
- Private work is labelled. Unavailable Lab entries and unpublished case studies are not linked.

---

## 6. Case-study implementation and publication status

- Dynamic English and Spanish routes exist at `/projects/[slug]` and `/es/projects/[slug]`.
- Routes are generated only from published MDX entries with `draft: false`.
- The detail template consumes canonical project metadata and rendered MDX content.
- Contents navigation is generated from actual `##` headings, with numbers derived from order. This prevents the previous contents/body numbering drift.
- Optional metadata sections render only when data exists.
- The draft DISAGS case study includes Context, Constraints, Responsibilities, Technical decisions, Architecture, Selected modules, Interfaces, Challenges & lessons, Status, and Related.
- The architecture component includes Client, API, Authorization, Data and SAP Business One nodes and is semantic HTML with a caption.
- **Published case studies: 0.** `/projects/disags-erp` and `/es/projects/disags-erp` return 404.
- The reusable template was verified with a temporary local draft-lift fixture: both DISAGS MDX files were set to `draft: false` locally, the build produced 12 pages, and the detail page rendered 10 generated contents entries and the SAP architecture node in both locales at 1440/834/390/320. The files were then restored to `draft: true`, the build returned to 10 pages, and both detail routes were absent. Nothing was committed as published.

---

## 7. DISAGS confidentiality decisions

- DISAGS remains represented only by the previously approved high-level summary and technology stack.
- No internal screenshots, endpoints, schemas, business rules, customer data, employee data, infrastructure details, credentials, or private repository URLs were added.
- The detailed case study exists only as `draft: true` in English and Spanish.
- The tablet case-study SAP diagram node was not changed in Pencil because the case study and diagram are not approved for publication.
- No employer information was inferred from repository or Pencil access.

### Owner content-approval checklist for DISAGS

- [ ] Employer confirms the high-level case-study narrative may be published.
- [ ] Employer confirms the architecture diagram may be published.
- [ ] Employer confirms the stack/scope metadata may be published.
- [ ] Owner confirms English copy.
- [ ] Owner confirms Spanish copy.
- [ ] Set `draft: false` in both locale MDX files only after the above.
- [ ] Re-run validation, build and visual review before publication.

Until every item is approved, the case study stays unpublished and unlinked.

---

## 8. Navigation changes

- Primary navigation now uses real routes: About `/about`, Projects `/projects`, Experience `/experience`, Services `/services`.
- The wordmark links to the localized homepage.
- `More` remains an accessible disclosure; no `/more` route.
- Contact remains a localized homepage anchor: `/#contact` or `/es#contact`.
- Writing, Uses and Lab are not exposed.
- Active navigation uses `aria-current="page"`; project detail paths would activate Projects.
- Desktop, mobile, no-JS and footer navigation use the same canonical route data.
- Language switching preserves the route, project slug, search query and hash.
- Terminal `cd` and `ls` use the real routes.
- Homepage hero action links to `/projects`; the homepage projects header now includes `All projects`.
- External GitHub and LinkedIn links remain unchanged.

---

## 9. Pencil references used

- About: `qGzeo`, `Jq5DB`, `k0mar`.
- Projects index: `kQpSr`, `fxxnx`, `k8UYZ`.
- Case study: `QFsZm`, `PX7Uk`, `h9P0Pv`.
- Experience: `ctaMM`, `MFsVG`, `SChEt`.
- Services: `YmwL6`, `Q2Uwi`, `Q1A8yy`.
- Shared footer and component references were inspected before synchronization.

---

## 10. Pencil synchronization details

`DESIGN.pen` was edited through Pencil MCP and saved.

Applied:

- Removed decorative `01–06` numbering from the About interest list in desktop, tablet and mobile frames.
- Replaced the unavailable About cross-links (Uses, Lab) with the available route set: Projects, Experience, Contact.
- Updated the shared page footers to the implemented route set: About, Projects, Experience, Services, Contact; Connect: LinkedIn, GitHub, Résumé.
- Restored the `EN / ES` footer language link after the footer column sync.
- Preserved the approved page compositions, typography and spacing.
- Did not modify the case-study numbering/diagram reference because the case study and diagram are not approved for publication. The implemented template corrects the numbering and includes the SAP node for future approved content.

Visual deviations intentionally retained:

- Pencil project cards show planned Case study/Lab entry actions; the implementation omits them until those routes are approved and implemented.
- Pencil shows the project empty-state specimen on the populated catalog; the implementation shows it only for a real empty result.
- Pencil footers now use the available-route content, matching the implemented shared footer.

---

## 11. Screenshots

### Route matrix

- `test-results/phase032/en-{about,projects,experience,services}-{1920,1440,1366,1280,834,402,390,320}.png`
- `test-results/phase032/es-{about,projects,experience,services}-{1920,1440,1366,1280,834,402,390,320}.png`
- 64 full-page route screenshots.

### Filter states

- `test-results/phase032/en-projects-filtered-professional.png`
- `test-results/phase032/en-projects-filtered-empty.png`

### Case-study verification fixture (not published)

- `test-results/phase032/case-study-fixture/{en,es}-{1440,834,390,320}.png`
- Captured with a temporary `draft: false` local fixture, then reverted to `draft: true`.

### Homepage regression

- `test-results/phase032/home-regression/{before,after}-{en,es}-{1440,834,390,320}.png`

### Pencil comparison

- Original references: `/tmp/opencode/phase032-pencil/`
- Synchronized About/footer references: `/tmp/opencode/phase032-pencil-final/`

Screenshots are ignored local artifacts; a Playwright run resets `test-results/`.

---

## 12. Visual deviations and reasons

- About cross-links use Projects, Experience and Contact instead of Services/Uses/Lab. Uses and Lab are Phase 03.3 and must not be exposed.
- Project cards omit Case study and Lab entry actions until those pages are approved and implemented. The high-level project summary remains.
- The project empty state appears only when a filter has no results, not permanently as in the design specimen.
- Case study page visuals are not published because DISAGS content is not approved.
- The 320 education heading retains the approved production type scale; the Pencil compact stress specimen uses a smaller size.

No other visual deviation was introduced.

---

## 13. Actual regression results

```text
bun install --frozen-lockfile   PASS (no changes)
bun run lint                    PASS (0 errors, 0 warnings)
bun run format:check            PASS
bun run check                   PASS (0 errors)
bun run validate:content        PASS (0 warnings)
bun run test                    PASS (39/39)
bun run build                   PASS (10 static pages)
bun run test:e2e                PASS (117/117)
```

Coverage added:

- Route availability and locale equivalents.
- Active navigation states.
- Homepage action route targets.
- Project filtering, URL state, empty state, reset, and language-switch preservation.
- No-JS catalog behavior.
- Unpublished case-study 404s.
- Sitemap route inclusion/exclusion.
- Experience group independence.
- About available-route links.
- Services service/process counts.
- Responsive contracts at 1440/834/390/320.
- Axe on all new routes.

---

## 14. Accessibility and performance findings

### Accessibility

- Axe: zero serious/critical WCAG A/AA violations on `/about`, `/projects`, `/experience`, `/services` at 1440 and 390 in EN/ES.
- Axe also remains clean on the homepage at 1920/1440/1366/1280/834/390/320 and the open mobile drawer.
- One `h1` per page; catalog cards use `h2`; Experience roles remain `h3` under a screen-reader section heading.
- Filters use native buttons, `aria-pressed`, a labelled group, visible focus and 44px targets.
- No-JS catalog content remains available.
- Reduced-motion behavior and existing focus styles are preserved.

### Lighthouse 13.7.0 — local preview, headless Chromium

| Page       | Locale | Performance | Accessibility | Best Practices | SEO | LCP   | CLS | TBT    |
| ---------- | ------ | ----------- | ------------- | -------------- | --- | ----- | --- | ------ |
| About      | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 30 ms  |
| Projects   | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 70 ms  |
| Experience | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 20 ms  |
| Services   | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 20 ms  |
| About      | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 90 ms  |
| Projects   | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 40 ms  |
| Experience | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 40 ms  |
| Services   | ES     | 98          | 100           | 100            | 100 | 0.8 s | 0   | 160 ms |

These are lab measurements against localhost, not production field data. The ES Services performance variance is TBT-only and was measured with the same local preview.

### Browser availability

- Chromium: available and tested.
- Firefox: unavailable in the local Playwright cache.
- WebKit: unavailable in the local Playwright cache.
- Cross-browser verification is therefore **not claimed**.

---

## 15. Homepage regression comparison

The approved Phase 03.1.1 homepage and the Phase 03.2 homepage were captured at 1440/834/390/320 in EN/ES.

- The only intentional visual change is the `All projects` link in the projects section header.
- At 1440 the link fits on the existing header row; below 1440 it adds 44px of section height.
- Hero, terminal, technology stack, experience composition, services, contact and footer content remain visually unchanged.
- Navigation hrefs and the hero primary href changed to real routes but preserve the approved appearance.
- No horizontal overflow was detected at any tested width.
- The restored experience section remains intact: professional rail and independent education block.

---

## 16. Remaining owner inputs

1. DISAGS case-study publication and employer approval.
2. Whether to publish any other case study (none currently has approved long-form content).
3. Owner review of the English and Spanish About/Projects/Services copy.
4. Confirmation of the About cross-link set (Projects, Experience, Contact).
5. Whether to add approved case-study media or diagrams later.
6. Production canonical host is confirmed as `https://lobilux.dev`; DNS attachment, `www` redirect, and deployment remain owner actions outside this phase.
7. Firefox/WebKit and manual screen-reader verification remain pending.

---

## 17. Acceptance criteria

| Criterion                                      | Status                                       |
| ---------------------------------------------- | -------------------------------------------- |
| /about EN/ES                                   | PASS                                         |
| /projects EN/ES                                | PASS                                         |
| /projects/[slug] EN/ES infrastructure          | PASS — 0 published case studies              |
| /experience EN/ES                              | PASS                                         |
| /services EN/ES                                | PASS                                         |
| Identical localized slugs                      | PASS                                         |
| Canonical data/MDX source of truth             | PASS                                         |
| Project filtering with JS                      | PASS                                         |
| Catalog accessible without JS                  | PASS                                         |
| Honest empty state                             | PASS                                         |
| Validated URL filter state                     | PASS                                         |
| No decorative project/service numbering        | PASS                                         |
| Published vs draft case studies                | PASS — draft gate enforced                   |
| DISAGS confidential content excluded           | PASS                                         |
| Case-study numbering/contents consistency      | PASS in template; Pencil reference deferred  |
| Dynamic case-study route generation            | PASS — verified with temporary local fixture |
| Real desktop/mobile navigation routes          | PASS                                         |
| Active navigation states                       | PASS                                         |
| Language switch preserves route/slug/query     | PASS                                         |
| Terminal navigation uses real routes           | PASS                                         |
| Sitemap includes implemented routes only       | PASS                                         |
| Metadata/canonical/hreflang                    | PASS on generated routes                     |
| Responsive 1920–320                            | PASS — screenshots and E2E                   |
| Axe serious/critical                           | PASS — zero                                  |
| Lighthouse ≥95 where applicable                | PASS — 98–100                                |
| Homepage regression                            | PASS — only All projects link changed        |
| Pencil synchronized and saved                  | PASS for About/footer; case study deferred   |
| No Phase 03.3 / Worker / PDF / README / deploy | PASS                                         |
| Owner visual and content approval              | OPEN                                         |

---

## 18. Recommended Phase 03.3 scope

Proceed only after owner review of Phase 03.2 copy and route behavior.

Phase 03.3 should implement:

- Writing index with an honest empty state.
- Article template kept unpublished until real content exists.
- Uses page using canonical technologies and environment data.
- Lab index and detail pages with honest `idea`/`exploring` statuses.
- Localized 404 pages.
- MDX components for callouts, code blocks, figures, decision tables and diagrams.
- Footer links for Writing/Uses/Lab only when the routes are publishable.

Do not publish DISAGS case-study content, résumé PDFs, the contact Worker, or Phase 03.4/03.5 work in Phase 03.3.

No push or deployment was performed.

---

## 19. Post-acceptance domain configuration

**Date:** 2026-12-07

- Production canonical URL confirmed: `https://lobilux.dev`.
- `www.lobilux.dev` permanently redirects to the apex; HTTPS is mandatory.
- `astro.config.ts` now falls back to `https://lobilux.dev` for production builds and `http://localhost:4321` for local development.
- CI builds and canonical tests use `SITE_URL=https://lobilux.dev`.
- `.env.example`, `.dev.vars.example`, `ROUTES.md`, `ARCHITECTURE.md`, `CONTENT_MODEL.md`, `IMPLEMENTATION_PLAN.md`, `DEPLOYMENT.md` and ADR-0002 were updated.
- Verified production build canonicals, hreflang and sitemap URLs use `https://lobilux.dev`; local dev still serves on localhost.
- DNS attachment, `www` redirect, Cloudflare custom-domain routing, HSTS and deployment remain owner actions and were not performed.
