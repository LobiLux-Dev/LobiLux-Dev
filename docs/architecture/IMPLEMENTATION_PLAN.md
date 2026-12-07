# Implementation Plan — LobiLux Portfolio

**Status:** Phase 03.0–03.2.3 implemented. Phase 03.1.1, the restored experience composition and Phase 03.2.2 functional outcomes are accepted. Phase 03.2.3 completes the identity, terminal-focus, collaboration-timeline and project-cover refinement pass; final owner visual review remains open. See `PHASE_03.2.3_REPORT.md`.
**Date:** 2026-12-07

## Phase 03.2.3 owner-requested refinements

- Add CETIS No. 80 technical education (2020–2023, completed) after the university entry; no invented certifications or coursework.
- Desktop homepage and Experience page use the existing two-column/stacked timeline with an internal education rail; About removes Location metadata and shows both institutions.
- Eligible desktop homepage visits receive terminal input focus after hydration with `preventScroll`; neutral typing activates the terminal only while the hero is visible. Escape dismisses focus; mobile never autofocuses; a persistent toggle disables auto-focus.
- Services collaboration becomes a horizontal Experience-style timeline on desktop and a vertical timeline on tablet/mobile, without decorative numbering or cards.
- Project covers support an optional approved background image through `ProjectMedia` (`cover.mediaId`) with a directional scrim and typographic fallback. No ERP screenshot is supplied or published.
- Stale Pencil terminal specifications are corrected: 360px desktop viewport, eleven public commands, no Tab autocomplete, and explicit initial/unfocused/mobile states.

## Phase 03.1 owner-approved amendments

- Pencil is a bidirectional, living design source. Implementation and design must be synchronized through Pencil MCP; visual/interaction changes must be represented in Pencil and saved. See ADR-0013.
- Contact handling uses `ContactInquiry` + `ContactDestination`; the initial destination is email. No CRM/queue/database/webhook/MCP infrastructure now. Production Worker is 03.4.
- The README terminal image (`assets/generated/fastfetch.svg`, optional PNG) is added to 03.5, not 03.1.
- Dependencies are approved pending actual installation/peer verification. Pin versions; commit `bun.lock`; no forced resolutions; supported Node in CI.
- Approved design corrections: 320 surname, 1366 hero/nav margins, control contrast, functional micro-typography, footer links/Contact, case-study numbering/SAP (when implemented), language selector, résumé actions.
- Typography guidelines: decorative metadata 10–11px, terminal labels 12px, navigation 14px, form labels 14px, body 16px. These are project guidelines, not WCAG minimums.
- Keep `More` as a disclosure; no `/more`. Add compact EN/ES selector.
- Primary hero action `Explore my work`; secondary `Download résumé` deferred until real PDFs exist.
- Writing and Lab remain hidden from public navigation until publishable content exists.
- Phase 03.1 does not require `DESIGN.pen` to remain unchanged; it requires synchronization. `README.md` remains unchanged.

This plan deliberately separates the visual review from implementation. Each phase ends with a review gate; no deployment happens without explicit owner approval.

---

## 1. Phase overview

| Phase | Scope                                            | Output                                                        | Gate                            |
| ----- | ------------------------------------------------ | ------------------------------------------------------------- | ------------------------------- |
| 03.0  | Audit, design inspection, technical architecture | This documentation set                                        | Owner approval to scaffold      |
| 03.1  | Foundation & homepage vertical slice             | Buildable Astro repo, tokens, shell, homepage, data model, CI | Owner visual + technical review |
| 03.2  | Core content routes                              | About, Projects index, Case study, Experience, Services       | Content + design review         |
| 03.3  | Content system routes                            | Writing, Article template, Uses, Lab, Lab detail, 404         | Content review                  |
| 03.4  | Terminal & contact                               | Full terminal, contact Worker, Turnstile, email delivery      | Security + UX review            |
| 03.5  | Résumé & README                                  | Both PDFs, README generator                                   | ATS + content review            |
| 03.6  | QA, performance, deployment                      | Accessibility/perf reports, Cloudflare deployment             | Owner go-live approval          |

Phases 03.2–03.6 can overlap only where files do not conflict. The order is intentional: the data model and design system must be stable before routes and generators.

---

## 2. Phase 03.1 — Foundation & Homepage Vertical Slice

### 2.1 Goal

Create the smallest complete vertical slice that proves the architecture:

