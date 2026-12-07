# Architecture — LobiLux Portfolio

**Status:** Phase 03.0 approved. Phase 03.1 implemented. Phase 03.1.1 visual refinement implemented; awaiting owner visual approval.
**Date:** 2026-12-05
**Owner:** José Luis Sánchez Vázquez (LobiLux)

## Phase 03.1 amendments

The owner approved Phase 03.0 with these changes:

1. **Bidirectional Pencil MCP workflow.** `DESIGN.pen` is a living design source. Inspect approved frames, implement, compare browser screenshots, correct both sides, update responsive variants and design docs, and save `DESIGN.pen`. Visual/interaction changes must be represented in Pencil. See ADR-0013.
2. **Contact delivery abstraction.** Normalize submissions to `ContactInquiry` and deliver through a `ContactDestination`; initial implementation is `EmailDestination`, optionally via a provider adapter. Keep provider credentials and recipients server-side. No CRM/queue/database/webhook/MCP infrastructure now. Resend remains proposed. See `CONTENT_MODEL.md` §2.13 and ADR-0006.
3. **README terminal image.** The profile README will include a deterministic, self-contained terminal image generated from the same canonical profile data: `assets/generated/fastfetch.svg`, optional PNG fallback. No GitHub API or dynamic stats. Implemented in Phase 03.5, not 03.1. See ADR-0008.
4. **Approved design corrections.** Fix 320 surname legibility, 1366 hero/nav margins, interactive control contrast, functional micro-typography, footer links/Contact, case-study numbering/SAP (when that page is implemented), language selector, and résumé actions. Typography guidelines: decorative metadata 10–11px, terminal labels 12px, navigation 14px, form labels 14px, body 16px. Defer corrections exclusive to secondary pages.
5. **Navigation.** Keep `More` as a disclosure; no `/more` route. Add a compact EN/ES selector to desktop/mobile. Writing and Lab remain hidden until publishable content exists.
6. **Hero actions.** Primary `Explore my work`; secondary `Download résumé` is deferred until real PDFs exist. Phase 03.1 must not link to nonexistent PDFs.
7. **Dependency approval.** Install pinned compatible versions; verify actual installation and peers; no forced resolutions; commit the Bun lockfile; use supported Node in CI. No Motion unless a specific interaction requires it.
8. **Phase 03.1 scope.** Foundation and homepage only. No production contact Worker, no résumé PDFs, no README generator, no deployment, no remote push.

Legend:

- **[Confirmed]** — explicit owner requirement or verified repository/design fact.
- **[Proposed]** — implementation recommendation, pending owner approval.
- **[Open]** — decision or input still required.

---

## 1. Executive summary

The portfolio is a **static-first Astro application** with two React islands and one small Cloudflare Worker endpoint.

- Every public page is prerendered to HTML at build time.
- Astro renders the document shell, layouts, content, and SSG routes.
- React hydrates only the interactive terminal and the contact form.
- TypeScript data modules are the single source of truth for profile, technologies, experience, education, services, links, résumé configuration, and site configuration.
- Astro Content Collections + MDX hold long-form projects, articles, and experiments, validated with Zod at build time.
- English is served from `/`; Spanish from `/es/` with identical slugs.
- Cloudflare Workers with Static Assets serves `dist/` and runs `POST /api/contact`.
- Cloudflare Turnstile, server-side Zod validation, a honeypot, and Cloudflare rate limiting protect the contact endpoint.
- English and Spanish PDF résumés are generated with Playwright Chromium during CI/build from the same canonical data.
- A deterministic README generator updates only explicitly marked sections of the root GitHub profile README.
- The site uses Tailwind CSS v4 for layout utilities and native CSS for the design system, grid, terminal, timeline, and print layout.

This architecture deliberately avoids a database, authentication, a CMS, a monorepo, a traditional backend framework, and client-side routing.

---

## 2. Confirmed decisions vs proposed implementation

