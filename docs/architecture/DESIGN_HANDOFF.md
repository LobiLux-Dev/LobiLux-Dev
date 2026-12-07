# Design Handoff — Pencil → Implementation

**Status:** Phase 03.0 audit; Phase 03.1 and 03.1.1 design corrections synchronized and saved. Awaiting visual approval.
**Date:** 2026-12-05
**Source:** `DESIGN.pen` (Pencil), inspected directly with Pencil MCP.

## Phase 03.1 amendments

Pencil is now a bidirectionally maintained source of truth. The workflow is:

1. Inspect approved frames/components through Pencil MCP.
2. Implement.
3. Capture browser screenshots at 1920/1440/1366/1280/834/390/320 in EN/ES.
4. Compare with Pencil.
5. Correct implementation discrepancies.
6. Update corresponding Pencil frames/components/states/tokens for legitimate design changes.
7. Synchronize responsive variants and design docs.
8. Save `DESIGN.pen`.

The Phase 03.0 “do not edit DESIGN.pen” rule is superseded. Do not modify unrelated approved frames or silently redesign.

Approved corrections to apply:

- 320 outlined-surname legibility.
- 1366 hero/navigation margin consistency.
- Interactive control contrast (essential boundaries/focus/states meet WCAG 2.2 AA; decorative hairlines stay subtle).
- Functional micro-typography (decorative metadata 10–11px, terminal labels 12px, navigation 14px, form labels 14px, body 16px; project guidelines, not WCAG minimums).
- Duplicate footer links removed; Contact included.
- Case-study numbering and tablet SAP node (when that page is implemented).
- Compact EN/ES language selector.
- Résumé download actions (deferred until real PDFs exist).
- Hero primary `Explore my work`; secondary `Download résumé` deferred.
- Writing/Lab hidden until publishable content exists.
- No `/more` route.

Legend: **[Confirmed]**, **[Proposed]**, **[Open]**, **[Defect]**.

---

## 1. What is approved vs documentation

The `.pen` file has 18 pages. They are not all routes.

| Page                           | Role                                                     | Implement?                                              |
| ------------------------------ | -------------------------------------------------------- | ------------------------------------------------------- |
| `00 — Creative Direction`      | Approved direction and principles                        | Reference only                                          |
| `01 — Brand Identity`          | Wordmark, identity hierarchy, font roles                 | Reference; provisional identity                         |
| `02 — Design Foundations`      | Tokens, contrast, geometry, type scale, accessibility    | Reference; implement tokens                             |
| `03 — Component Library`       | Component masters and specimens                          | Reference; build real components                        |
| `04 — Application Shell`       | Navigation, drawer, footer, content widths               | Reference; implement shell                              |
| `05 — Homepage`                | Four responsive page instances + three hero stress tests | **Implement**                                           |
| `06 — Interactive Terminal`    | Terminal page instance, system, command semantics        | **Implement terminal component**, not a route           |
| `07 — About`                   | Desktop/tablet/mobile                                    | **Implement**                                           |
| `08 — Experience`              | Desktop/tablet/mobile                                    | **Implement**                                           |
| `09 — Projects & Case Studies` | Index, case study, responsive                            | **Implement**                                           |
| `10 — Services`                | Desktop/tablet/mobile                                    | **Implement**                                           |
| `11 — Writing`                 | Index, article, responsive                               | **Implement index empty state**; article only when real |
| `12 — Uses`                    | Desktop/tablet/mobile                                    | **Implement**                                           |
| `13 — Lab & Experiments`       | Index, detail, responsive                                | **Implement** with honest states                        |
| `14 — Contact`                 | Desktop/tablet/mobile                                    | **Implement**                                           |
| `15 — System & Error Pages`    | 404 + state specimens                                    | **Implement 404**; others are specimens                 |
| `16 — Motion & Interactions`   | Motion specification                                     | Reference; implement CSS                                |
| `17 — Design QA`               | Audit of phases 02.0–02.5                                | Reference; known gaps                                   |

**Do not implement as pages:** component library, design foundations, application shell documentation, terminal documentation, motion documentation, QA pages, project catalog stress tests, alternate 1920/1366/1280 hero frames, "other system states", or the article draft as published content.

**Final page instance frames (for designers/agents):**

- Homepage: `fNC64` (1440), `HiMvh` (834), `CTJQW` (390), `b90OGK` (320); stress heroes `tnEb2` (1920), `tnUts` (1366), `XDszD` (1280).
- About: `qGzeo`, `Jq5DB`, `k0mar`.
- Experience: `ctaMM`, `MFsVG`, `SChEt`.
- Projects: `kQpSr`, `fxxnx`, `k8UYZ`; case study `QFsZm`, `PX7Uk`, `h9P0Pv`.
- Services: `YmwL6`, `Q2Uwi`, `Q1A8yy`.
- Writing: `pcJuh`, `gQKDE`, `jnmKv`; article `MQywR`, `aAxon`, `FLHh3`.
- Uses: `HH7ul`, `Z8gZ4N`, `WMeeW`.
- Lab: `ciYjR`, `b6HXFY`, `FxbsN`; detail `fthUF`, `ID9FP`, `qmUkL`.
- Contact: `l9JgK`, `lt0ry`, `idUuM`.
- 404: `GIgtP`, `E0JWl`, `Okt49`.

---

## 2. Creative direction

**Industrial Editorial, without the costume.** A developer-native personal site built from typography, structure, and real systems. It borrows the logic of an industrial poster and the honesty of a terminal, not the look of a SaaS template.

Principles:

1. Identity before decoration.
2. Typography is the layout.
3. Technical details mean something.
4. One composition per problem.
5. Rules and negative space.
6. Motion explains state.