- Astro 7 + React 19 + Tailwind v4 + TypeScript 6 strict.
- Design tokens, fonts, global CSS, background grid.
- Base layout, header, footer, skip link, language switch.
- Canonical data modules and i18n dictionaries.
- Homepage at 1440/834/390/320.
- Terminal island with the core allowlisted commands.
- Content collection configuration and one project pair (or empty state).
- Unit tests and CI that build the site.
- No deployment, no README overwrite; Pencil is synchronized and saved, not frozen.

### 2.2 Tasks

#### Repository and toolchain

- [ ] Create `package.json` with exact versions from `ARCHITECTURE.md` §5.1.
- [ ] Add `astro.config.ts`, `tsconfig.json` (`astro/tsconfigs/strictest`), `bun.lock`.
- [ ] Add `.gitignore` for `node_modules/`, `dist/`, `.astro/`, `.env`, `.dev.vars`, `test-results/`, `playwright-report/`, `public/resume.pdf`, `public/es/resume.pdf`.
- [ ] Add `.env.example` and `.dev.vars.example` with placeholders only.
- [ ] Add `src/env.d.ts` or `worker/env.d.ts` for typed env/worker bindings.
- [ ] Add ESLint + Prettier (with Astro support) and `lint`/`format:check` scripts.
- [ ] Verify `bun run build` with a minimal page before adding components.

#### Design system

- [ ] `src/styles/tokens.css` — colors, type, spacing, radii, borders, motion, widths.
- [ ] `src/styles/global.css` — reset, body, selection, focus, reduced motion, forced colors.
- [ ] `src/styles/grid.css` — blueprint grid.
- [ ] Astro Fonts API config for Space Grotesk, Geist, JetBrains Mono.
- [ ] `Button.astro`, `Link.astro`, `Tag.astro`, `Icon.astro`, `SectionHeader.astro`.
- [ ] Outlined name component/CSS with fallbacks.
- [ ] `Wordmark.astro`.

#### Layout and shell

- [ ] `BaseLayout.astro`: `lang`, meta, canonical, hreflang, fonts, skip link, header, footer.
- [ ] `Header.astro`: desktop nav, More disclosure, mobile `<dialog>` drawer, compact EN/ES language switch. Résumé action deferred/unavailable until 03.5.
- [ ] `Footer.astro`: wordmark, build note, corrected link columns including Contact, copyright, version, language switch.
- [ ] Small vanilla `nav.ts` for scroll border, dropdown Escape/outside click, drawer focus.
- [ ] `LanguageSwitcher.astro` preserving route, real links, accessible labels.
- [ ] `Seo.astro` / `seo.ts`.
- [ ] Writing/Lab hidden from navigation; no `/more` route.

#### Data and i18n

- [ ] `src/i18n/config.ts`, `ui.ts`, `routes.ts`, `utils.ts`.
- [ ] `src/data/site.ts`, `profile.ts`, `social.ts`, `technologies.ts`, `experience.ts`, `education.ts`, `services.ts`, `projects.ts`, `experiments.ts`, `resume.ts`.
- [ ] Type definitions in `src/data/types.ts`.
- [ ] Zod validation for critical data; a `validate:content` script.
- [ ] English/Spanish dictionaries with parity test.

#### Homepage

- [ ] `src/pages/index.astro` and `src/pages/es/index.astro`.
- [ ] `HomePage.astro` shared composition.
- [ ] Hero with grid, name, statement, actions, socials, terminal.
- [ ] Projects section + `ProjectCard.astro` + 4 records.
- [ ] Technology arsenal + `TechnologyItem.astro` + 9 categories.
- [ ] Experience timeline + `Timeline.astro`.
- [ ] Services rows + `ServiceRow.astro`.
- [ ] Contact CTA section.
- [ ] Footer.

#### Terminal

- [ ] `src/lib/terminal/types.ts`, `registry.ts`, `parser.ts`.
- [ ] Commands justified by scope: `fastfetch`, `help`, `whoami`, `stack`, `projects`, `contact`, `clear`, `ls`, `cd`.
- [ ] Defer `cat resume.pdf` until the PDF exists; do not link to a nonexistent file.
- [ ] `TerminalStatic.astro` server-rendered initial output.
- [ ] `Terminal.tsx` island with keyboard, history, bounded output.
- [ ] `src/lib/terminal/mark.ts` exact eight-line L.
- [ ] Unit tests for registry/parser/output bounds.

