# Phase 03.2.3 Delivery Report — Identity, Interaction & Visual Refinement

**Status:** Implemented. Awaiting owner visual approval.
**Date:** 2026-12-07
**Repository:** `LobiLux-Dev/LobiLux-Dev`
**Branch:** `main` (no push, no deployment, no DNS changes)

---

## 1. Academic background

### Canonical data

- Added `cetis-80-programming` to `src/data/experience.ts`.
- Institution: **CETIS No. 80**.
- English: **Technical High School — Programming**.
- Spanish: **Bachillerato tecnológico en Programación**.
- Period: **2020–2023**.
- Status: **Completed / Finalizado**.
- Added an explicit `order` field to `Education` and its Zod schema. University order is `1`; CETIS order is `2`.
- Made `Education.location` optional so the CETIS record does not require invented location data.
- No certifications, coursework, grades, modules or languages studied were added.

### Rendering

- **Homepage:** the two-column desktop composition now shows university first and CETIS second. Tablet/mobile use the existing stacked timeline with professional entries first, then education. Education has its own internal rail connecting its two markers; it is not connected to the professional rail.
- **Experience page:** the same `Timeline.astro` component renders both education records in reverse-chronological order.
- **About page:** the Currently panel shows both degrees and both institutions, uses the label **Institutions / Instituciones**, and no longer renders Location metadata. No empty layout space remains.
- **Résumé sources:** the future résumé generator remains based on the canonical `education` array, and `resumeConfig.sectionOrder` still includes `education`, so CETIS will be available without a separate data path. No PDF was generated.
- **Fastfetch:** remains limited to the current university identity. No historical education detail was added to the terminal identity output.

### About metadata

- Removed the Location field, label and value from the English and Spanish About panel.
- Preserved institution names and legitimate professional experience locations.
- Added CETIS naturally alongside the university.

---

## 2. Terminal initial focus and keyboard interaction

### Initial focus

- On eligible desktop homepage visits, the real terminal input receives focus after React hydration.
- `focus({ preventScroll: true })` preserves the initial page position.
- Eligibility requires:
  - viewport at least 768px with a fine pointer;
  - no URL hash;
  - scroll position at the top;
  - neutral focus (`body` / `documentElement`);
  - document focus;
  - a fresh navigation (`navigate`), not `reload` or `back_forward`.
- Direct hash navigation, restored scroll positions, reloads and browser history restoration are not overridden.
- The visible terminal caret and the approved 2px accent focus indication are preserved.
- No command is executed automatically.

### Scoped type-to-focus

- Neutral printable typing focuses the terminal and preserves the first typed character.
- Activation only occurs while the hero is visible.
- Typing is ignored when the event is already handled, uses Ctrl/Meta/Alt, is composing, is Space, Tab, a navigation key, or a multi-character key.
- Typing is ignored when the target or active element is an input, textarea, select, button, link, summary, contenteditable element, textbox, combobox or listbox.
- Typing outside the hero does not activate the terminal.
- No browser or operating-system shortcut is intercepted.

### Escape and dismissal

- Escape blurs the input and dismisses focus.
- After explicit dismissal, printable typing does not recapture focus.
- Clicking or focusing the input deliberately reactivates the terminal.
- Escape also remains the existing way to leave the terminal and return to page navigation.
- No autocomplete list is implemented in this phase; Tab is not intercepted and leaves the terminal.

### Mobile and touch

- No automatic focus.
- No virtual keyboard is opened automatically.
- Tap-to-focus and the existing quick-command chips remain available.

### Accessibility

- Skip link and logical keyboard order are preserved.
- Tab leaves the input and proceeds to the auto-focus toggle and then out of the terminal.
- No keyboard trap.
- The terminal hint includes a persistent **Disable auto-focus / Enable auto-focus** control; the preference is stored locally and stated in the UI.
- No global `aria-live` announcements are added for focus changes. Terminal output remains `aria-live="polite"` as before.
- The terminal remains an enhancement; essential information is available without it.