What it is:

- A personal workspace with fingerprints.
- Typographic hierarchy before surfaces.
- Technical details with a real purpose.
- Asymmetry on a visible grid.

What it is not:

- A component-library showcase.
- A SaaS landing page with a developer skin.
- A hacker-costume terminal.
- A corporate résumé in dark mode.

**Do not introduce:** light theme, gradients, mascot, generic cards, pill navigation, breadcrumbs, decorative shadows, glassmorphism, purple/blue gradients, or extra illustration.

---

## 2.1 Phase 03.1.1 refinements

- Removed `SCROLL / 02` and grid specification annotations from production hero frames.
- Terminal: 580px desktop target, 500px at 1280–1359, 660px tablet, 350px mobile, 280px at 320; 360/340/320px heights.
- Fastfetch retains Name, Alias, Role, Education, University, Focus, Interests, Status; Location/OS/Editor remain in canonical data but not the visible terminal.
- Identity values wrap naturally; palette is one row of 8 swatches at 14×14px.
- Cursor is a synchronized block overlay on a native input; native caret is transparent.
- LinkedIn is confirmed in hero, footer `// CONNECT`, contact CTA, and terminal contact output.
- Footer uses `// SITE` and `// CONNECT`; Arch Linux/Zed and phase/version metadata removed.
- Contact CTA is LinkedIn primary, GitHub secondary; no contact-form status copy.
- `DESIGN.pen` is synchronized and saved. Secondary-page compositions remain future work.

## 2.2 Public numbering rule

Decorative numbering is not part of the public-facing LobiLux visual language.

- Do not add arbitrary numeric prefixes to project cards, service rows, navigation items, interest categories or editorial article headings.
- Use section comments such as `// context`, `// services` or `// technical_decisions` instead.
- Numbers are acceptable only when they communicate meaningful information: dates, actual quantities, code line numbers, or functional sequential instructions.
- Do not remove internal design frame identifiers or useful engineering documentation numbering.
- Preserve meaningful technical metadata.

## 3. Design tokens

### 3.1 Color

| Token              | Value     | Use                               |
| ------------------ | --------- | --------------------------------- |
| `--canvas`         | `#0C0C0C` | Page background                   |
| `--surface`        | `#151515` | Panels, inputs, covers            |
| `--elevated`       | `#1C1C1C` | Hover/raised surfaces             |
| `--border`         | `#292929` | Hairlines, decorative rules       |
| `--border-strong`  | `#3D3D3D` | Stronger rules, terminal keys     |
| `--grid`           | `#161616` | Background grid lines             |
| `--grid-strong`    | `#232323` | Content-edge grid line            |
| `--text`           | `#F5F5F5` | Primary text                      |
| `--text-secondary` | `#A3A3A3` | Support text, links               |
| `--text-muted`     | `#8A8A8A` | Metadata, captions                |
| `--accent`         | `#FF6B35` | Actions, active, technical labels |
| `--accent-text`    | `#FF936B` | Accent text on dark               |
| `--accent-tint`    | `#2A140B` | Secondary button fill             |
| `--accent-pressed` | `#E85A28` | Pressed state                     |
| `--danger`         | `#F87171` | Errors                            |
| `--danger-tint`    | `#2A1414` | Error background                  |
| `--danger-border`  | `#5C1F1F` | Error border                      |
| `--success`        | `#34D399` | Success/availability              |
| `--success-tint`   | `#0F2A22` | Success background                |
| `--success-border` | `#1F4D40` | Success border                    |
| `--warning`        | `#FBBF24` | Drafts/caution                    |
| `--terminal`       | `#080808` | Terminal body                     |
| `--terminal-bar`   | `#0F0F0F` | Terminal title bar                |

**Contrast (measured):**

| Pair                   | Ratio   | Result                                       |
| ---------------------- | ------- | -------------------------------------------- |
| `#F5F5F5` on `#0C0C0C` | 17.94:1 | Pass                                         |
| `#A3A3A3` on `#0C0C0C` | 7.75:1  | Pass                                         |
| `#8A8A8A` on `#0C0C0C` | 5.67:1  | Pass                                         |
| `#FF6B35` on `#0C0C0C` | 6.90:1  | Pass                                         |
| `#FF936B` on `#0C0C0C` | 8.98:1  | Pass                                         |
| `#0C0C0C` on `#FF6B35` | 6.90:1  | Pass                                         |
| `#FFFFFF` on `#FF6B35` | 2.84:1  | **Fail — never use white text on orange**    |
| `#292929` on `#0C0C0C` | 1.34:1  | Decorative only; fails 3:1 for UI boundaries |
| `#3D3D3D` on `#0C0C0C` | 1.80:1  | Decorative only                              |
| `#5A5A5A` on `#0C0C0C` | 2.84:1  | Still below 3:1                              |

**Approved accessibility correction:** `--border-control: #646464` (3.31:1 on canvas, 3.09:1 on surface) for essential input/button/control boundaries, focus indicators, and state indicators that must meet WCAG 2.2 non-text contrast. Keep `#292929` for subtle decorative hairlines; do not brighten every border. Pencil tokens/components must reflect this distinction.

**Selection:** `background: #FF6B35; color: #0C0C0C;` (6.90:1). Do not use white.

### 3.2 Typography

| Role                         | Family         | Weights       |
| ---------------------------- | -------------- | ------------- |
| Display / name / headlines   | Space Grotesk  | 500, 600      |
| Body / interface             | Geist          | 400, 500, 600 |
| Labels / terminal / metadata | JetBrains Mono | 400, 500, 600 |

Foundation scale:

| Role    | Size  |
| ------- | ----- |
| Display | 112px |
| H1      | 64px  |
| H2      | 40px  |
| H3      | 28px  |
| Body    | 16px  |
| Mono    | 11px  |

The page instances use a wider range. Preserve the composition rather than forcing every heading into one size:

| Context             | Desktop 1440                        | Tablet 834                 | Mobile 390                | 320                |
| ------------------- | ----------------------------------- | -------------------------- | ------------------------- | ------------------ |
| Hero first name     | 84px / -3.4 tracking / 0.98 LH      | 78px / -3.4 / 0.96         | 46px / -2 / 1             | 34px / -1.4 / 1    |
| Hero surname        | 56px / -2.52 / 1                    | 56px / -2.52 / 1           | 40px / -1.6 / 1           | 20px / -0.8 / 1    |
| Projects heading    | 64px / -1 / 1.15                    | 48px / -1.6 / 1.05         | 36px / -0.8 / 1.05        | 28px / -0.8 / 1.05 |
| Tech heading        | 44px / -1.4 / 1.05                  | 44px / -1.4 / 1.05         | 34px / -0.7 / 1.05        | 27px / -0.7 / 1.05 |
| Experience heading  | 40px / -1 / 1.15                    | 48px / -1.6 / 1.05         | 34px / -1 / 1.05          | 28px / -0.8 / 1.08 |
| Services heading    | 48px / -1.6 / 1.05                  | 48px / -1.6 / 1.05         | 34px / -1 / 1.04          | 28px / -0.8 / 1.08 |
| Contact heading     | 76px / -3 / 1.02 + 72px / -3.24 / 1 | 46px / -1.8 + 42px / -1.89 | 34px / -1.2 + 30px / -1.2 | 24px / -0.7 / 1.15 |
| About page title    | 56px / -1.8 / 1.03                  | 40px / -1.1 / 1.03         | 32px / -1.1 / 1.03        | —                  |
| Projects page title | 50px / -1.8 / 1.04                  | 38px / -1.1 / 1.04         | 30px / -1.1 / 1.04        | —                  |
| Body                | 16px / 1.6                          | 14–16px                    | 13–14px                   | 12–13px            |
| UI body             | 11–13px                             | 11–12px                    | 11–12px                   | 11–12px            |
| Mono labels         | 7–9px / 0.3–0.6 tracking            | 7–9px                      | 6–8px                     | 6–7.5px            |
| Terminal            | 11px / 1.4                          | 11px                       | 10–11px                   | 9–10px             |

**Approved Phase 03.1 typography guidelines** (project guidelines, not WCAG-mandated minimum sizes):

- Decorative metadata: 10–11px.
- Terminal labels: 12px.
- Navigation: 14px.
- Form labels: 14px.
- Main body content: 16px.
- Justified responsive exceptions allowed when readability is preserved.
- Do not use unreadable functional micro-text.

Implementation should raise the homepage’s functional labels to these minimums even where the Phase 03.0 frames used 6–8.5px. Pencil frames must be updated to match.

**Line height:** display 0.95–1.15; body 1.5–1.6; mono 1.0–1.4.

**Letter spacing:** display negative (`-4.6` at 104px, `-3.4` at 84px, `-2` at 46px, `-1.4` at 34px); mono positive (`0.2–0.6`).

### 3.3 Spacing

4px base: `4, 8, 12, 16, 24, 32, 48, 64, 96`.

| Context         | Desktop     | Tablet     | Mobile     | 320        |
| --------------- | ----------- | ---------- | ---------- | ---------- |
| Section padding | `96 80`     | `72 48`    | `52 20`    | `28 20`    |
| Contact section | `120 80 80` | `80 48 64` | `64 20 48` | `32 20 36` |
| Footer          | `36 80 40`  | `24 48 28` | `20 20 24` | `20 20 24` |
| Nav height      | 60          | 56         | 56         | 56         |
| Hero height     | 840         | auto       | auto       | auto       |
| Content width   | 1280        | 738        | 350        | 280        |
| Margins         | 80          | 48         | 20         | 20         |

### 3.4 Geometry

- Content grid: 12 columns, 24px gutter, max 1280.
- Background grid: 80px lines, 18 columns at 1440; desktop only.
- Rules: 1px `#292929`, never decorative noise.
- Radius: 0 structural, 2 controls, 3–4 terminal only.
- Surfaces: canvas + one raised level maximum.
- Shadows: none except overlays/menus/dialogs.
- Borders: 1px; no heavy outlines.

### 3.5 Focus and targets

- Focus: 2px accent ring at 2px offset, never removed.
- Touch targets: 44px minimum.
- Skip link: first focusable element, targets main content.
- Hover states are enhancements, never the only affordance.

### 3.6 Motion

| Interaction      | Motion                                                | Timing |
| ---------------- | ----------------------------------------------------- | ------ |
| Name hover/focus | Outline fills solid; no scale/glow                    | 240ms  |
| Terminal cursor  | Hard step blink; stops when hidden/blurred            | 1.1s   |
| Terminal output  | Appears at once; optional opacity fade; no typewriter | 0–80ms |
| Section entrance | Fade + 12px rise once; 60ms stagger                   | 400ms  |
| Project preview  | Contrast + annotation line                            | 320ms  |
| Technical label  | Muted → accent                                        | 160ms  |
| Links/arrows     | Arrow 4px; underline draw                             | 160ms  |
| Grid             | Fade 0→100%; no scroll movement                       | 600ms  |
| Page transition  | 180ms crossfade; header persists                      | 180ms  |
| Focus ring       | Fade in                                               | 120ms  |
| Autocomplete     | Fade + 4px rise                                       | 120ms  |
| Clear            | Viewport fade; history retained                       | 80ms   |
| Mobile drawer    | Fade + 8px slide; focus trapped                       | 240ms  |
| Form focus       | 2px orange ring; label stays                          | 120ms  |
| Validation       | Message fade; no layout jump                          | 120ms  |
| Code copy        | Label changes to Copied; reverts                      | 1200ms |
| Diagram reveal   | Fade + 8px rise once                                  | 320ms  |