#### Content collections

- [ ] `src/content.config.ts` for projects, writing, lab.
- [ ] One project MDX pair (`en/es`) for DISAGS or the project index empty state.
- [ ] `render()` + MDX components if a project route is included in 03.1; otherwise defer route to 03.2.
- [ ] Locale parity test.

#### Contact foundation (no production Worker)

- [ ] Define `ContactInquiry`, `InquiryType`, and `ContactDestination` types.
- [ ] Define the Zod request schema and stable error codes.
- [ ] Unit-test validation/normalization with no network or email.
- [ ] Do not deploy/implement the production Worker in 03.1.

#### Pencil synchronization

- [ ] Inspect homepage frames `fNC64`, `HiMvh`, `CTJQW`, `b90OGK` and shell/foundation references.
- [ ] Apply approved corrections to the homepage frames: 320 surname, 1366 margins, footer links/Contact, language selector, deferred résumé action.
- [ ] Update foundation tokens/typography guidance for control contrast and functional micro-type.
- [ ] Export Pencil screenshots for comparison.
- [ ] Compare browser and Pencil at 1920/1440/1366/1280/834/390/320.
- [ ] Save `DESIGN.pen`; report exact changes.

#### CI

- [ ] `.github/workflows/ci.yml`: install, lint, format check, check, validate, test, build, upload artifact.
- [ ] No deploy job yet.
- [ ] Cache Bun and Playwright (Playwright added in 03.5; CI can install browsers then).
- [ ] Pin actions by commit SHA.
- [ ] Run on `pull_request`, `push` to `main`, `workflow_dispatch`.

### 2.3 Phase 03.1 acceptance criteria

A phase is accepted only when all of these are true:

#### Build and quality

- [ ] `bun install --frozen-lockfile` succeeds on a clean checkout.
- [ ] `bun run lint` and `bun run format:check` pass.
- [ ] `bun run check` passes (`astro check` + `tsc --noEmit`).
- [ ] `bun run validate:content` passes.
- [ ] `bun run test` passes.
- [ ] `bun run build` produces static `dist/` with `/` and `/es` homepage routes.
- [ ] No TypeScript `any`, no `@ts-ignore`, no `eval`/`Function`.
- [ ] CI is green.

#### Visual

- [ ] Homepage matches the approved 1440 composition: nav, hero, grid, outlined name, terminal, projects, arsenal, timeline, services, contact, footer.
- [ ] Tablet 834 and mobile 390 match the approved stacking and type scale.
- [ ] 320 has no horizontal overflow; all sections present; L mark exact; surname legible.
- [ ] Tokens are centralized; no arbitrary hex outside `tokens.css` (print CSS excepted).
- [ ] Buttons use near-black text on orange; no white-on-orange.
- [ ] Focus rings visible on every interactive element.
- [ ] Reduced-motion mode has no entrance motion and a static cursor.
- [ ] Owner has reviewed screenshots at 1440/834/390/320.

#### Structure and content

- [ ] All homepage copy comes from data/i18n, not hardcoded in templates.
- [ ] Hero, terminal, timeline, and project cards read the same records.
- [ ] English and Spanish routes exist for the homepage; language switch preserves route.
- [ ] Compact EN/ES selector is present on desktop and mobile with real links.
- [ ] Canonical and hreflang are correct for the configured `SITE_URL`.
- [ ] No invented content, metrics, links, or contact details.
- [ ] DISAGS content remains high-level and approved.
- [ ] Writing and Lab are absent from public navigation.
- [ ] No `/more` route.
- [ ] No hero/résumé link points to a nonexistent PDF.

#### Terminal

- [ ] Initial fastfetch output is present in server-rendered HTML.
- [ ] Commands are allowlisted; no network, filesystem, shell, or dynamic import.
- [ ] `help`, `whoami`, `stack`, `projects`, `contact`, `clear`, `ls`, `cd` work.
- [ ] Keyboard: Enter, ↑/↓, Ctrl+L, Escape.
- [ ] Output is bounded and scrolls inside the terminal.
- [ ] Résumé-related commands are deferred until the PDF exists; no misleading link.
- [ ] Accessible label and `aria-live` present.
- [ ] Terminal is not required for navigation or essential information.

#### Shell

