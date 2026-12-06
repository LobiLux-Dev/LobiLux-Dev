# Phase 03.1.1 Delivery Report — Visual Refinement & Interaction Polish

**Status:** Implemented. Awaiting owner visual approval.
**Date:** 2026-12-05
**Repository:** `LobiLux-Dev/LobiLux-Dev`
**Branch:** `main` (no push, no deployment)

---

## 1. Visual corrections completed

- Removed `SCROLL / 02` and `GRID 18 × 80 · CONTENT 1280` from the hero in all production page instances.
- Preserved the blueprint grid, corner marks, section comments, vertically balanced hero, and Industrial Editorial identity.
- Removed footer `ARCH LINUX · ZED` and `v0.1 / phase 03.1` metadata.
- Renamed footer `INDEX` to `// CONNECT`; Site label is now `// SITE`.
- Removed development-status copy from the contact section.
- Added LinkedIn as a confirmed public social link.
- Refined terminal width, field set, palette, wrapping, hint, and caret.
- Removed all visitor-facing implementation-phase wording found in the homepage audit.
- Preserved the existing editorial compositions and page order.

---

## 2. Terminal layout changes

- Desktop terminal target increased from 500px to **580px** at ≥1360px; 500px at 1200–1359px; 660px tablet; 350px mobile; 280px at 320px.
- Hero grid updated: 580px terminal + 48px gap at desktop; left identity column remains wide enough for the 104px name.
- Terminal height reduced to **360px desktop**, **340px mobile**, **320px at 320px** to reduce dead space while keeping a stable layout.
- Visible fastfetch fields reduced to:
  - Name
  - Alias
  - Role
  - Education
  - University
  - Focus
  - Interests
  - Status
- Removed from the visible terminal only: Location, OS, Editor. They remain in canonical profile/site data for future Uses/contexts.
- Identity values wrap naturally; `text-overflow: ellipsis` and `white-space: nowrap` removed.
- Color palette moved below the L/identity block, rendered as one horizontal row of **8 swatches at 14×14px**.
- Initial fastfetch output scrolls to the top; subsequent command output scrolls to the bottom.
- Command history remains internally scrollable and bounded.
- Terminal window identity, hostname `lobilux@archlinux`, orange accent, and exact eight-line L are preserved.
- Long Spanish values wrap without clipping.

---

## 3. Root cause of the cursor positioning issue

The previous implementation placed a decorative cursor `<span>` as a sibling after a `flex: 1` input. Because the input expanded to fill the remaining row, the decorative cursor was laid out at the **right edge of the input**, not at the text insertion point. The input also had a placeholder, so the empty prompt did not visually terminate immediately after `$`.

This was a layout/caret-model problem, not a keyboard-event problem.

---

## 4. Cursor implementation and keyboard behavior

- Native accessible `<input>` retained; native caret is hidden with `caret-color: transparent`.
- A synchronized block caret overlay is rendered at the measured text insertion position.
- Measurement uses a hidden mirror span with the same font, padding, and line-height, combined with `selectionStart`, `selectionEnd`, and `input.scrollLeft`.
- Behavior:
  - Empty prompt: block immediately after `lobilux@archlinux:~$`.
  - Typing: block follows the typed text.
  - Arrow keys, Home, End, mouse clicks, and selection changes update the overlay.
  - Selected ranges hide the overlay; native selection highlight remains.
  - Blur with text hides the caret; empty idle prompt shows the block at the start.
  - Long commands: caret is clamped to the visible input edge and follows input scrolling.
- One visible cursor only; native caret is transparent.
- Native input still owns editing, selection, password-manager/autofill behavior, and accessibility.
- Keyboard behavior preserved: Enter, ↑/↓ history, Ctrl+L, Escape, Home/End, selection.
- Reduced motion: custom caret animation disabled.

---

## 5. Canonical data changes