**Reduced motion:** content arrives first. All entrances collapse to opacity-only or none. Cursor static. Hover states remain, transitions 0.01ms. No scroll hijacking, custom cursor, loading sequence, or ambient animation.

---

## 4. Layout specification

### 4.1 Header

- Desktop: 1440 wide, 60px tall, 80px horizontal padding.
- Wordmark left: "LobiLux" Space Grotesk 18px/600, orange period.
- Center/right nav: About, Projects, Experience, Services, More; Geist 11–12px, secondary text.
- `Let's talk` primary button: orange fill, near-black text, 9–10px Geist, 6px/10px padding, radius 2.
- Sticky: at scroll > 8px, 1px bottom border and 90% canvas fill; height never changes.
- More disclosure: keep it as a disclosure; no `/more` route. Phase 03.1 items must be real/unavailable honestly. Writing and Lab are hidden until publishable content exists.
- Compact `EN / ES` selector on desktop and mobile; real links, preserves route.
- Mobile: 56px, wordmark + 44px menu button; full-screen drawer with 44px rows; focus trapped; Escape closes.
- Active route/section: underline/indicator; no bouncing.
- Résumé action is deferred until real PDFs exist. Do not link to a nonexistent file; show an honest unavailable state in More/footer if present.

### 4.2 Hero

- Desktop 1440: 840px hero, two columns: left 660–700px content; right 500px terminal.
- 1920: 1020px hero, 1280 content centered at x=320.
- 1366 stress: 708px hero, content 1280 at x=43 (inconsistent with 80px nav margins; treat as stress frame).
- 1280 stress: 660px hero, 1120 content at x=80.
- Tablet: stacked; 44px top, 48px sides, 52px bottom; terminal 660px max.
- Mobile: stacked; 32px top, 20px sides, 44px bottom; terminal 350px.
- 320: 28px top, 20px sides, 32px bottom; terminal 280px.
- Left content: `// whoami` comment; first name solid; surname outlined; alias line; statement; support; primary/secondary buttons; socials.
- Right: terminal (see §5.3).
- Decorative: blueprint grid, corner marks, scroll note, grid note. `aria-hidden`.

**Vertical balance:** desktop content is vertically centered in the available hero height. Do not top-align at 1440/1920. At 1366/1280, verify no collapse.

**Hero copy:**

- `// whoami`
- `JOSÉ LUIS`
- `SÁNCHEZ VÁZQUEZ` (outlined)
- `LobiLux · SOFTWARE DEVELOPER` (design shows `SOFTWARE DEVELOPER`; terminal role is `Software Development Intern`)
- `I like knowing how things work. Then I build my own.`
- `I build software, explore how systems work, and turn complex problems into things people can actually use. From APIs and enterprise systems to electronics and everything in between.`
- Primary action: `Explore my work` → homepage projects section (`/projects` in 03.2).
- Secondary action: `Download résumé` is approved in direction but **deferred** until 03.5. Phase 03.1 must not link to a nonexistent PDF. The nav already carries `Let's talk`.
- Socials: GitHub (confirmed). LinkedIn/email omitted until approved. More is a disclosure, not a route.

### 4.3 Section shell

Each section:

- `// comment` mono label, accent text.
- Oversized headline.
- Optional note/action on the right.
- Content.
- Hairline separation.
- Section comments are not headings; the headline is the `h2`.

### 4.4 Footer

- Desktop 1440: 36/80/40; wordmark left, build note; two link columns right; copyright bottom.
- Tablet: stacked; 24/48/28.
- Mobile/320: stacked; 20/20/24.
- No newsletter, no social wall, no contribution graph.
- Wordmark, `DESIGNED & ENGINEERED BY ME.`, corrected link columns, copyright.
- Corrected columns: Site = About, Projects, Experience, Services, Contact; Index = GitHub (confirmed), Résumé (unavailable/deferred), EN/ES.
- Remove duplicate Services and ambiguous More; normalize `LOBILUX` spelling.
- Writing/Lab hidden until publishable content exists.
- Applies to the homepage now; secondary pages adopt the same component later.

---

## 5. Component specifications

### 5.1 Wordmark

- "LobiLux" Space Grotesk 600, 18px nav; 40px brand specimen; 128px display specimen.
- Period is Geist 600, accent `#FF6B35`.
- Minimum sizes per brand page: 28px nav (specimen), 20px signature, 16px favicon. Actual nav uses 18px; use 18px for fidelity.
- Clear space = height of period.
- The identity is **provisional**; favicon is not final. Do not present a final logo claim.

### 5.2 Outlined name

- First name solid `#F5F5F5`.
- Surname outline: 2px `#F5F5F5`, fill canvas `#0C0C0C`; effectively a 2px outline.
- At 320/390 use 1–1.5px to avoid muddiness.
- Hover/focus: outline fills solid over 240ms; no scale/glow.
- Implementation: CSS `-webkit-text-stroke` with fallbacks; verify against design. Do not stack nine text nodes.
- **[Defect]** 320 screenshot shows the surname overlapping the first name and the outline becoming muddy. Fix line-height/margins/stroke; get owner sign-off.
- The full legal name remains available to assistive tech and search engines via `aria-label`/text.

### 5.3 Terminal