- [ ] Skip link works.
- [ ] Desktop More dropdown works with keyboard and Escape.
- [ ] Mobile drawer traps focus, closes on Escape, returns focus.
- [ ] Header height stable on scroll; border appears after 8px.
- [ ] Footer includes Contact (or the approved correction) and language switch.

#### Accessibility

- [ ] One `h1` per page; correct heading hierarchy.
- [ ] All images/icons have appropriate alt/aria treatment.
- [ ] Axe scan on `/` and `/es`: no serious/critical violations.
- [ ] Keyboard walkthrough documented.
- [ ] 44px targets on mobile.
- [ ] No color-only state.

#### Visual and Pencil parity

- [ ] Playwright covers 1920/1440/1366/1280/834/390/320 in English and Spanish.
- [ ] No horizontal overflow; no outlined-name overlap; nav/hero margins consistent.
- [ ] Browser screenshots compared with Pencil homepage frames.
- [ ] Approved corrections (320 surname, 1366 margins, footer, language selector, deferred résumé action, control contrast, micro-type) are represented in Pencil and saved.
- [ ] Design deviations are documented with reasons.

#### Scope discipline

- [ ] `assets/tech/` and `README.md` unchanged.
- [ ] `DESIGN.pen` synchronized (not frozen) and saved.
- [ ] No deployment, no remote push.
- [ ] No contact email sent; no production secrets.
- [ ] No unused dependencies.
- [ ] New unresolved decisions recorded in the ADRs/plan.

### 2.4 Out of scope for 03.1

- Full About/Projects/Experience/Services pages (03.2).
- Writing/Lab/Uses/404 content (03.3).
- Live contact Worker/Turnstile/Resend (03.4).
- Résumé PDFs and README generator (03.5).
- Lighthouse/performance sign-off and deployment (03.6).
- Terminal easter eggs/advanced autocomplete.

---

## 3. Phase 03.2 — Core content routes

### 3.1 Scope

- About page (desktop/tablet/mobile).
- Projects index with filters and empty state.
- Project case study template + DISAGS content (subject to approval).
- Experience page.
- Services page.
- Cross-links and footer corrections.

### 3.2 Acceptance criteria

- [ ] All routes exist in EN/ES with identical slugs.
- [ ] Content comes from data/MDX; no duplicated copy.
- [ ] Project filters work with JS disabled (all projects visible) and with JS (category filtering).
- [ ] Empty category state is honest.
- [ ] Case study numbering is consistent; Interfaces section present or contents corrected; tablet diagram includes SAP.
- [ ] No DISAGS confidential data.
- [ ] Axe and keyboard checks pass for all new routes.
- [ ] Lighthouse accessibility ≥95 on new routes.
- [ ] Visual review at 1440/834/390/320.

---

## 4. Phase 03.3 — Content system routes

### 4.1 Scope

- Writing index with true empty state; article template unpublished.
- Uses page.
- Lab index and detail (honest statuses).
- 404 localized.
- MDX components (callout, code block, figure, decision table, architecture diagram).

### 4.2 Acceptance criteria

- [ ] No draft article is published.
- [ ] Writing page shows an honest empty state; search/filter does not imply content.
- [ ] Lab entries show `idea`/`exploring`; no results/metrics.
- [ ] Lab detail only exists when a body exists.
- [ ] 404 returns 404 status and is localized.
- [ ] MDX content validates at build; heading hierarchy is correct.
- [ ] Code blocks are accessible and copyable.
- [ ] No fabricated content.

---

## 5. Phase 03.4 — Terminal & contact

### 5.1 Scope

- Complete terminal commands, history, autocomplete (optional), localized output, mobile chips.
- Contact form UI with Turnstile test keys.
- `POST /api/contact` Worker with Zod, Turnstile, rate limit, honeypot, provider abstraction.
- Resend integration behind env; no live email until owner confirms.
- Unit tests for validation/security; E2E with mocked API.
- Local dev proxy for `/api`.

### 5.2 Acceptance criteria

- [ ] Terminal command registry is the only execution path; no eval/network/shell.
- [ ] All commands localized and bounded.
- [ ] Terminal works at 320/390/834/1440; keyboard complete.
- [ ] Contact form validates client and server side; errors localized.
- [ ] Worker rejects wrong method/content-type/origin/size/invalid JSON.
- [ ] Turnstile server verification with action/hostname checks.
- [ ] Honeypot silently drops bots.
- [ ] Rate limit returns 429 with retry guidance.
- [ ] Fixed recipient; visitor Reply-To; escaped HTML; no logs with PII.
- [ ] No message persistence.
- [ ] Tests cover success, validation failure, Turnstile failure, rate limit, provider failure.
- [ ] No production secrets in repo or CI logs.