- Added LinkedIn to `src/data/social.ts`:
  - `id: 'linkedin'`
  - `href: 'https://www.linkedin.com/in/luis-sanchez-vazquez/'`
  - `approvedForResume: true`
  - `approvedForReadme: true`
- Added LinkedIn to shared footer index links.
- Location, OS, and Editor remain in canonical profile/education data; only the terminal field projection changed.
- No invented social profiles were added.
- `README.md` was not modified.

---

## 6. LinkedIn integration

Confirmed URL used in:

- Homepage hero social links.
- Footer `// CONNECT` column.
- Contact section primary CTA (`Connect on LinkedIn`).
- Terminal `contact` command output.

The URL exists once in canonical data and is consumed by components/derived outputs. No LinkedIn API integration.

---

## 7. Footer and contact refinements

- Footer:
  - `// SITE` and `// CONNECT` labels.
  - LinkedIn, GitHub, and disabled Résumé in Connect.
  - GitHub retained as secondary professional link.
  - `DESIGNED & ENGINEERED BY ME.` retained; Arch Linux/Zed removed.
  - Version/phase label removed.
  - Language selector retained.
  - Copyright retained.
- Contact:
  - Primary CTA: `Connect on LinkedIn` / `Conecta en LinkedIn`.
  - Secondary CTA: GitHub.
  - Copy now mentions LinkedIn or GitHub.
  - Removed “The inquiry form arrives with the contact system…” and equivalents.
  - No claim that the contact form is operational.
  - Editorial headline/composition preserved.
- Résumé remains disabled and has no `href` to a nonexistent PDF.

---

## 8. Pencil synchronization details

Pencil MCP was available. `DESIGN.pen` was updated and saved.

Applied:

- Removed 8 hero annotation text nodes (`SCROLL / 02`, `GRID 18 × 80`) from desktop, 1366, 1920, and 1280 hero frames.
- Removed 21 terminal identity rows containing Location, OS, or Editor across terminal masters and homepage copies.
- Updated terminal widths:
  - 1440 hero: identity 652, terminal 580, gap 48.
  - 1366: identity 578, terminal 580.
  - 1920: identity 652, terminal 580.
  - 1280: identity 572, terminal 500.
  - Tablet 660, mobile 350, 320 280.
  - Terminal master `vj3Sw`: 580.
- Enlarged terminal swatches to 14×14 and gap 4 across terminal palettes; one horizontal row.
- Rebuilt the 320 compact terminal identity with all eight retained fields, removed OS, added the palette row, and placed the prompt/cursor correctly.
- Added LinkedIn to hero social rows (desktop, tablet, mobile, 320) and footer Connect columns.
- Updated contact copy and CTA to LinkedIn; channels row now `LINKEDIN · GITHUB`.
- Changed footer labels to `// SITE` and `// CONNECT`; added LinkedIn; retained GitHub/Résumé/EN-ES.
- Removed `ARCH LINUX · ZED` and `v2.0` from shared footer references across page instances.
- Kept terminal hostname, exact L artwork, terminal window bar, and orange accent.
- Added/updated the shell documentation note from Phase 03.1.
- Synchronized shared footer labels across 36 secondary-page footer references (`// SITE`, `// CONNECT`) and removed legacy Arch/Zed and version metadata from those references. Secondary link lists remain part of the future shared-footer implementation in 03.2.

Saved state: `DESIGN.pen` saved successfully. Diff against the original design artifact: 524 insertions / 1517 deletions, primarily shared footer/terminal metadata removals.

Not fully synchronized:

- Secondary page compositions (not implemented in 03.1.1).
- The 320 Pencil project frame still uses one project-card specimen while the implementation renders all four cards.
- Component masters remain partly composed rather than fully instanced.
- Hover/focus/keyboard states are implemented/tested in code but not represented as every static Pencil variant.

---

## 9. Additional internal annotations removed

The production audit also removed/changed:

- `The inquiry form arrives with the contact system. Until then, GitHub is the direct channel.`
- `Résumé PDF is generated in a later phase.`
- `That route is not available in this phase.`
- `Available later` → `Available soon`.
- `ARCH LINUX · ZED` from footer build note.
- `v0.1 / phase 03.1` from footer.
- `SCROLL / 02` and grid specification notes from the hero.
- Long permanent keyboard-shortcut hint replaced by:
  - EN: `Type help to discover available commands.`
  - ES: `Escribe help para descubrir los comandos disponibles.`
- Detailed keyboard shortcuts remain in the `help` command output.

Intentional technical content retained: `// whoami`, `// projects`, `// tech_stack`, terminal commands, terminal hostname, L mark, technical labels, and project/experience metadata.

---

## 10. Before/after screenshots

### Homepage — before (Phase 03.1)

- `test-results/before-03.1.1/en-1440.png`
- `test-results/before-03.1.1/es-1440.png`
- All 14 before images at 1920/1440/1366/1280/834/390/320, EN/ES.

### Homepage — after (Phase 03.1.1)

- `test-results/visual/en-1440.png`
- `test-results/visual/es-1440.png`
- All 14 after images at 1920/1440/1366/1280/834/390/320, EN/ES.

### Dedicated terminal states — after

- `test-results/terminal/initial-en.png`
- `test-results/terminal/empty-prompt-en.png`
- `test-results/terminal/typed-en.png`
- `test-results/terminal/executed-en.png`
- `test-results/terminal/initial-es.png`
- `test-results/terminal/mobile-320.png`

### Pencil comparison

- Before: `test-results/pencil-before/{desktop,tablet,mobile,320}.png`
- After: `test-results/pencil-after/{desktop,tablet,mobile,320,terminal}.png`

These are generated artifacts under ignored `test-results/`; CI uploads them. The local preview is available at `http://127.0.0.1:4321`.

---

## 11. Actual regression test results

```text
bun run lint                      PASS (0 errors, 0 warnings)
bun run format:check              PASS
bun run check                     PASS (0 errors)
bun run validate:content          PASS (0 warnings)
bun run test                      PASS (28/28)
bun run build                     PASS (2 static pages)
bun run test:e2e                  PASS (42/42)
```

Lighthouse 13.7.0, headless Chrome 159, local static preview, default mobile emulation:

| Locale  | Performance | Accessibility | Best Practices | SEO | LCP    | CLS | TBT  |
| ------- | ----------- | ------------- | -------------- | --- | ------ | --- | ---- |
| English | 100         | 100           | 100            | 100 | 0.91 s | 0   | 0 ms |
| Spanish | 100         | 100           | 100            | 100 | 0.90 s | 0   | 0 ms |

Axe: zero WCAG A/AA violations at 1440/834/390/320 in both locales.

Verified assertions:

- LinkedIn URL present in hero, footer, contact, terminal.
- No internal hero annotations.
- Revised fastfetch field set; no Location/OS/Editor.
- No identity value truncation; no ellipsis.
- Single-row 8-swatch palette.
- Block caret follows text; Home/End/selection; native caret hidden.
- Terminal width 560–600px at 1440px.
- Contact CTA and footer content.
- EN/ES localization.
- No horizontal overflow.
- No serious/critical Axe findings.
- No-JS essential navigation/content.

Assumptions/not verified:

- Cross-browser caret rendering (Chromium only).
- Manual screen-reader walkthrough.
- Owner visual acceptance against Pencil.
- Exact Lighthouse variance across runs; values are lab measurements, not field data.

---

## 12. Remaining limitations

- Secondary pages are not implemented or synchronized.
- Contact Worker and form are not implemented; LinkedIn/GitHub are the provisional channels.
- Résumé PDFs are not generated; action remains disabled.
- README generator/terminal image remains deferred.
- Pencil 320 project catalog still uses one card specimen.
- Pencil component masters are not fully instanced.
- Manual screen-reader and Firefox/WebKit checks are pending.
- No deployment, domain, Cloudflare configuration, or secrets.
- No field INP measurement.