| Area                            | Status                                         | Decision                                                                                                                |
| ------------------------------- | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Visual source                   | Confirmed                                      | `DESIGN.pen` remains the visual source of truth. Preserve it and `assets/tech/`.                                        |
| Rendering                       | Confirmed                                      | Astro with static output.                                                                                               |
| Interactivity                   | Confirmed                                      | React for interactive islands.                                                                                          |
| Language                        | Confirmed                                      | TypeScript strict mode.                                                                                                 |
| Styling                         | Confirmed                                      | Tailwind CSS + native CSS.                                                                                              |
| Package manager                 | Confirmed                                      | Bun.                                                                                                                    |
| Long-form content               | Confirmed                                      | MDX + Astro Content Collections + Zod.                                                                                  |
| Testing                         | Confirmed                                      | Vitest unit, Playwright E2E/PDF.                                                                                        |
| CI/CD                           | Confirmed                                      | GitHub Actions.                                                                                                         |
| Hosting                         | Proposed                                       | Cloudflare Workers with Static Assets.                                                                                  |
| Contact                         | Confirmed requirement; proposed implementation | Cloudflare Worker + Turnstile + email provider abstraction. Resend proposed.                                            |
| Résumé                          | Confirmed requirement; proposed implementation | Build-time Playwright PDF generation from a print layout.                                                               |
| README                          | Confirmed requirement; proposed implementation | Deterministic generator with marked sections.                                                                           |
| License                         | Proposed                                       | MIT for code; separate content/trademark notice. Pending owner confirmation.                                            |
| Database/auth/CMS               | Confirmed excluded                             | None.                                                                                                                   |
| Theme                           | Confirmed                                      | Dark only. No light theme.                                                                                              |
| Mascot                          | Confirmed excluded                             | No character/mascot.                                                                                                    |
| Domain                          | Confirmed                                      | Canonical production domain: `https://lobilux.dev`. `www.lobilux.dev` redirects to the apex. HTTPS is mandatory.        |
| Contact recipient/provider      | Open                                           | Recipient address, sender domain, Resend confirmation pending.                                                          |
| Public email/additional socials | Open                                           | LinkedIn is confirmed (`https://www.linkedin.com/in/luis-sanchez-vazquez/`); email and other socials remain unapproved. |

---

## 3. System context

```text
                    ┌──────────────────────────────────────────────┐
                    │                Visitor browser               │
                    │  HTML + CSS + minimal JS + React islands     │
                    └───────────────┬──────────────────────────────┘
                                    │ HTTPS
                                    ▼
             ┌─────────────────────────────────────────────────────┐
             │        Cloudflare Workers + Static Assets           │
             │                                                     │
             │  /assets/*, /_astro/*, HTML, PDFs  ──► static files │
             │  /api/contact                      ──► Worker        │
             └───────────────┬──────────────────────┬──────────────┘
                             │                      │
                             │                      ▼
                             │            ┌───────────────────┐
                             │            │ Cloudflare        │
                             │            │ Turnstile         │
                             │            └───────────────────┘
                             │                      │
                             │                      ▼
                             │            ┌───────────────────┐
                             │            │ Resend (proposed) │
                             │            │ Email provider    │
                             │            └──────────┬────────┘
                             │                       │
                             ▼                       ▼
                    ┌─────────────────┐      ┌──────────────────┐
                    │ Build artifacts │      │ Owner inbox      │
                    │ dist/ + PDFs    │      │ fixed recipient  │
                    └─────────────────┘      └──────────────────┘
```

There is no application database and no server-side session. The site is read-only except for the contact endpoint, which forwards a message to a fixed recipient and discards it.

---

## 4. Rendering model

### 4.1 Static pages

All routes are prerendered. Astro's default `output: 'static'` is retained. No adapter is required for the Astro build; Cloudflare serves the output as static assets.

Pages are composed from:

- `BaseLayout.astro` — document head, locale, metadata, fonts, skip link, header, footer.
- Page layouts — `PageLayout.astro`, `ArticleLayout.astro`, `PrintLayout.astro`.
- Astro components — section headers, project cards, technology arsenal, timeline, services, etc.
- React islands — only where stateful interaction is required.

### 4.2 Islands

| Island            | Hydration        | Why                                                                                                                                   |
| ----------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `Terminal.tsx`    | `client:idle`    | Keyboard input, command history, bounded output. Initial fastfetch output is server-rendered, so content is visible before hydration. |
| `ContactForm.tsx` | `client:visible` | Async submission, validation states, Turnstile lifecycle. Below the fold on contact page.                                             |

No other page-level React. Header dropdown/drawer, project filters, and article search/filter use native HTML and small vanilla TypeScript modules. This keeps the default page JavaScript close to zero.

**Proposed:** use `client:idle` for the terminal rather than `client:load`, and never hydrate the contact form on non-contact pages.

### 4.3 Progressive enhancement

- All essential content, navigation, links, and résumé URLs are present in HTML.
- The terminal is an optional enhancement.
- The contact form requires JavaScript because Turnstile requires JavaScript; a `<noscript>` message explains this. Essential contact information is not gated by the terminal.
- CSS handles hover/focus/active states; JavaScript is not required to discover navigation.

---

## 5. Technology decisions

### 5.1 Verified versions

Versions verified against the npm registry and official documentation on **2026-12-05**.