- Window: fill `#080808`, border `#292929` 1px, radius 3px; title bar 28px `#0F0F0F`, bottom border; 6px window keys `#3D3D3D` radius 1; title mono 7.5px `#8A8A8A`; right meta 6.5px `#5A5A5A`.
- Body: padding 14px; gap 6px; mono 11px.
- Prompt: user `#FF936B`, colon `#8A8A8A`, tilde `#FF6B35`, dollar `#F5F5F5`.
- ASCII L: 80px wide, accent, 11px, line-height 1.05, eight lines as in §5.4.
- Palette swatches: 10×10px, radius 1, colors `#1C1C1C`, `#E85A28`, `#34D399`, `#FBBF24`, `#38BDF8`, `#5A5A5A`, `#22D3EE`, `#F5F5F5`; decorative.
- Identity rows: Name, Alias, Role, Education, University, Focus, Interests, Status. Location/OS/Editor stay in canonical data for Uses, not the visible fastfetch output.
- Cursor: 6×11px accent block; 1.1s hard blink; static under reduced motion.
- Fixed viewport: 360px desktop, 340px at ≤639, 320px at ≤359; internal scroll; page never grows.
- Initial fastfetch is already rendered; no typing gate.
- Terminal labels: 12px guideline; output mono 11–12px, `#A3A3A3`/`#F5F5F5`, keys in `#FF936B`.
- Commands: fastfetch, help, whoami, stack, projects, contact, ls, cd, history, clear, exit. `cat resume.pdf` returns an honest unavailable message until the PDF exists; never point to a nonexistent file or redirect to Contact.
- Focus: 2px accent ring at 2px offset. On eligible desktop homepage visits the input receives initial focus after hydration with `preventScroll`; direct hashes, restored scroll, reloads and history restoration are not overridden.
- Scoped keyboard activation: neutral printable typing focuses the terminal only while the hero is visible and no interactive control is focused. Modifier shortcuts, IME composition, Space, Tab and navigation keys are not intercepted.
- Escape blurs and dismisses focus. Typing does not recapture focus until the visitor deliberately reactivates the terminal. A persistent auto-focus toggle is available in the terminal hint.
- Mobile: stacked; command chips 44px; compact identity rows; no automatic focus or virtual keyboard.
- No autocomplete list is implemented in Phase 03.2.3. Tab is not intercepted and leaves the terminal.
- Accessibility: `aria-live="polite"`, label, keyboard complete, no focus trap, logical Tab order, skip link preserved.
- Terminal is optional; all essential info is on pages.

### 5.4 ASCII L mark

Exact eight lines, left-aligned, no leading whitespace:

```text
██
██
██
██
██
██
████████
████████
```

- Two-character stem, eight-character base.
- JetBrains Mono 11px, line-height 1.05, accent `#FF6B35`.
- Render as a `<pre>` with `aria-hidden="true"` and an accessible label such as "LobiLux L mark".
- Do not replace with an image or draw a different geometric L.
- Use the same mark in hero terminals, terminal master, fastfetch specimen, and compact mobile.
- At 320, keep the same eight-line arrangement; reduce container size, not the character arrangement.

### 5.5 Buttons

| Variant    | Fill      | Border        | Text               | Radius | Padding                                        |
| ---------- | --------- | ------------- | ------------------ | ------ | ---------------------------------------------- |
| Primary    | `#FF6B35` | none          | `#0C0C0C`          | 2px    | 12/18 desktop; 11/16 mobile; full-width mobile |
| Secondary  | `#2A140B` | 1px `#FF6B35` | `#FF936B`          | 2px    | 11/16 desktop; 10/14 mobile                    |
| Nav CTA    | `#FF6B35` | none          | `#0C0C0C`          | 2px    | 6/10                                           |
| Link/arrow | none      | none          | `#A3A3A3` → accent | —      | —                                              |

- Text: Geist 11–13px, 500 for primary.
- Hover: primary darkens to `#E85A28`; secondary tint lightens; arrow moves 4px.
- Focus: 2px accent ring at 2px offset.
- Disabled: 40% opacity, no pointer; still readable.
- Never white text on orange.

### 5.6 Form controls

- Label: mono 7–8px uppercase, `#8A8A8A`/`#FF936B`.
- Input: `#151515` fill, 1px border, radius 2, height 40px, padding 8/10, mono 9px placeholder `#8A8A8A`.
- Textarea: 80px+ height.
- Error: `#F87171` border/text; `aria-invalid`; message below.
- Focus: 2px accent ring at 2px offset; label stays.
- **Accessibility override:** control border `#646464` for 3:1; design uses `#292929` (1.26:1). Owner approval required.
- Inquiry type: segmented radio group; selected uses accent tint/border; 44px targets.
- Submit: primary button with arrow; disabled during submit; progress state.
- Turnstile widget: dark theme, explicit rendering, 300px/flexible; reset on failure/expiry.
- Honeypot: visually hidden, `tabindex="-1"`, `autocomplete="off"`.

### 5.7 Project card

- Master: 2-column desktop; natural reflow; 1-column mobile.
- Cover: 170px height, `#151515`, bottom border, 14/16 padding; note mono 7px muted; cover word Space Grotesk 38px/600 (DISAGS on the only public project).
- Body: 14/16/16 padding, gap 7; category mono 8px accent; status mono 8px muted; title Space Grotesk 24px/500; description Geist 11.5px/1.55; tech mono 7.5px; actions mono 8.5px.
- Actions: case study, website, GitHub, private source, lab entry; only valid actions render.
- Hover/focus: preview contrast + annotation line 320ms; no lift/scale.
- Entire card is not a link if multiple actions; title is the primary link; focus ring on links.
- Cover variants: typographic fallback and optional approved image. The image is referenced through `ProjectMedia` (`cover.mediaId`) and only renders when `approved: true`; an unapproved or missing asset falls back to the typographic cover.
- Image cover: edge-to-edge background, directional dark scrim, fixed dimensions and no CLS, focal position via `cover.imagePosition`. No fictional ERP screenshot, stock image, device frame, neon effect or heavy blur.
- A design-only abstract specimen lives in `assets/design-only/`; it is never production content.
- Stress-test specimens remain design-only and are not production routes.