---

## 13. Files modified

- `src/components/islands/Terminal.tsx` — refined fastfetch, width, palette, hint, synchronized caret, initial scroll.
- `src/styles/terminal.css` — terminal geometry, wrapping, palette, caret, reduced motion.
- `src/styles/homepage.css` — terminal column width and hero grid; removed hero annotations.
- `src/components/astro/Hero.astro` — removed annotations; LinkedIn socials.
- `src/components/astro/ContactSection.astro` — LinkedIn primary/GitHub secondary; removed development note.
- `src/components/astro/Footer.astro` — LinkedIn, `// SITE`/`// CONNECT`, removed version.
- `src/components/astro/Header.astro` — removed More development note.
- `src/components/ui/Icon.astro` — LinkedIn icon.
- `src/data/social.ts` — LinkedIn canonical link.
- `src/data/site.ts` — footer LinkedIn and ordering.
- `src/data/resume.ts` — removed phase wording.
- `src/i18n/ui.ts` — terminal/contact/footer copy, short hints, LinkedIn label.
- `src/lib/terminal/registry.ts` — refined field set, LinkedIn contact output, help hint.
- `tests/unit/content.test.ts` — LinkedIn canonical assertions.
- `tests/unit/terminal.test.ts` — refined field set.
- `tests/e2e/home.spec.ts` — annotations, LinkedIn, contact, footer, caret tests.
- `tests/e2e/terminal.spec.ts` — field set, width, palette, no truncation, caret, screenshot states, LinkedIn contact.
- `DESIGN.pen` — synchronized refinements and saved.
- `AGENTS.md`, architecture docs, this report.

No new dependencies were added.

---

## 14. Updated acceptance criteria

| Criterion                                                          | Status                                                                |
| ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| Remove SCROLL/GRID annotations                                     | PASS                                                                  |
| Preserve grid/crosshairs/section comments/hero balance             | PASS                                                                  |
| Remove Location/OS/Editor from fastfetch                           | PASS                                                                  |
| Retain Name/Alias/Role/Education/University/Focus/Interests/Status | PASS                                                                  |
| Terminal width 560–600px on wide desktop                           | PASS — 580px                                                          |
| Responsive terminal widths                                         | PASS                                                                  |
| Exact eight-line L                                                 | PASS                                                                  |
| No identity truncation/ellipsis                                    | PASS                                                                  |
| Long values wrap; Spanish readable                                 | PASS                                                                  |
| One-row palette, 14–18px swatches                                  | PASS — 14px                                                           |
| Reduce empty terminal space                                        | PASS — 360/340/320px                                                  |
| Internal scroll/history                                            | PASS                                                                  |
| Cursor at insertion point                                          | PASS — synchronized block caret                                       |
| Empty prompt caret                                                 | PASS — verified in screenshot                                         |
| Typed caret follows text                                           | PASS                                                                  |
| Home/End/selection/arrows                                          | PASS                                                                  |
| One visible cursor                                                 | PASS — native caret transparent                                       |
| Reduced motion                                                     | PASS                                                                  |
| Short localized hint                                               | PASS                                                                  |
| LinkedIn canonical URL                                             | PASS                                                                  |
| LinkedIn in hero/footer/contact/terminal                           | PASS                                                                  |
| Contact CTA LinkedIn, GitHub secondary                             | PASS                                                                  |
| Remove contact development note                                    | PASS                                                                  |
| Footer remove Arch/Zed/version                                     | PASS                                                                  |
| Footer `// SITE` / `// CONNECT` + LinkedIn                         | PASS                                                                  |
| Production copy audit                                              | PASS                                                                  |
| Pencil homepage synchronization                                    | PASS — annotations, terminal, LinkedIn, footer, contact, 320 terminal |
| Pencil secondary-page synchronization                              | OPEN — pages not implemented                                          |
| Pencil 320 project card count                                      | PARTIAL — one card specimen                                           |
| Regression suite                                                   | PASS — 28 unit, 42 E2E                                                |
| Screenshots at required widths                                     | PASS                                                                  |
| Dedicated terminal screenshots                                     | PASS — 6 states                                                       |
| No horizontal overflow                                             | PASS                                                                  |
| Axe serious/critical                                               | PASS — zero violations                                                |
| No new dependencies                                                | PASS                                                                  |
| No secondary routes/Worker/PDF/README/deploy                       | PASS                                                                  |