| Package                     | Version        | Scope                                              |
| --------------------------- | -------------- | -------------------------------------------------- |
| `astro`                     | `7.4.14`       | Runtime/framework                                  |
| `@astrojs/react`            | `7.1.9`        | React integration                                  |
| `@astrojs/mdx`              | `8.1.6`        | MDX integration                                    |
| `@astrojs/sitemap`          | `3.7.7`        | Sitemap                                            |
| `react`                     | `19.3.1`       | Islands                                            |
| `react-dom`                 | `19.3.1`       | Islands                                            |
| `tailwindcss`               | `4.3.5`        | Styling                                            |
| `@tailwindcss/vite`         | `4.3.5`        | Vite plugin                                        |
| `zod`                       | `4.6.7`        | Worker validation; content schemas use `astro/zod` |
| `typescript`                | `6.0.3`        | Type checking                                      |
| `@astrojs/check`            | `0.9.12`       | Astro diagnostics                                  |
| `vitest`                    | `5.1.2`        | Unit tests                                         |
| `@playwright/test`          | `1.65.2`       | E2E                                                |
| `playwright`                | `1.65.2`       | PDF generation script                              |
| `@axe-core/playwright`      | `4.14.1`       | Accessibility scans                                |
| `wrangler`                  | `4.171.0`      | Cloudflare deploy/dev                              |
| `@cloudflare/workers-types` | `5.20261203.1` | Worker types                                       |
| `@types/react`              | `19.3.3`       | Types                                              |
| `@types/react-dom`          | `19.3.0`       | Types                                              |
| `@types/node`               | `24.9.2`       | Tooling types (aligned with CI Node 24.x)          |
| `@types/bun`                | `1.4.5`        | Bun script types                                   |
| `@lhci/cli`                 | `0.16.1`       | Optional Lighthouse CI                             |

**Important compatibility note:** the latest TypeScript is `7.0.2`, but `@astrojs/check@0.9.12` declares peer support for TypeScript `^5.0.0 || ^6.0.0`. The project pins **TypeScript 6.0.3**. Revisit when `@astrojs/check` supports TypeScript 7.

**Runtime requirement:** Astro 7 requires Node `>=22.23.4`; Wrangler requires Node `>=22.12.0`. Local environment verified: Bun `1.4.5`, Node `26.14.0`. CI should use Node 24.x (satisfies Astro) and Bun 1.4.5.

### 5.2 Astro 7 notes

- Vite 8 is the bundler; Tailwind v4's Vite plugin and Vitest 5 both support Vite 8.
- Sätteri is the default Markdown processor; `@astrojs/markdown-remark` is not installed unless remark/rehype plugins are needed. The project does not need remark/rehype plugins initially.
- The Rust compiler is strict about invalid HTML. Templates must use valid nesting and close all non-void tags.
- `compressHTML: 'jsx'` is the default; explicit spaces are required between adjacent inline elements. Use `{" "}` where needed.
- `src/fetch.ts` is reserved for advanced routing. Do not create it for another purpose.
- `astro preview --background` is available for CI PDF generation.

### 5.3 Deliberately excluded dependencies

| Dependency                            | Reason                                                                                               |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| UI/component library                  | The design is bespoke; generic kits would violate the visual direction.                              |
| Motion library                        | CSS animations/transitions are sufficient. Motion is not meaningful enough to justify a runtime.     |
| `resend` SDK                          | The Worker uses `fetch` against the documented REST API; smaller bundle, fewer dependencies.         |
| Fontsource packages                   | Astro 7's Fonts API with the Fontsource provider handles download, preload, and optimized fallbacks. |
| Icon package                          | A small set of Lucide SVG paths is inlined with attribution.                                         |
| Database/CMS/auth                     | Explicitly out of scope.                                                                             |
| `gray-matter`, `reading-time`, `clsx` | Astro collections and small local helpers cover these needs.                                         |

---

## 6. Repository and module architecture

### 6.1 Layering

```text
src/pages/            route composition only
  └── src/layouts/    document shells and page chrome
        └── src/components/  presentation + islands
              └── src/lib/   pure helpers and domain logic
                    └── src/data/ + src/content/  canonical content

worker/               independent runtime for POST /api/contact
scripts/              build-time generators (PDF, README, validation)
tests/                unit + E2E
```

Rules:

- Pages do not contain business copy or duplicated data.
- Components receive typed props; they do not import page-specific data unless they are page-level compositions.
- `src/lib/` is framework-agnostic where possible.
- `worker/` does not import Astro components or site data. It shares only validation/types that are runtime-safe.
- `scripts/` may import `src/data/` but must not import browser-only code.

### 6.2 Proposed directory tree

See `AGENTS.md` for the target tree. Key additions:

```text
src/components/
├── astro/
│   ├── Header.astro
│   ├── Footer.astro
│   ├── SectionHeader.astro
│   ├── ProjectCard.astro
│   ├── ProjectFilter.astro
│   ├── TechnologyArsenal.astro
│   ├── TechnologyItem.astro
│   ├── Timeline.astro
│   ├── ServiceRow.astro
│   ├── ContactDetails.astro
│   ├── FormField.astro
│   ├── EmptyState.astro
│   ├── Seo.astro
│   ├── LanguageSwitcher.astro
│   └── TerminalStatic.astro
├── islands/
│   ├── Terminal.tsx
│   └── ContactForm.tsx
└── ui/
    ├── Button.astro
    ├── Link.astro
    ├── Tag.astro
    └── Icon.astro

src/lib/
├── terminal/
│   ├── registry.ts
│   ├── parser.ts
│   ├── types.ts
│   └── commands/
├── seo.ts
├── dates.ts
├── content.ts
├── validation/
│   ├── contact.ts
│   └── content.ts
└── readme/
    └── generate.ts
```

---

## 7. Data and content flow

```text
src/data/profile.ts ─────────┬──► pages (hero, about, contact)
src/data/experience.ts ──────┤──► terminal (whoami)
src/data/technologies.ts ────┤──► terminal (stack)
src/data/projects.ts ────────┤──► résumé selection
src/data/services.ts ────────┤──► README generator
src/data/resume.ts ──────────┘──► print pages ──► Playwright ──► PDFs

src/content/projects/**/*.mdx ──► /projects/[slug]
src/content/writing/**/*.mdx  ──► /writing/[slug]
src/content/lab/**/*.mdx      ──► /lab/[slug]
```

### 7.1 Single source of truth

- Human-readable structured fields use `Localized<T> = { en: T; es: T }`.
- Stable IDs, dates, URLs, technology references, and enum values are locale-independent.
- Terminal commands, résumé pages, README sections, cards, and page metadata read from the same records.
- No copy is duplicated between English and Spanish page templates; only the localized values differ.
- Project/résumé/README inclusion is controlled by data, not by separate documents.

### 7.2 Content collections

- Projects: shared metadata in `src/data/projects.ts`; localized MDX body in `src/content/projects/{en,es}/<slug>.mdx`.
- Writing: localized metadata + body in `src/content/writing/{en,es}/<slug>.mdx`; drafts excluded from production.
- Lab: shared metadata in `src/data/experiments.ts`; localized MDX body in `src/content/lab/{en,es}/<slug>.mdx`.
- Every published dynamic route has an English and Spanish entry. A build-time validation script enforces parity.
- Zod schemas use `astro/zod` so the schema version matches Astro's bundled Zod.

See `CONTENT_MODEL.md` for the full schema.

---

## 8. Styling architecture

### 8.1 Layers

1. **Tokens** — `src/styles/tokens.css`: colors, typography, spacing, radii, borders, motion, z-index, content widths.
2. **Tailwind theme** — `@theme inline` maps tokens to Tailwind utilities.
3. **Base** — `src/styles/global.css`: reset, body, selection, focus, typography defaults, reduced motion.
4. **Feature CSS** — grid, outline name, terminal, timeline, project catalog, print.
5. **Component styles** — scoped Astro styles for component-specific geometry.

No CSS-in-JS. No runtime style injection. No component library.

### 8.2 Design tokens

The canonical values are in `DESIGN_HANDOFF.md`. Highlights:

```css
--canvas: #0c0c0c;
--surface: #151515;
--elevated: #1c1c1c;
--border: #292929;
--border-strong: #3d3d3d;
--grid: #161616;
--text: #f5f5f5;
--text-secondary: #a3a3a3;
--text-muted: #8a8a8a;
--accent: #ff6b35;
--accent-text: #ff936b;
--accent-tint: #2a140b;
--accent-pressed: #e85a28;
```

**Proposed accessibility override:** essential form/input boundaries use `--border-control: #646464` (3.09:1 on `#151515`, 3.31:1 on `#0C0C0C`) instead of `#292929` (1.26–1.34:1). Decorative hairlines remain `#292929`. This is required to meet WCAG 2.2 AA non-text contrast for UI components.

### 8.3 Fonts

Astro 7 Fonts API with the Fontsource provider:

- Space Grotesk — display, 500/600.
- Geist — body/interface, 400/500/600.
- JetBrains Mono — labels/terminal, 400/500/600.

Subsets: `latin`, `latin-ext` (Spanish accents). Formats: `woff2`. Preload only display and body for the first viewport; mono loads with `font-display: swap`. Astro generates optimized fallbacks to reduce CLS.

### 8.4 Grid

- Background blueprint grid: 1px lines at 80px intervals, color `#161616`; a slightly stronger line at the content edge (`#232323`). Desktop only. Implemented with CSS `repeating-linear-gradient`, not images.
- Content grid: 12 columns, 24px gutter, max 1280px.
- Section widths: desktop 1280 content / 80px margins; tablet 738 / 48px; mobile 350 / 20px; 320 280 / 20px.