---

## 6. Phase 03.5 — Résumé & README

### 6.1 Scope

- Print layouts EN/ES.
- Playwright PDF generation + verification.
- `/resume.pdf`, `/es/resume.pdf`.
- README generator with markers, check/write modes, tests.
- Deterministic README terminal image from canonical profile data:
  - `assets/generated/fastfetch.svg` (self-contained, no JS/external resources).
  - Optional `assets/generated/fastfetch.png` compatibility fallback.
  - Exact L artwork, terminal window, orange accent.
  - Meaningful alt text.
  - Verify GitHub rendering; PNG fallback if needed.
- CI PDF step, README drift check, and image drift check.
- Do not apply README markers or image references to the existing profile README without owner approval.

### 6.2 Acceptance criteria

- [ ] Both PDFs generate in CI from canonical data.
- [ ] PDFs are single-column, selectable text, real links, ATS-friendly headings.
- [ ] `pdftotext` finds name, role, experience, education.
- [ ] PDFs have no private data unless approved.
- [ ] Public URLs resolve and are downloadable from mobile/desktop.
- [ ] README generator is deterministic and idempotent.
- [ ] `--write` preserves manual content outside markers.
- [ ] `--check` fails on drift once markers exist.
- [ ] Workflow cannot create a commit loop.
- [ ] Terminal SVG is generated from canonical profile data, self-contained, escaped, and renders on GitHub.
- [ ] PNG fallback is generated/verified if needed.
- [ ] README alt text is meaningful.

---

## 7. Phase 03.6 — QA, performance, deployment

### 7.1 Scope

- Full accessibility audit (axe + manual keyboard + screen reader spot check).
- Lighthouse CI and Web Vitals.
- Cross-browser check (Chromium, Firefox, WebKit).
- 320/390/834/1440 visual regression.
- Cloudflare preview deployment; then production.
- Monitoring/logging; rollback plan.
- Security review.

### 7.2 Acceptance criteria

- [ ] Lighthouse Performance ≥95, Accessibility ≥95 on representative pages.
- [ ] LCP ≤2.5s, CLS ≤0.1, INP ≤200ms in lab conditions; record actual values.
- [ ] WCAG 2.2 AA checklist complete; no serious/critical axe issues.
- [ ] Keyboard-only walkthrough complete.
- [ ] Reduced motion and forced colors verified.
- [ ] All routes 200/404/429 behavior verified.
- [ ] `_headers` security headers verified on static and Worker responses.
- [ ] PDFs regenerate on content change and deploy.
- [ ] README workflow safe.
- [ ] Rollback documented and tested.
- [ ] Owner signs off on content, design, privacy, and deployment.

---

## 8. Test plan

### 8.1 Unit (Vitest)

| Area     | Tests                                                                                    |
| -------- | ---------------------------------------------------------------------------------------- |
| Data     | unique IDs, references resolve, dates valid, no placeholders, no unapproved contact data |
| i18n     | key parity, no empty strings, route slug parity, language switch path                    |
| Terminal | registry allowlist, parser limits, unknown command, output bounds, no eval               |
| Contact  | Zod schema, size limit, honeypot, origin check, error code mapping                       |
| README   | deterministic output, marker preservation, idempotence, no loops                         |
| Résumé   | section selection, inclusion flags, no private fields                                    |
| SEO      | canonical/hreflang generation                                                            |

### 8.2 E2E (Playwright)

| Area          | Tests                                                            |
| ------------- | ---------------------------------------------------------------- |
| Navigation    | all routes, active state, skip link, footer/Contact              |
| i18n          | switch preserves route/slug, metadata, 404 locale                |
| Terminal      | core commands, keyboard, history, clear, mobile chips            |
| Contact       | validation, submitting, success, failure, Turnstile reset (mock) |
| Projects      | filters, empty state, card actions                               |
| PDFs          | links, content-type, text extraction                             |
| Responsive    | 320/390/834/1440 no horizontal overflow                          |
| Motion        | reduced motion, no entrance animation                            |
| Accessibility | axe, focus order, dialog trap, form errors                       |

### 8.3 Manual