---

## 15. Recommended next step

Owner visual review of the updated homepage and terminal. If accepted, proceed to **Phase 03.2 — Core Content Routes** only after explicit approval.

No push, deployment, or Phase 03.2 work has been started.

---

## 16. Final visual-correction pass — numbering, service rows, drawer, continuous timeline

**Status:** Implemented and verified. Awaiting owner visual approval.
**Date:** 2026-12-05
**Guardrails:** No Phase 03.2 work, new dependencies, Worker/PDFs, README changes, push, or deployment.

### 16.1 Decorative numbering removed

- Project cards no longer render `PROJECT / 01–04`. The note remains right-aligned in the cover area.
- The decorative `index` field was removed from `ProjectMeta`, `ProjectMeta` schemas, and `src/data/projects.ts`. Ordering still uses canonical `order`.
- Homepage service rows no longer render a numbered column, repeated `DELIVERABLE` labels, or decorative arrow icons. The same removal was applied to the Pencil service masters, homepage service frames, and Services page catalog.
- Mobile drawer items no longer render `01–05`; the reserved number column and its spacing were removed, not merely hidden.
- Genuine metadata was preserved: dates, project status/category, technology stacks, section comments (`// projects`, `// services`, `// experience`), and real ordered sequences elsewhere.
- The decorative `index` field was also removed from `Service`, its schema, and `src/data/services.ts`.

### 16.2 Service rows

- Desktop at ≥1200px uses the approved three-column composition: title `380px`, description `minmax(0, 1fr)`, deliverable `230px`, gap `32px`, align center, vertical padding `22px`.
- Tablet (768–1199px) and mobile keep the approved stacked composition: title → description → deliverable. Rows remain flat editorial rows, not cards.
- Deliverables are right-aligned on desktop, use canonical `services.deliverables`, sentence case, `11px`, `--n-text-2`. No repeated label and no arrow.
- The final row shares the same grid, spacing, and border treatment as the preceding rows.
- Spanish titles and descriptions wrap naturally without clipping or forced one-line truncation.
- Pencil desktop, tablet, and mobile service frames now match: numbering, `DELIVERABLE` labels, and arrows removed; the first-row deliverable was aligned to the canonical value.
- Pencil master/details for the tablet and mobile rows were normalized to Geist 11px with `#A3A3A3`.

### 16.3 Mobile drawer

- Header: wordmark and close control at the top.
- Navigation: primary destinations only (`About`, `Projects`, `Experience`, `Services`, `Contact`); no numbering.
- Footer: pinned to the bottom area with EN/ES switching plus confirmed GitHub and LinkedIn links. The disabled résumé action is absent from the drawer.
- Layout: `100dvh` minimum and maximum height, internal `overflow-y: auto`, `overscroll-behavior: contain`, safe-area bottom padding, and `-webkit-overflow-scrolling: touch`.
- Keyboard: explicit Tab/Shift+Tab wrapping inside the open `<dialog>`; Escape closes and restores focus to the menu button; backdrop click closes; body scroll is locked while open.
- No-JS navigation fallback remains intact.
- Pencil `Mobile Navigation` frame was rebuilt to the same composition: five primary items, display typography, separator rules, bottom language/social footer, and a fill spacer so the footer is pinned.

### 16.4 Continuous experience timeline