### 8.5 Outlined surname

Implement with CSS text stroke rather than nine stacked text nodes:

```css
.outlined {
  color: transparent;
  -webkit-text-stroke: 2px var(--text);
}
```

- Use `1px` at 320/390 and `2px` at larger sizes.
- Provide `@supports not (-webkit-text-stroke: 1px black)` fallback: solid text.
- Provide `@media (forced-colors: active)` fallback: solid text.
- The real text remains in the DOM and is selectable/readable by assistive technology.
- Verify against the design at 1440, 834, 390, and 320; the 320 design currently shows a tight overlap that must be corrected in CSS.

---

## 9. Internationalization

### 9.1 Routing

- Default locale: English, no prefix.
- Spanish: `/es/`.
- Identical slugs in both locales (`/projects`, `/es/projects`, `/projects/disags-erp`, `/es/projects/disags-erp`).
- No trailing slash (see `ROUTES.md`).
- Astro config:

```ts
i18n: {
  locales: ['en', 'es'],
  defaultLocale: 'en',
  routing: { prefixDefaultLocale: false },
}
```

### 9.2 Translation sources

- `src/i18n/ui.ts` — typed UI dictionary, both locales required.
- `src/data/*` — localized structured fields.
- `src/content/**/{en,es}` — localized MDX.
- No runtime translation service, no external AI translation, no client-side locale detection that changes content unexpectedly.

### 9.3 Metadata

- `<html lang="en">` / `<html lang="es">`.
- Canonical URL per locale.
- `hreflang="en"`, `hreflang="es"`, `hreflang="x-default"` (English).
- Open Graph locale + alternates.
- Language switch preserves the current route and slug; if a translation is missing, the build fails for published content.

### 9.4 Number/date formatting

Use `Intl.DateTimeFormat` / `Intl.NumberFormat` with the active locale. Dates in data are ISO `YYYY-MM`; rendering is localized. Employment duration, if displayed, is derived from the dates at build time and never hardcoded.

---

## 10. Terminal architecture

### 10.1 Model

```ts
type TerminalResult =
  | { type: 'output'; lines: TerminalLine[] }
  | { type: 'navigate'; href: string }
  | { type: 'clear' }
  | { type: 'restore' };

interface TerminalCommand {
  name: string;
  aliases?: string[];
  description: Localized<string>;
  hidden?: boolean;
  run(ctx: TerminalContext): TerminalResult;
}
```

The registry is a static `Map<string, TerminalCommand>`. The parser:

1. Trims input.
2. Rejects length > 64 chars or > 4 tokens.
3. Splits on whitespace.
4. Resolves the command from the allowlist.
5. Passes only parsed arguments, never raw input, to `run`.
6. Returns a localized error for unknown commands.

No `eval`, `Function`, dynamic `import()`, `fetch`, `localStorage` of commands, or shell execution.

### 10.2 Commands

Public: `fastfetch`, `help`, `whoami`, `ls`, `cd <route>`, `stack`, `projects`, `cat resume.pdf`, `git log`, `history`, `contact`, `clear`, `exit`.

- `ls` lists public routes.
- `cd` only navigates to allowlisted internal routes.
- `cat resume.pdf` navigates to `/resume.pdf` (design currently says contact; correct this).
- `git log` prints that public history is not connected.
- `contact` points to the contact form.
- `history` lists session commands only.
- `clear` clears the viewport, retains history.
- `exit` restores fastfetch.

Hidden/easter-egg commands from the design are **optional** and must not be listed in `help`, change routes, block the terminal, or introduce dynamic behavior. They are deferred until the core terminal is complete.

### 10.3 Presentation

- Server-render the initial fastfetch output.
- Terminal window: `#080808`, border `#292929`, radius 3px, 28px title bar `#0F0F0F`, body padding 14px.
- Fixed output viewport (360px desktop, 340px at ≤639, 320px at ≤359) with internal scroll; the page never grows.
- Eligible desktop homepage visits focus the real input after hydration with `preventScroll`. Neutral printable typing focuses the terminal only while the hero is visible and no interactive control is active. Direct hashes, restored scroll, reloads and history restoration take precedence.
- Escape blurs and dismisses focus; typing does not recapture until deliberate reactivation. Mobile never autofocuses. A persistent toggle disables automatic keyboard activation.
- ASCII L: exact eight lines, left-aligned, no leading whitespace:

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