---

## 3. Collaboration timeline

- Replaced the previous bordered/dot process rows with a horizontal adaptation of the Experience timeline.
- Desktop (≥1024px):
  - one horizontal 2px rail;
  - five 14px circular markers with 2px accent borders;
  - markers aligned above their corresponding text columns;
  - title and description below each marker;
  - no cards, arrows, icons, badges or active stage.
- Tablet/mobile (<1024px):
  - vertical timeline with markers on the left and content on the right;
  - continuous 2px rail;
  - the rail ends at the final stage;
  - no decorative numbering.
- Uses semantic `<ol>` markup; stage names remain headings, not numbers.
- The five approved stage descriptions and Spanish translations are unchanged.
- Reuses the existing marker/rail visual language and spacing tokens; no new abstraction layer or JavaScript.
- Reduced-motion behavior is unaffected because the timeline has no motion.

---

## 4. Project-cover component

### Implementation

- Added optional `cover.mediaId` and `cover.imagePosition` to the project metadata and schema.
- `getProjectCoverMedia(project)` resolves only an `approved: true` item from `project.caseStudyMedia`.
- `ProjectCard.astro` applies the approved image as an edge-to-edge CSS background with configurable focal position.
- A directional dark scrim is layered above the image and below the text:
  - `rgba(8, 8, 8, 0.95) 0%`
  - `rgba(8, 8, 8, 0.68) 55%`
  - `rgba(8, 8, 8, 0.25) 100%`
- The existing DISAGS wordmark, ENTERPRISE PLATFORM note, dimensions and responsive aspect ratios are preserved.
- If no approved image exists, the typographic cover renders exactly as before.
- If the image fails to load, the surface background and typographic wordmark remain legible.
- The image is decorative CSS background content; the project name is not duplicated in image alternative text.
- No production project currently references an image.
- The case-study introduction was not given a redundant hero image. Its existing title and metadata already establish the page; the cover pattern is shared across the homepage and Projects index.

### Approved-media rejection

- An unapproved or missing `mediaId` resolves to `undefined` and renders the typographic fallback.
- Unit coverage verifies approved selection, unapproved rejection and missing-ID fallback.

### Design-only specimen

- `assets/design-only/disags-cover-demo.svg` and its PNG are abstract industrial textures, not ERP screenshots.
- They exist only to demonstrate the image-backed variant in Pencil.
- `assets/design-only/README.md` records the restriction.
- They are not referenced by `src/data/`, the production build or the public content pipeline.

---

## 5. Required future cover asset

When the owner supplies the real DISAGS cover:

- Preferred source: a real, sanitized screenshot of the DISAGS ERP product catalog.
- Recommended export: WebP or AVIF, 1600×700 (or a comparable 16:7 ratio), edge-to-edge, sRGB.
- Provide desktop and optionally mobile crops.
- Keep the focal subject away from the left text safe area, or set `cover.imagePosition`.
- Run the mandatory sanitization review before approval:
  - no customer information;
  - no employee personal information;
  - no commercial pricing;
  - no actual stock quantities or sensitive operational data;
  - no undisclosable internal identifiers;
  - no internal endpoints or credentials;
  - no proprietary business rules.
- Add the asset to `ProjectMedia` with localized alt text/caption, order and `approved: true` only after approval.
- Reference it with `cover.mediaId`.
- Measure contrast against the final image and adjust the scrim if needed.
- No image has been published in this phase.

---

## 6. Pencil synchronization

`DESIGN.pen` was updated and saved.

### Homepage and Experience

- Added CETIS No. 80 after the university in desktop, tablet, mobile and 320 compositions.
- Added the education internal rail.
- Hid education labels below desktop to match the existing responsive timeline behavior.
- Preserved the two-column desktop professional/education composition and natural content height.

### About