- `Timeline.astro` now renders one semantic `<ol class="timeline">` containing professional entries and education. Education is no longer a separate disconnected block.
- Each entry owns a rail segment that runs from its marker center to the next marker center; the final education entry closes the rail with no trailing segment.
- Rail geometry is content-driven through CSS variables and flex spacing. There is no fixed rail height or hard-coded offset.
- Markers increased from `12px` to `14px`. Current is filled accent; previous is outlined; education is accent-outlined.
- Metadata hierarchy: organization/status line, then dates beneath it; role, location/summary, and stack follow. Education keeps the larger institution heading and degree line.
- The same geometry is used at 1440, 834, 402, 390, and 320px.
- A temporary test-only fixture clones two additional entries in the DOM to verify rail continuity with five entries. The fixture is never published and is not part of canonical content.

### 16.5 Pencil synchronization

`DESIGN.pen` was edited through Pencil MCP and saved successfully.

Applied:

- Removed decorative project cover indexes from the project card master and all homepage project instances.
- Removed service indexes, repeated `DELIVERABLE` labels, and decorative arrows from homepage, Services page, and component-library service frames.
- Removed mobile drawer numbers from the Application Shell demonstration and the `Mobile Navigation` frame.
- Merged education entries into each Experience timeline frame (homepage desktop/tablet/mobile/320 and the dedicated Experience page).
- Recalculated every timeline rail from marker centers; enlarged marker masters, states, and instances from 12px to 14px.
- Removed duplicated organization prefixes from detail lines where the kind line already carries the organization.
- Rebuilt the mobile navigation footer with language and social links and pinned it to the bottom.
- Saved state: `DESIGN.pen` (414 insertions / 1203 deletions against the pre-correction commit; the larger delta is primarily node removals, node moves, and marker/rail recalculation).

No unrelated approved page composition was intentionally redesigned.

### 16.6 Before/after evidence

Generated from the pre-correction commit in a temporary worktree and the current build. The temporary worktree and its preview server were removed after capture.

- `test-results/corrections/before/<locale>-<width>-projects.png`
- `test-results/corrections/before/<locale>-<width>-services.png`
- `test-results/corrections/before/<locale>-<width>-experience.png`
- `test-results/corrections/before/<locale>-<width>-drawer.png` (402/390/320)
- `test-results/corrections/before/<locale>-<width>-nav.png` (1440/834)
- `test-results/corrections/after/…` — same matrix
- `test-results/corrections/before/fixture-extra-entries.png`
- `test-results/corrections/after/fixture-extra-entries.png`

Matrix: EN/ES × 1440/834/402/390/320 = 80 targeted section/navigation images plus 2 fixture images (82 total). Old images under `test-results/before-03.1.1` were local artifacts and are not part of the repository.

### 16.7 Final regression gates

```text
bun run lint                      PASS (0 errors, 0 warnings)
bun run format:check              PASS
bun run check                     PASS (0 errors)
bun run validate:content          PASS (0 warnings)
bun run test                      PASS (28/28)
bun run build                     PASS (2 static pages)
bun run test:e2e                  PASS (51/51)
```

- E2E increased from 42 to 51: 7 targeted correction tests plus 2 open-drawer Axe tests.
- New assertions cover decorative-number absence in both locales, continuous-rail geometry at 1440/834/390/320, a five-entry temporary fixture, approved service-row composition, drawer social/language links, Tab/Shift+Tab containment, Escape focus restoration, short-viewport internal scrolling, page-overflow absence, and Axe on the open drawer.
- Axe: zero serious/critical WCAG A/AA violations at 1440/834/390/320 in EN/ES and with the drawer open at 390px in both locales.
- Lighthouse was not re-run for this correction pass. The earlier Phase 03.1.1 Lighthouse figures are not re-claimed for the changed layout.

### 16.8 Acceptance criteria for this pass