- Render as `<pre aria-hidden="true">` with an accessible label; use JetBrains Mono 11px, line-height 1.05, accent `#FF6B35`.
- Cursor: 6×11px block, 1.1s hard step; static under reduced motion.
- Output lines appear at once (optional 80ms fade), never typewriter.
- `aria-live="polite"` on the output region; input has a visible label.
- Mobile command chips are 44px touch targets.
- Autocomplete is optional; if implemented, use a listbox with `aria-activedescendant`, Tab to accept, Escape to dismiss, and focus trapped only inside the list.

---

## 11. Contact endpoint architecture

### 11.1 Request flow

```text
ContactForm (React island)
  │ POST /api/contact { name, email, inquiryType, message, budget?, turnstileToken, locale, company }
  ▼
Worker
  ├─ method / content-type / origin checks
  ├─ body size limit (16 KB)
  ├─ JSON parse + Zod validation
  ├─ honeypot check
  ├─ rate limit (Cloudflare binding, keyed by hashed IP + route)
  ├─ Turnstile Siteverify (secret, token, remoteip, idempotency key)
  ├─ email provider abstraction (Resend via fetch)
  └─ JSON response { ok } or { ok:false, error }
  ▼
Fixed owner inbox
```

### 11.2 Validation

- `name`: 2–100 chars, trimmed.
- `email`: valid address, max 254.
- `inquiryType`: `employment | freelance | collaboration | general`.
- `message`: 10–5000 chars.
- `budget`: optional, max 100 chars.
- `locale`: `en | es`.
- `turnstileToken`: required, max 2048.
- `company` (honeypot): must be empty.
- Unknown fields: stripped.
- Body > 16 KB: `413`.
- Invalid: `400` with stable field error codes.

### 11.3 Security controls

- Same-origin `Origin`/`Sec-Fetch-Site` check.
- Server-side Turnstile verification; check `success`, `action`, and expected hostname in production.
- Cloudflare rate limiting binding: approximate, per-location, 5 requests/60s per hashed IP key (proposed). Document that this is not a strict global limit; Turnstile and honeypot remain primary.
- Honeypot field `company`.
- Fixed recipient from `CONTACT_RECIPIENT`; never accept a recipient from the client.
- Visitor email only in `Reply-To`, never in `From`.
- Escape all user input in HTML email; plain-text alternative included.
- No message persistence, no attachments, no auto-reply.
- No PII in logs.

### 11.4 Delivery abstraction

Phase 03.1 amends the contact architecture so submission handling is independent of delivery:

```ts
interface ContactInquiry {
  id: string; // server-generated UUID
  name: string;
  email: string;
  inquiryType: 'employment' | 'freelance' | 'collaboration' | 'general';
  message: string;
  locale: 'en' | 'es';
  source: 'portfolio';
  receivedAt: string; // server-generated ISO timestamp
}

interface ContactDestination {
  deliver(inquiry: ContactInquiry): Promise<{ delivered: boolean; reference?: string }>;
}
```

- Initial implementation: `EmailDestination`, optionally backed by a `ResendProvider` adapter using `POST https://api.resend.com/emails`.
- Provider credentials and destination addresses stay server-side.
- Resend remains proposed, not confirmed.
- No CRM/queue/database/webhook/MCP integration is built now. Future CRM/AI/MCP integration is an extension point; multi-destination delivery will require explicit retry, idempotency, and failure-handling policies.
- No SDK dependency; the adapter uses `fetch`.
- The production Worker is Phase 03.4, not 03.1.

### 11.5 Localized responses

Server returns codes, not prose:

- `{ ok: true }`
- `{ ok: false, error: 'invalid_request', fields: { email: 'invalid' } }`
- `{ ok: false, error: 'verification_failed' }`
- `{ ok: false, error: 'rate_limited' }`
- `{ ok: false, error: 'delivery_failed' }`

The client maps codes to English/Spanish messages from `src/i18n/ui.ts`.

---

## 12. Résumé architecture

### 12.1 Source

`src/data/resume.ts` selects from canonical data:

- Profile identity and summary.
- Experience (reverse chronological).
- Education.
- Technologies grouped by category (optional).
- Selected projects (optional).
- Contact links approved for publication.

Configuration:

```ts
interface ResumeConfig {
  locale: Locale;
  includeProjects: boolean;
  includeTechnologies: boolean;
  maxProjects: number;
  includeEmail: boolean; // default false until approved
  includePhone: boolean; // default false
}
```

### 12.2 Print layout

- Dedicated Astro print pages: `/resume/print` and `/es/resume/print`, `noindex`, not in navigation.
- A4, single column, 14mm margins, black on white, no grid/terminal/colors.
- Standard headings: Experience, Education, Skills, Projects, Languages (only if confirmed).
- Real text, real links, no images, no tables for layout, no multi-column.
- `@page` CSS; print media query.
- Fonts: Geist or a system serif/sans fallback; ensure selectable text and ATS parsing.