- Removed the LOCATION fact from desktop, tablet and mobile reference frames.
- Updated Education to include both degrees and statuses.
- Changed UNIVERSITY to INSTITUTIONS and listed both institutions.
- No empty gap left by the removed row.

### Terminal

- Replaced the autocomplete state with **Unfocused**.
- Relabeled the focus state **Initial focus** and documented `preventScroll`.
- Documented no automatic mobile focus/virtual keyboard.
- Replaced Tab-complete claims with **Type to focus**, Tab leaves, Escape dismisses and Ctrl+L clears.
- Corrected the desktop terminal specimen from 430px to a 360px total height.
- Corrected the public command count to eleven.
- Corrected the projects command description to the single published project.
- Kept Arch Linux as the legitimate terminal host identity; did not reintroduce OS/Editor identity fields.
- Removed `undefined` output lines from the projects and contact specimens.
- Updated the Motion and Design QA notes to remove stale autocomplete, four-project and missing-SAP claims.

### Services

- Replaced the process rows with the horizontal timeline on desktop and the vertical timeline on tablet/mobile.
- Reused the Experience marker/rail geometry and orange accent.
- Removed top borders, cards, arrows and decorative numbering.
- Ended the rail at the final stage.
- Updated all three Services compositions.

### Project cover

- Preserved the typographic **Project Card Master**.
- Added a separate **Project Card — Image Cover (Design Only)** specimen with the approved-style image fill and directional scrim.
- Kept production homepage/Projects frames on the typographic fallback because no approved asset exists.

---

## 7. Before/after evidence

Evidence is stored under `test-results/phase0323/`:

- `before/en-*` and `before/es-*`
- `after/en-*` and `after/es-*`

Captured sections:

- Full pages at 1440 and 390: homepage, About, Experience, Services, Projects, in English and Spanish.
- Homepage experience timeline at 1440/834/390.
- Homepage terminal at 1440/834/390.
- Services collaboration process at 1440/834/390.
- About Currently panel at 1440/834/390.
- Project card at 1440/834/390.

Pencil reference exports used during review:

- `pencil-home-tablet`, `pencil-home-mobile`
- `pencil-about-desktop`, `pencil-about-tablet`, `pencil-about-mobile`
- `pencil-services-desktop`, `pencil-services-tablet`, `pencil-services-mobile`
- `pencil-cover-specimen`
- `pencil-terminal-system`, `pencil-terminal-overview2`

The `test-results/` directory is git-ignored; these paths are local review evidence.

---

## 8. Actual test results

```text
bun install --frozen-lockfile  PASS (no changes)
bun run lint                    PASS
bun run format:check            PASS
bun run check                   PASS (0 errors, 0 warnings, 1 deprecation hint)
bun run validate:content        PASS (0 warnings)
bun run test                    PASS (43/43)
bun run build                   PASS (12 static pages)
bun run test:e2e                PASS (159/159)
bun run test:a11y               PASS (30/30)
```

### Axe

- Zero serious/critical violations on homepage, About, Projects, DISAGS case study, Experience and Services at 1440px and 390px in English and Spanish.
- Mobile drawer scans pass in both locales.

### Lighthouse 13.7.0 — local preview, headless Chromium

| Page       | Locale | Performance | Accessibility | Best Practices | SEO | LCP   | CLS | TBT  |
| ---------- | ------ | ----------- | ------------- | -------------- | --- | ----- | --- | ---- |
| Home       | EN     | 100         | 100           | 100            | 100 | 0.9 s | 0   | 0 ms |
| About      | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Experience | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Services   | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Projects   | EN     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Home       | ES     | 100         | 100           | 100            | 100 | 0.9 s | 0   | 0 ms |
| About      | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Experience | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Services   | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |
| Projects   | ES     | 100         | 100           | 100            | 100 | 0.8 s | 0   | 0 ms |

### Responsive contract