| Criterion                                                | Status                 |
| -------------------------------------------------------- | ---------------------- |
| Project numbering removed with reserved spacing          | PASS                   |
| Service numbering, labels, and decorative arrows removed | PASS                   |
| Mobile drawer numbering and reserved column removed      | PASS                   |
| Genuine metadata/comments/sequences preserved            | PASS                   |
| Service rows align to content grid                       | PASS                   |
| Right-side desktop deliverables; no repeated label       | PASS                   |
| Final service row aligned                                | PASS                   |
| Natural Spanish service wrapping                         | PASS                   |
| Drawer bottom area uses GitHub/LinkedIn/EN-ES            | PASS                   |
| Drawer short-viewport scrolling and safe area            | PASS                   |
| Drawer keyboard trap and focus restoration               | PASS                   |
| One continuous timeline rail through education           | PASS                   |
| Larger markers                                           | PASS — 14px            |
| Data-driven rail height                                  | PASS                   |
| Extra-entry fixture verification                         | PASS — test-only       |
| Pencil synchronized and saved                            | PASS                   |
| Full regression suite                                    | PASS — 28 unit, 51 E2E |
| No horizontal overflow                                   | PASS                   |
| Axe serious/critical                                     | PASS — zero violations |
| Owner visual approval                                    | OPEN                   |
| No Phase 03.2 / push / deploy                            | PASS                   |

### 16.9 Remaining limitations

- Owner visual acceptance against the synchronized Pencil frames remains open.
- The Pencil 320 service stress variant remains approximate; production behavior is covered by the 320 implementation and E2E checks.
- Secondary page compositions remain unimplemented and unsynchronized.
- Manual screen-reader and Firefox/WebKit checks remain pending.
- Screenshots live under ignored `test-results/`; any subsequent Playwright run resets that directory.
- No push, deployment, or Phase 03.2 work has been started.

---

## 17. Experience composition restoration

**Status:** Restored to the original approved Pencil composition. Awaiting final owner visual approval.
**Date:** 2026-12-05
**Supersedes:** Section 16.4's continuous-timeline interpretation. The continuous requirement now applies only to professional experience entries.

### 17.1 Root cause

The previous correction pass interpreted “continuous timeline” as a single timeline covering both professional experience and education. It:

- Merged professional entries and the education entry into one `<ol>` at every viewport.
- Removed the approved desktop two-column composition.
- Made education appear as a third timeline item rather than an independent academic block.
- Extended the rail toward the education marker at every breakpoint.

The error was conceptual, not a CSS defect: education is a separate data group and must remain visually independent.

### 17.2 Original Pencil references used

The original geometry was recovered from the pre-correction Pencil revision (`7dca917`) and the original full-page desktop export, not from the incorrect browser implementation.

- `b0V478` — Homepage desktop 1440: `756px` professional column + `64px` gap + `460px` education column.
- `lXucA` — Homepage tablet 834: professional timeline then independent education.
- `N6GD5` — Homepage mobile 390: same stacked order.
- `Xs8mc` — Homepage compact 320: same stacked order.
- `ctaMM`, `MFsVG`, `SChEt` — dedicated Experience page desktop/tablet/mobile: professional timeline then independent education.
- Timeline marker master and marker states: marker size retained at the improved `14px`.

### 17.3 Restored implementation

- Desktop at ≥1200px uses two independent columns: `minmax(0, 756fr)` and `minmax(0, 460fr)` with a `64px` column gap.
- Left column: `PROFESSIONAL EXPERIENCE` label, DISAGS entry, Universidad Politécnica entry, and a continuous rail connecting professional marker centers only.
- Right column: independent education block starting at the row top with its own outlined orange marker.
- Tablet, mobile, and compact mobile use one column in this order: section heading/description → professional timeline → independent education block.
- Education is never inside the professional timeline and has no rail segment.
- Professional entries use per-entry rail segments, so additional jobs extend the rail automatically and the last professional marker closes it.
- Markers remain `14px`. No fixed rail height or hard-coded entry offsets were introduced.
- Education hierarchy restored: label, prominent university name, degree, and `2023 — 2027 (Expected) · In progress.`
- Professional details restored to `Organization · City, Country — summary`, with the technology line retained.
- All approved non-experience changes — numbering removal, service rows, drawer, hero, terminal, LinkedIn, footer, contact, localization, accessibility — were preserved.