### 12.3 Generation

1. `astro build`.
2. `astro preview --background --port 4321`.
3. Playwright Chromium visits both print pages, waits for `document.fonts.ready`, emulates print media.
4. `page.pdf({ path, format: 'A4', printBackground: true, preferCSSPageSize: true })`.
5. Output: `dist/resume.pdf`, `dist/es/resume.pdf`.
6. Verify with `pdftotext`/`pdfinfo`: file exists, page count ≥1, name/role/education present, no empty text.
7. Stop preview.

No screenshot-based PDFs. PDFs are not committed; they are build artifacts with stable public URLs.

---

## 13. README generation

- `scripts/generate-readme.ts` imports canonical profile/technology/experience/social data.
- Only content between explicit markers is replaced:

```md
<!-- BEGIN GENERATED: profile -->

...
<!-- END GENERATED: profile -->
```

- `--check` reports drift without writing; `--write` updates marked sections atomically.
- Missing/malformed markers are a hard error for `--write`; `--check` warns and passes during initial adoption.
- Preserve all content outside markers, including existing GitHub stats, personal notes, and links.
- Deterministic ordering; no timestamps, no GitHub API, no contribution graphs.
- No secrets, no private contact details.
- CI commit loop prevention: `GITHUB_TOKEN` pushes do not trigger new workflow runs; additionally use `[skip ci]`, `paths-ignore: README.md`, and `if: github.actor != 'github-actions[bot]'`.
- Generate a static terminal image from the same canonical profile data:
  - `assets/generated/fastfetch.svg` (primary, self-contained).
  - `assets/generated/fastfetch.png` (optional compatibility fallback).
  - No JavaScript/external resources; escaped text; approved public data only.
  - Preserve the terminal window, orange accent, and exact L artwork.
  - Meaningful alt text in `README.md`.
  - Regenerated when canonical profile data changes.
- The README generator and image generator are Phase 03.5, not Phase 03.1.

The existing `README.md` is **not modified in Phase 03.1**. Adding markers is a separate owner-approved change.

---

## 14. Build and CI pipeline

```text
bun install --frozen-lockfile
  ▼
bun run check               # astro check + tsc --noEmit
  ▼
bun run validate:content    # IDs, references, locale parity, placeholders
  ▼
bun run test                # Vitest
  ▼
bun run build               # astro build → dist/
  ▼
bun run resume:pdf          # Playwright → dist/resume.pdf, dist/es/resume.pdf
  ▼
bun run resume:verify       # pdftotext checks
  ▼
bun run test:e2e            # Playwright against preview
  ▼
bun run test:a11y           # axe
  ▼
upload artifact (dist + reports)
  ▼
deploy (main only, owner-approved)
```

CI uses the public Turnstile test keys and mock email provider for tests. Production secrets live in Cloudflare, not in GitHub Actions.

See `DEPLOYMENT.md` for workflow YAML, Wrangler configuration, headers, and secrets.

---

## 15. Performance architecture

### 15.1 Budgets

| Metric                             | Target                                                    |
| ---------------------------------- | --------------------------------------------------------- |
| Lighthouse Performance             | ≥ 95                                                      |
| Lighthouse Accessibility           | ≥ 95                                                      |
| LCP                                | ≤ 2.5 s                                                   |
| CLS                                | ≤ 0.1                                                     |
| INP                                | ≤ 200 ms                                                  |
| Initial JS (pages without islands) | < 10 KB gzipped                                           |
| Terminal island JS                 | < 70 KB gzipped (React + terminal)                        |
| CSS                                | < 25 KB gzipped                                           |
| Fonts                              | 3 families, WOFF2, latin/latin-ext, preload only critical |

### 15.2 Techniques

- Static HTML; no client-side router.
- React islands only where needed; server-render terminal output.
- Self-hosted fonts via Astro Fonts API; optimized fallbacks; preload sparingly.
- SVG logos with explicit dimensions; lazy-load below-fold images.
- No hero image; LCP is text.
- CSS background grid, not images.
- Fixed terminal viewport to prevent layout shift.
- Reserve space for form validation messages.
- No third-party analytics or embeds.
- Optional Astro prefetch on hover, not all links.
- CSS-only cross-document view transitions where supported, disabled under reduced motion.
- `content-visibility: auto` only where it does not break accessibility/find-in-page.

### 15.3 Measurement

- Lighthouse CI against `astro preview` on a production build.
- Playwright Web Vitals where feasible.
- No fabricated results; record environment, date, and URL.

---

## 16. Accessibility architecture