### 5.8 Technology arsenal

- 9 categories: Programming languages, Frontend, Backend, Databases & caching, Mobile development, Infrastructure & integrations, Design & prototyping, Development environment, Currently exploring.
- Category label: mono 7px uppercase, accent, 0.5 tracking, 1px top border.
- Item: 20px logo + Geist 10px label; 220px max; 8px gap.
- Monochrome at rest; brand color on hover/focus; 160ms.
- Items are static (not links) unless an official URL is approved.
- Currently exploring: dashed accent top border; status labels.
- Missing marks: Zed/Pencil typographic; SAP HANA uses SAP; exploring interests typographic.
- Responsive: 3 columns desktop, 2 tablet/mobile, 1 at 320 for long labels? Design uses 2 at 320; verify.
- No proficiency scores.

### 5.9 Timeline

- One continuous 2px rail from current marker centre to previous marker centre; no horizontal separators.
- Markers: 14px; 2px border; current solid orange; previous hollow `#A3A3A3`; education hollow orange.
- 24px rail-to-content; 32–36px between entries.
- Entry: kind + date range mono 7–8px; role title Space Grotesk 18–24px; organization/location; summary Geist 11px; tech mono 7.5px.
- No glow, shadow, pulse, or animation.
- Education is a separate group with its own internal rail, not connected to employment.
- Education order: Universidad Politécnica de Aguascalientes (2023–2027, expected, in progress), then CETIS No. 80 (2020–2023, completed).
- Mobile/tablet stack professional before education; labels are desktop-only.
- No hardcoded duration; derive from dates if needed.
- Markers are decorative; dates and roles are text.

### 5.10 Service rows

- Editorial rows, not feature cards.
- Title Space Grotesk 18–24px; description Geist 11px; deliverables/good fit mono 7.5px; arrow right.
- Hairline separators; hover row subtle; no card boxes.
- 4 services + a five-stage collaboration timeline on the services page.
- Collaboration timeline reuses the Experience marker/rail language: 14px circular markers, 2px rail, orange accent, no decorative numbering, no cards, no arrows or badges.
- Desktop: one horizontal rail; markers aligned above their text columns. Tablet/mobile: vertical rail with markers on the left and content on the right; the rail ends at the final stage.
- No stage is presented as active.
- No pricing, guarantees, or client logos.

### 5.11 Section comment

- `// projects` mono 10px accent text.
- One comment, one oversized headline, at most one action.
- No pills, breadcrumbs, or eyebrow cards.
- Comments are labels, not headings.

### 5.12 Empty/feedback states