- Screen reader spot check (NVDA/VoiceOver) on home, projects, contact.
- Keyboard-only walkthrough.
- Zoom 200%/400%.
- Forced colors.
- Slow 3G / CPU throttling.
- PDF opening on iOS/Android/desktop.
- ATS import check with a common parser (owner-approved).

---

## 9. Dependencies and sequencing

```text
03.1 Foundation
  ├── 03.2 Core routes
  │     ├── 03.3 Content routes
  │     └── 03.4 Terminal + contact
  ├── 03.5 Résumé + README
  └── 03.6 QA + deploy
```

- 03.2 depends on data model, tokens, shell, and project metadata.
- 03.3 depends on content collections and the article layout.
- 03.4 depends on contact copy, env decisions, and Turnstile keys.
- 03.5 depends on stable data and print styling.
- 03.6 depends on all implemented routes.

---

## 10. Risks and mitigations

| Risk                             | Impact                    | Mitigation                                                                                              |
| -------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------- |
| Design inconsistencies           | Visual drift, rework      | Resolve the list in `DESIGN_HANDOFF.md` §11 before/at 03.1 review.                                      |
| Astro 7 / TS 6 ecosystem novelty | Build failures            | Scaffold minimal project first; pin versions; verify `@astrojs/check` early.                            |
| TypeScript 7 peer mismatch       | Check fails               | Pin TS 6.0.3; revisit later.                                                                            |
| Micro-type readability           | Accessibility/usability   | Minimum 9–10px functional labels; owner approval.                                                       |
| Control-border contrast          | WCAG failure              | Use `#646464` for essential controls.                                                                   |
| 320 outline overlap              | Visual defect             | Fix CSS; visual review.                                                                                 |
| DISAGS confidentiality           | Legal/employment risk     | Employer-authorized high-level case study; sanitized screenshots only; final review before publication. |
| Contact spam                     | Inbox abuse               | Turnstile + honeypot + rate limit; monitor.                                                             |
| Rate limiting approximate        | Bursts possible           | Turnstile primary; WAF rule as backup.                                                                  |
| Email deliverability             | Lost inquiries            | SPF/DKIM/DMARC; test provider; fallback contact channel.                                                |
| PDF/ATS variance                 | Résumé parsing issues     | Pin Playwright; text checks; manual ATS test.                                                           |
| README CI loop                   | Commit spam               | `GITHUB_TOKEN` + `[skip ci]` + paths-ignore + bot guard.                                                |
| Public repo secret leak          | Security incident         | `.gitignore`, secret scanning, review checklist, no secrets.                                            |
| Third-party logo licensing       | Legal                     | Verify provenance; trademark notice; do not relicense.                                                  |
| Domain configured                | Canonical/PDF links drift | Use `SITE_URL=https://lobilux.dev`; `www` redirects to the apex.                                        |
| Fonts API network at build       | CI flakiness              | Cache fonts; fallback to vendored WOFF2 if needed.                                                      |
| No database                      | No message history        | Accepted by spec; email is the record; owner inbox.                                                     |

---

## 11. Definition of done (project)

- All routes implemented in EN/ES.
- All content validated and owner-approved.
- Terminal and contact endpoint secure and accessible.
- Both résumés generated and verified.
- README generator adopted with markers (owner-approved).
- CI/CD green; deployment reproducible.
- Lighthouse/accessibility targets met or documented with owner acceptance.
- No secrets, no confidential data, no invented content.
- Documentation updated; ADR statuses reflect decisions.
- Owner signs off.

---

## 12. Deferred owner inputs (do not block 03.1)

These are intentionally deferred and use safe placeholders/omissions:

1. Production canonical host is confirmed as `https://lobilux.dev`; remaining work is DNS/Cloudflare attachment, which is outside this repository task.
2. Cloudflare account/Worker name; deployment.
3. Email provider, recipient, sender configuration.
4. DNS records.
5. Final public social links (LinkedIn, email, Twitter/X).
6. Final résumé content selection.
7. Final code license.
8. Technology-logo licensing verification.
9. Detailed DISAGS case-study approval.
10. Whether Writing/Lab publishable content exists.
11. Whether to add a privacy note for contact data.
12. Final favicon/OG image/wordmark status.

Approved in Phase 03.1: architecture, dependency stack, design corrections, language selector, footer correction, micro-typography guidelines, control contrast, no `/more`, conditional Writing/Lab, and the contact `ContactInquiry`/`ContactDestination` model.