- WCAG 2.2 AA target.
- Semantic landmarks: header, nav, main, footer; one `h1` per page.
- Section comments (`// projects`) are labels, not headings.
- Skip link to `#main`.
- Visible 2px accent focus ring at 2px offset; never removed.
- 44px minimum touch targets.
- Keyboard-operable header dropdown and mobile drawer (`<dialog>` for focus trap/Escape).
- Terminal: keyboard-complete, `aria-live`, optional, no focus trap; Tab leaves the input and preserves logical page order.
- Forms: visible labels, `aria-describedby` errors, `aria-invalid`, live status region, no color-only errors.
- Reduced motion: full alternative; content first.
- Forced colors: solid text fallback for outlined surname; borders remain visible.
- 320px support; no horizontal scroll.
- Contrast: use near-black text on orange (6.90:1), never white on orange (2.84:1). Control borders use `#646464` (proposed) for 3:1.
- Micro-type below 10px must be reviewed for readability; functional text should be at least 10px on mobile.

---

## 17. Security architecture summary

See `SECURITY.md` for the full model.

- Public repository; no secrets, no confidential employer data.
- Static assets served by Cloudflare; only `/api/*` invokes the Worker.
- Contact endpoint: same-origin, JSON, 16 KB limit, Zod, Turnstile, honeypot, rate limit, fixed recipient, escaped email.
- CSP and security headers via `_headers` and Worker responses.
- No database, no auth, no cookies, no analytics.
- Least-privilege GitHub Actions; pinned actions; frozen lockfile.
- MIT code license with separate content/trademark notice (proposed).

---

## 18. Deployment architecture summary

See `DEPLOYMENT.md`.

- Cloudflare Worker `lobilux-portfolio` (proposed name).
- `assets.directory: ./dist`, `assets.binding: ASSETS`, `not_found_handling: "404-page"`, `html_handling: "auto-trailing-slash"`, `run_worker_first: ["/api/*"]`.
- `dist/404.html` and `dist/es/404.html` provide localized nearest-404 pages.
- `public/_headers` sets security/cache headers for static assets; Worker sets its own.
- Custom domain: `lobilux.dev` (apex canonical). `www` redirects to the apex; HTTPS is mandatory.
- Preview deployments optional; production requires owner approval.

---

## 19. Risks and open questions

See `IMPLEMENTATION_PLAN.md` for the full list. Highest-impact items:

1. Production canonical URL is confirmed as `https://lobilux.dev`. `SITE_URL` must be set to that value for production builds; canonical/hreflang/PDF metadata depend on it.
2. Contact recipient, sender domain, Resend confirmation, and public email/LinkedIn are unknown.
3. DISAGS case study is employer-authorized at a high level. Its authorization model is hybrid RBAC + grouped PBAC policies + employee-level overrides, implemented as a backend responsibility. Screenshots still require explicit approval and sanitization.
4. Design inconsistencies resolved in 03.2.2: case-study numbering removed, Interfaces section present, SAP node present in all responsive diagrams, services numbering removed, scrollspy navigation added. Terminal `cat resume.pdf` remains deferred.
5. Control-border contrast (`#292929`) fails 3:1; proposed `#646464` override needs design approval.
6. Micro-type (6–8.5px) readability at 320 needs design approval for a minimum size.
7. Astro 7/TypeScript 6/`@astrojs/check` ecosystem is new; scaffold and verify early.
8. Cloudflare rate limiting is approximate/per-location; Turnstile remains primary.
9. PDF/ATS output varies by Chromium version; pin Playwright and verify in CI.
10. Third-party logo provenance/licensing must be confirmed before publication.

---

## 20. Verified sources

Accessed 2026-12-05:

- Astro 7 upgrade guide — https://docs.astro.build/en/guides/upgrade-to/v7/
- Astro TypeScript — https://docs.astro.build/en/guides/typescript/
- Astro content collections — https://docs.astro.build/en/guides/content-collections/
- Astro i18n routing — https://docs.astro.build/en/guides/internationalization/
- Astro fonts — https://docs.astro.build/en/guides/fonts/
- Astro CLI — https://docs.astro.build/en/reference/cli-reference/
- Tailwind CSS v4 Astro guide — https://tailwindcss.com/docs/installation/framework-guides/astro
- Cloudflare Workers Static Assets — https://developers.cloudflare.com/workers/static-assets/
- Cloudflare SSG/404 routing — https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- Cloudflare `_headers` — https://developers.cloudflare.com/workers/static-assets/headers/
- Cloudflare Rate Limiting — https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- Turnstile server-side validation — https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- Turnstile client rendering — https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/
- Resend Send Email API — https://resend.com/docs/api-reference/emails/send-email
- Playwright `page.pdf()` — https://playwright.dev/docs/api/class-page#page-pdf
- npm registry metadata for all versions in §5.1 — https://registry.npmjs.org/