### 17.4 Files modified

- `src/components/astro/Timeline.astro` — split professional and education groups, restored hierarchy and independent education block.
- `src/styles/homepage.css` — two-column desktop grid, stacked responsive groups, professional-only rails, education typography.
- `tests/e2e/visual-corrections.spec.ts` — replaced “education connected” assertions with professional-only rail and education-independence checks; added desktop/stacked layout coverage.
- `DESIGN.pen` — restored original experience composition and saved.
- `docs/architecture/PHASE_03.1.1_REPORT.md` — this section.

### 17.5 Pencil synchronization

Restored and saved through Pencil MCP:

- Moved education entries back into separate `Education` frames in homepage desktop/tablet/mobile/320 and the dedicated Experience page desktop/tablet/mobile.
- Recreated the desktop `PROFESSIONAL EXPERIENCE` label.
- Recalculated all rails against professional markers only; education now sits outside every timeline.
- Restored the original detail hierarchy and organization/location prefixes.
- Retained the approved `14px` marker size.
- Aligned the shared `Timeline Group Master` rail to the 14px marker centers.
- Node audit: 8 Education frames and 1 label added; no nodes removed; remaining changes are confined to the Homepage, Experience, and shared timeline master frames.

### 17.6 Before/after screenshots

- Before (incorrect merged composition): `test-results/experience-restore/before/<locale>-<width>.png`
- After (restored composition): `test-results/experience-restore/after/<locale>-<width>.png`
- Full-page 1440 reference: `test-results/experience-restore/{before,after}/<locale>-1440-full.png`

Matrix: EN/ES × 1920/1440/1366/1280/834/402/390/320 = 32 section images plus 4 full-page references (36 total).

### 17.7 Responsive verification

- Desktop: measured `756px / 460px` columns at 1440 with a `64px` gap; education top aligns with the professional column top; right column is populated.
- Tablet/mobile/320: measured one-column stacking; education begins below the last professional entry with matching left alignment.
- Professional rail: connects the first and second professional marker centers at every width; no rail is emitted for the last professional entry.
- Education: exactly one marker per block, `14px`, no rail, never nested inside `.timeline--professional`.
- Temporary five-entry fixture: extra professional entries extend the rail correctly; education remains one independent block.
- Spanish text wraps naturally with no horizontal overflow.
- Non-experience sections: text content and section dimensions were compared against the pre-restoration commit at 1440/834/390/320 in EN/ES; zero differences were found.

### 17.8 Actual regression results

```text
bun run lint                      PASS (0 errors, 0 warnings)
bun run format:check              PASS
bun run check                     PASS (0 errors)
bun run validate:content          PASS (0 warnings)
bun run test                      PASS (28/28)
bun run build                     PASS (2 static pages)
bun run test:e2e                  PASS (52/52)
```

- E2E increased from 51 to 52 with the new desktop-column/stacked-group test.
- Axe remains zero serious/critical across 1440/834/390/320 in both locales and with the drawer open.
- Lighthouse was not re-run for this restoration; earlier figures are not re-claimed.
- No new dependencies were added.

### 17.9 Remaining limitations

- Final owner visual approval remains open.
- The dedicated Experience page remains stacked at all widths, matching its original Pencil reference; only the homepage desktop uses two columns.
- Compact 320 retains the existing production education type scale for legibility while preserving the original stacked composition.
- Manual screen-reader and Firefox/WebKit verification remain pending.
- No Phase 03.2 work, push, or deployment has been started.