- Playwright visual contract passes at 1920, 1440, 1366, 1280, 834, 402, 390 and 320px in English and Spanish.
- No horizontal overflow, hero/nav gutter drift or surname overlap was detected.

### Targeted regression coverage added

- CETIS education entry in both locales.
- University-first / CETIS-second ordering.
- About Location metadata removal.
- Desktop initial terminal focus without scrolling.
- Immediate typing without clicking and preservation of the first character.
- Escape dismissal and deliberate reactivation.
- No interception outside the hero.
- No interference with another interactive control.
- No focus theft from direct hash navigation.
- No autofocus on reload.
- No automatic mobile input focus.
- Tab exits the terminal without a trap.
- Persistent auto-focus disable preference.
- Horizontal/vertical collaboration timeline and marker/rail counts.
- Project-cover fallback without an approved image.
- Unapproved media rejection.
- Existing Phase 03.2.2 case-study, scrollspy, responsive and accessibility coverage preserved.

---

## 9. Browser verification limitations

- Automated verification was run in Chromium only.
- Firefox and WebKit are not installed in the local Playwright cache; cross-browser behavior was not measured or claimed.
- `preventScroll`, focus restoration and `performance.getEntriesByType('navigation')` should be included in the cross-browser verification pass when those engines are available.
- Lighthouse results are local preview measurements, not production field data.

---

## 10. Remaining issues

- No approved DISAGS cover image has been supplied or published. The typographic cover remains the production state.
- The design-only cover specimen is not production content and must not be described as the real cover.
- Pencil terminal states and the image-backed cover are static design references, not interactive prototypes.
- The mobile expanded case-study contents remains a separate reference frame.
- Multi-project stress-test specimens remain design-only and are not production routes.
- Future Writing, Uses, Lab and Contact compositions remain reference-only.
- Owner visual approval remains open.

---

## 11. Owner acceptance checklist

| Criterion                                                          | Status      |
| ------------------------------------------------------------------ | ----------- |
| CETIS No. 80 education added in both locales                       | PASS        |
| University remains first; CETIS second                             | PASS        |
| Education shown on homepage, Experience and About                  | PASS        |
| About Location metadata removed without empty space                | PASS        |
| Institutions shown without filler                                  | PASS        |
| No invented certifications, coursework, grades or languages        | PASS        |
| Desktop initial terminal focus after hydration                     | PASS        |
| `preventScroll` preserves page position                            | PASS        |
| Type-to-focus preserves the first character                        | PASS        |
| Escape dismisses and does not recapture until reactivation         | PASS        |
| No interception outside the hero                                   | PASS        |
| No interference with other interactive controls                    | PASS        |
| Hash navigation and reload history are not overridden              | PASS        |
| Mobile does not autofocus or open the virtual keyboard             | PASS        |
| Tab leaves the terminal; no keyboard trap                          | PASS        |
| Discoverable persistent auto-focus toggle                          | PASS        |
| Horizontal collaboration timeline on desktop                       | PASS        |
| Vertical collaboration timeline on tablet/mobile                   | PASS        |
| Timeline markers/rail reuse the Experience language                | PASS        |
| No decorative numbering, cards, arrows or active stage             | PASS        |
| Typographic cover fallback preserved                               | PASS        |
| Optional image-backed cover prepared through ProjectMedia          | PASS        |
| Unapproved/missing media rejected                                  | PASS        |
| No DISAGS screenshot published                                     | PASS        |
| Design-only specimen clearly isolated                              | PASS        |
| Pencil education, About, terminal, Services and cover synchronized | PASS        |
| Full validation suite                                              | PASS        |
| Axe zero serious/critical                                          | PASS        |
| Lighthouse ≥95                                                     | PASS — 100  |
| Cross-browser verification                                         | NOT RUN     |
| Owner visual approval                                              | OPEN        |
| Phase 03.3 / push / deploy / DNS / README / résumé / Worker        | NOT STARTED |