- Empty catalog: "NO PROJECTS IN THIS CATEGORY" + "Show all projects to return to the full catalog."
- Empty writing: "NO PUBLISHED ARTICLES YET" + "The first article will appear here when it is finished and approved."
- Unknown terminal: recoverable error; navigation untouched.
- Contact success: "Message sent. I'll reply by email." (production; design's "This is a preview" is a specimen).
- Contact failure: retry guidance; no provider details.
- Form validation: inline messages, no layout jump.

### 5.13 Article

- Title, draft badge (dev only), category, reading time, contents, prose, code blocks, decision table, prev/next.
- Prose width ~720px; body 16px/1.7.
- Code block: `#080808`, border, mono 12px, filename, copy button.
- Decision table: semantic table, 3 columns, not layout.
- No published article at launch; template only.

### 5.14 404 / system states

- 404: `// system — error`, large 404, terminal path `$ cd /not-a-route`, `ERROR 404`, "Path not found.", return home/explore work.
- The terminal motif is decorative; no terminal required.
- 500/loading/empty/offline are specimens, not routes.
- Localized `/es/404`.

---

## 6. Page composition

### 6.1 Homepage

Order: Nav → Hero → Projects → Tech Stack → Experience → Services → Contact → Footer.

- Projects: comment `// projects`, headline `From ideas to running systems.`, action `All projects`, one published project card.
- Tech: `// tech_stack`, `The tools I use to build, test and ship.`, `Full environment`, 9 categories.
- Experience: `// experience`, `Building my path.`, note, timeline + education.
- Services: `// services`, `Turning problems into solutions.`, note, 4 rows.
- Contact: `// contact`, `Let's build something` + outlined `that outlives the demo.`, copy, `Start a conversation`, form note.
- Footer.

### 6.2 About

- `// whoami`, `Curiosity is my default state.`
- Intro, two body paragraphs, pull quote.
- Currently panel: education (UPA + CETIS), institutions, environment, focus, experience. No Location metadata.
- `WHERE CURIOSITY GOES`: 6 items (Software architecture, Mathematics, Cybersecurity, Electronics, Game development, Continuous learning).
- Cross-links: Projects, Experience, Contact.
- Footer.

### 6.3 Experience

- `// experience`, `Building my path.`
- Lede.
- Timeline: DISAGS current, UPA previous, education group (UPA then CETIS No. 80).
- `Get in touch` CTA.
- Footer.

### 6.4 Projects

- `// projects`, `Built, explored, documented.`
- Lede: private work labeled; no fictional links/metrics.
- One public project (DISAGS); single-project wide card; no filters or empty-state placeholder.
- Footer.

### 6.5 Case study

- `// case study / disags-erp`, `DISAGS ERP`.
- Lede.
- Metadata: Role, Status, Stack, Scope.
- Contents navigation without decorative numbering; sticky on desktop, compact collapsible index on mobile; active section uses `aria-current="location"`.
- Section comments: `// context`, `// constraints`, `// responsibilities`, `// technical_decisions`, `// architecture`, `// modules`, `// interfaces`, `// challenges_lessons`, `// status`, `// related`.
- Architecture diagram: Client React/TypeScript/Apollo → API NestJS/GraphQL → Hybrid authorization (RBAC + PBAC) → PostgreSQL → external SAP Business One.
- Authorization is a backend responsibility, not a separate deployed service.
- No private details. Employer-authorized high-level content only.

### 6.6 Services

- `// services`, `Turning problems into solutions.`
- Lede.
- 4 service rows with deliverables/good fit.
- `COLLABORATION PROCESS`: Understand → Define → Build → Deliver → Iterate. No decorative numbering; subtle connected rules and dot markers.
- CTA `Have a problem worth solving? Start a conversation`.
- Footer.

### 6.7 Writing

- `// dev_log`, `Thoughts beyond the code.`
- Lede: log empty for now; drafts marked; no unpublished idea presented as an article.
- Featured draft card (design specimen; do not publish).
- Search/filter (design).
- Draft entries (design specimens; do not publish).
- Empty state.
- Footer.

**At launch:** show the index with an honest empty state, no fake drafts. The draft article template remains unpublished.

### 6.8 Uses

- `// arsenal` + `// uses`.
- `The tools behind the work.` / `A working environment, not a shopping list.`
- OS Arch Linux; Editor Zed; feature cards.
- Specification table: OS, Editor, Version control Git, Electronics ESP32/soldering (exploring).
- Note `The workbench evolves with the work.`; `VIEW LAB →`.
- Footer.

### 6.9 Lab

- `// experiments`, `What happens if...?`
- Lede.
- 4 cards with statuses: ESP32 sensor node (exploring), Interface lab (exploring), Game experiments (idea), Architecture notes (idea).
- Note `The Lab is allowed to be unfinished.`; detail template link.
- Detail: `// lab / esp32-sensor-node`, title, lede, status, stack, hypothesis, objective, approach, tools, progress, results, lessons, related, back.
- No results until real.
- Footer.

### 6.10 Contact

- `// contact`, `Let's make something that works.`
- Lede.
- Form: inquiry type (Employment, Freelance, Collaboration, General), name, email, message, budget (optional, freelance), Turnstile, submit, required note.
- What to expect: reply through chosen channel; clear next step, not a sales sequence; scope conversation, not a pitch deck; Email/GitHub/LinkedIn.
- Form states: validation, submitting, success, failure.
- Footer.

**Design copy issue:** "Email me or connect on GitHub and LinkedIn" implies a public email. Use "Use the form, or connect on GitHub and LinkedIn" unless email is approved.

### 6.11 404

- 404 error panel; return home/explore work; other states are specimens.
- Localized.

---

## 7. Approved content inventory

### 7.1 Identity

- José Luis Sánchez Vázquez / LobiLux.
- Software Developer; Software Development Intern at DISAGS.
- Computer Systems Engineering student, Universidad Politécnica de Aguascalientes, 2023–2027 (Expected), in progress.
- Technical High School — Programming, CETIS No. 80, 2020–2023, completed.
- Aguascalientes, Mexico (canonical data only; not shown in the About metadata panel).
- Arch Linux · Zed; Git · Zsh.
- Focus: software, systems, interfaces; full-stack & systems.
- Interests: security, electronics, architecture.

### 7.2 Experience

- DISAGS — Software Development Intern — Nov 2024–Present — internal enterprise software, SAP B1, APIs, access control, automation.
- Universidad Politécnica de Aguascalientes — Full-stack Developer — Aug–Nov 2024 — Angular, NestJS, PostgreSQL, PHP.
- Education as above: UPA first, CETIS No. 80 second.

### 7.3 Projects

- DISAGS ERP — professional/internal — enterprise platform for a pharmaceutical distributor. **Only public project; employer-authorized case study published.**
- ESP32 sensor node and Interface experiments — removed as demonstration records.

### 7.4 Services

- Full-stack web systems.
- Internal tools & business software.
- APIs & integrations.
- Workflow automation.

### 7.5 Social/contact

- GitHub confirmed.
- LinkedIn open.
- Email open; form is default.
- No phone, address, birthday, or unnecessary personal details.

---

## 8. Design QA status (from the file)

Passed:

- Approved identity; typography; solid + outlined name; hairlines/soft grid.
- Route coverage; responsive 1440/834/390/320; 320 parity.
- Homepage navigation; footer; terminal stack; L mark; timeline; confidentiality.
- No invented employment/contact/repositories/metrics/completed experiments.
- No code/implementation started.

Partial/open:

- Component masters incomplete; page frames composed rather than broadly instanced.
- Homepage toolkit categories now complete; logo matrix mostly complete.
- Writing/article draft template; no published content.
- Terminal hero terminals are synchronized copies, not one instance.
- Interactive hover/focus/motion cannot be verified in a static file.
- Tablet case-study diagram omits SAP.
- Case-study numbering/missing Interfaces.
- 320 outline overlap and micro-type readability.
- Control-border contrast.
- Footer duplication/missing Contact.
- No language selector or résumé link.
- "14 routes" ambiguity.
- `cat resume.pdf` points to contact instead of the PDF.

---

## 9. Design → implementation mapping

| Pencil pattern           | Astro/React implementation                               |
| ------------------------ | -------------------------------------------------------- |
| Nav / More / drawer      | `Header.astro` + `nav.ts` + `<dialog>` drawer            |
| Wordmark                 | `Wordmark.astro`                                         |
| Hero name                | `HeroName.astro` + `.outlined` CSS                       |
| Blueprint grid           | `.blueprint-grid` CSS pseudo-element                     |
| Terminal                 | `Terminal.tsx` + `TerminalStatic.astro` + `terminal.css` |
| ASCII L                  | `AsciiL.astro` / constant in `src/lib/terminal/mark.ts`  |
| Project card             | `ProjectCard.astro` + `projects.ts`                      |
| Filters                  | `ProjectFilter.astro` + small vanilla script             |
| Technology category/item | `TechnologyArsenal.astro`, `TechnologyItem.astro`        |
| Timeline                 | `Timeline.astro` + `experience.ts`, `education.ts`       |
| Service row              | `ServiceRow.astro` + `services.ts`                       |
| Section comment/head     | `SectionHeader.astro`                                    |
| Buttons                  | `Button.astro`                                           |
| Form fields              | `FormField.astro` + `ContactForm.tsx`                    |
| Article                  | `ArticleLayout.astro` + MDX components                   |
| 404                      | `404.astro` + `ErrorPanel.astro`                         |
| Footer                   | `Footer.astro`                                           |
| Metadata                 | `Seo.astro` + `seo.ts`                                   |

---

## 10. Visual QA checklist

### Desktop 1440

- [ ] Nav 60px, 80px margins, active underline, More dropdown.
- [ ] Hero 840px, two columns, vertically centered, name outline correct, terminal 500px.
- [ ] Grid lines 80px, subtle, content edge slightly stronger.
- [ ] Section paddings 96/80; headlines correct.
- [ ] Project cards 2 columns, cover 170px, metadata readable.
- [ ] Arsenal 3 columns, 9 categories, mono at rest/brand on hover.
- [ ] Timeline continuous rail, markers correct.
- [ ] Services rows, not cards.
- [ ] Contact outline statement, form layout.
- [ ] Footer columns, copyright, version.

### Tablet 834

- [ ] Nav 56px, 48px margins.
- [ ] Hero stacked, 738 content, terminal 660 max.
- [ ] Projects 2 columns, tech 2 columns.
- [ ] Timeline stacked professional before education.
- [ ] Footer stacked.
- [ ] Case-study diagram includes SAP.

### Mobile 390

- [ ] Nav 56px, 20px margins, 44px menu.
- [ ] Hero 350 content, name 46/40, terminal 350.
- [ ] Actions full-width, 44px.
- [ ] Projects 1 column, tech 2 columns.
- [ ] Timeline continuous, dates visible.
- [ ] Footer stacked.

### 320

- [ ] No horizontal scroll.
- [ ] Hero 280 content, name 34/20, no overlap.
- [ ] Terminal compact, 280 wide, eight-line L.
- [ ] Projects 1 column, tech 2 columns, services rows.
- [ ] Footer present.
- [ ] All sections present; none silently removed.

### Interaction

- [ ] Focus visible on all controls.
- [ ] Skip link works.
- [ ] More dropdown keyboard/Escape.
- [ ] Drawer focus trap/Escape.
- [ ] Terminal keyboard, history, clear.
- [ ] Form validation, submitting, success, failure.
- [ ] Reduced motion: no entrance animation, static cursor.
- [ ] Forced colors: outlined name solid, borders visible.

---

## 11. Design defects and decisions

Status: Phase 03.1 owner-approved corrections are marked **Approved**. Secondary-page-only items are deferred.

1. **320 outlined surname overlap/muddiness — Approved.** Fix spacing/stroke; update Pencil 320 frame.
2. **1366 hero/nav margin inconsistency — Approved.** Use a fluid container; verify 1366; update Pencil.
3. **Footer duplication/missing Contact/wordmark spacing — Approved.** Correct homepage footer; update Pencil; secondary pages later.
4. **Case-study numbering/missing Interfaces/tablet SAP — Approved, deferred to 03.2.** Fix content/diagram when the page is implemented.
5. **Control border contrast — Approved.** Use `#646464` for essential controls/focus/state; keep decorative hairlines subtle; update Pencil tokens/components.
6. **Micro-type readability — Approved.** Apply 10–11px decorative, 12px terminal, 14px nav/form labels, 16px body; update Pencil frames.
7. **Language selector — Approved.** Add compact EN/ES desktop/mobile; update Pencil.
8. **Résumé actions — Approved direction; deferred to 03.5.** Do not link to nonexistent PDFs in 03.1.
9. **`cat resume.pdf` — Deferred until 03.5.** Never point to a nonexistent file; never redirect to Contact.
10. **“Email” social implies a public address — Open.** Use contact form unless email approved.
11. **“14 routes” ambiguity — Resolved in Phase 03.1.** No `/more` route; Writing/Lab hidden; homepage-only in 03.1.
12. **Brand wordmark/favicon provisional — Open.** Final mark/favicon/OG image pending.
13. **Character identity undecided — Confirmed no mascot.** Do not add.
14. **Hero `SOFTWARE DEVELOPER` vs terminal `Software Development Intern`.** Both are intentional: identity vs current role.
15. **Project card actions** — Only valid actions render; no fake links.

---

## 12. What not to copy from the design file

- Component library specimens as pages.
- Stress-test frames (1920/1366/1280 heroes, 1/3/6/12 catalogs) as routes.
- Draft writing cards as published articles.
- "This is a preview. No message was sent." as production success copy.
- System state specimens (500/loading/empty/offline) as routes.
- Terminal hidden/easter-egg commands as required behavior.
- Placeholder repository URLs, metrics, or activity.
- The provisional favicon as final.
- Any private DISAGS screenshot or reconstructed interface.
