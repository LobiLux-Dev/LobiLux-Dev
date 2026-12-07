# AGENTS.md — LobiLux Portfolio

Persistent instructions for every agent and contributor working in this repository.

## Phase status

**Phase 03.0 — Repository Audit & Technical Architecture is approved.**

**Phase 03.1, 03.1.1, 03.2 and 03.2.1 are implemented. Phase 03.2.2 functional outcomes are accepted.**

**Phase 03.2.3 — Identity, Interaction & Visual Refinement is implemented and awaiting owner visual approval.**

Phase 03.2.3 adds CETIS No. 80 technical education, removes About Location metadata, adds desktop terminal initial focus with scoped type-to-focus, replaces the Services collaboration composition with a horizontal/vertical Experience-style timeline, prepares an optional approved image-backed project cover while preserving the typographic fallback, and corrects stale Pencil specifications. It did not start Phase 03.3, the production contact Worker, résumé PDFs, the README generator, or deployment.

Do not push to the remote repository, deploy, begin Phase 03.3, generate résumé PDFs, implement the contact Worker, or overwrite `README.md` without owner approval.

## Bidirectional Pencil workflow

Pencil and the implementation evolve together. `DESIGN.pen` is a living design source, not a frozen artifact.

- Inspect approved page instances and component references through Pencil MCP before implementing.
- Implement the approved design.
- Compare browser screenshots with the corresponding Pencil frames at 1920/1440/1366/1280/834/390/320.
- Correct implementation discrepancies.
- When a legitimate visual/interaction correction is required, update the corresponding Pencil frames/components, responsive variants, and design documentation, then save `DESIGN.pen`.
- Keep the existing location and relative `assets/tech/` references.
- Do not modify unrelated approved designs or silently redesign the portfolio.
- If Pencil MCP is unavailable, report the blocker. Nonvisual foundation work may continue, but do not claim visual synchronization or complete visual acceptance.

Visual/interaction changes that require Pencil synchronization include new visible components, interaction states, accessibility corrections, responsive corrections, the language selector, résumé actions, contact states, navigation changes, and design tokens. Internal refactoring and nonvisual implementation details do not.

## What this repository is

This repository is both:

1. The public GitHub profile repository (`LobiLux-Dev/LobiLux-Dev`), rendered from the root `README.md`.
2. The source repository for the LobiLux personal portfolio.

The portfolio is a static-first Astro site with React islands, written in strict TypeScript, deployed to Cloudflare Workers with Static Assets. English is the default locale; Spanish is served under `/es/`.

The owner is **José Luis Sánchez Vázquez** (LobiLux). The visual identity is **Industrial Editorial**: exclusively dark, orange accent `#FF6B35`, editorial typography, solid first name plus outlined surname, background grid, interactive terminal, custom left-aligned uppercase L ASCII mark.

## Source of truth

| Concern                  | Source                              | Rule                                                                                                                                                                          |
| ------------------------ | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visual design            | `DESIGN.pen`                        | Living visual source of truth. Inspect and synchronize through Pencil MCP. Legitimate visual/interaction changes must be represented in Pencil before claiming design parity. |
| Public profile README    | `README.md`                         | Owner-maintained. Preserve outside generated markers. Do not overwrite in Phase 03.0/03.1.                                                                                    |
| Architecture             | `docs/architecture/ARCHITECTURE.md` | Technical source of truth.                                                                                                                                                    |
| Decisions                | `docs/architecture/adr/`            | One decision per ADR. Update status when the owner decides.                                                                                                                   |
| Structured personal data | `src/data/` (after scaffold)        | Single source of truth for profile, technologies, experience, education, services, links, résumé configuration.                                                               |
| Long-form content        | `src/content/` (after scaffold)     | Projects, writing, experiments as MDX with build-time Zod validation.                                                                                                         |
| UI copy                  | `src/i18n/` (after scaffold)        | Typed English/Spanish dictionaries. No hard-coded UI strings in components.                                                                                                   |
| Technology icons         | `assets/tech/`                      | Preserve. Third-party trademarks; do not relicense as MIT.                                                                                                                    |

## Non-negotiable constraints

- Static-first. No server rendering, database, authentication, CMS, monorepo, or traditional backend framework.
- Astro static output. React only for interactive islands (terminal, contact form). No full-page React hydration.
- TypeScript strict mode. No `any`, no unchecked casts, no `eval`, no `Function` constructor, no arbitrary shell execution.
- Tailwind CSS v4 plus native CSS. No component-library aesthetic. No gradients, light theme, mascot, or unrelated decoration.
- English default at `/`; Spanish at `/es/` with identical route slugs.
- All human-readable structured content localized. No machine translation.
- No invented jobs, dates, metrics, clients, repositories, testimonials, results, or contact details.
- DISAGS work is confidential. The owner has employer authorization to publish a high-level case study and sanitized screenshots of the internal ERP. Never expose credentials, customer data, pricing logic, proprietary source, internal endpoints, infrastructure details, or unsanitized screenshots.
- Education includes Universidad Politécnica de Aguascalientes (2023–2027 expected, in progress) followed by CETIS No. 80 technical high school programming (2020–2023, completed). Do not invent certifications, coursework, grades or languages studied.
- The About metadata panel does not show Location. Keep institution names and legitimate professional experience locations.
- No secrets in the repository. No production secrets in GitHub Actions logs. Use placeholders in examples.
- The contact endpoint never persists messages. No message bodies or email addresses in production logs.
- The terminal is an allowlisted front-end interpreter. It is never required to access essential information.
- The résumé PDFs are generated at build time from the same canonical data as the site. No screenshot-based PDFs.
- The root README remains the GitHub profile. Generated sections are explicitly marked and deterministic.
- Preserve `DESIGN.pen`, `assets/tech/`, `README.md`, and Git history unless the owner explicitly asks to change them.

## Repository map (target)

```text
/
├── AGENTS.md
├── DESIGN.pen                  # preserved visual source
├── README.md                   # public GitHub profile, preserved
├── assets/tech/                # preserved technology marks
├── assets/generated/           # README terminal image (Phase 03.5)
├── astro.config.ts
├── tsconfig.json
├── package.json
├── bun.lock
├── wrangler.jsonc
├── playwright.config.ts
├── vitest.config.ts
├── public/                     # favicon, _headers, robots, generated PDFs (dist only)
├── src/
│   ├── components/             # Astro UI + React islands
│   ├── content/                # MDX: projects, writing, lab
│   ├── data/                   # canonical TypeScript data modules
│   ├── i18n/                   # locale config, dictionaries, route helpers
│   ├── layouts/                # base, page, article, print
│   ├── lib/                    # terminal, SEO, validation, dates, README helpers
│   ├── pages/                  # English routes at root, Spanish under es/
│   ├── styles/                 # tokens, global, grid, terminal, print
│   └── assets/                 # site-owned imagery/fonts (if used)
├── worker/                     # Cloudflare contact endpoint + email abstraction
├── scripts/                    # resume, README, content validation
├── tests/                      # unit + E2E
├── docs/architecture/          # architecture + ADRs
└── .github/workflows/          # CI, deploy, README sync
```

## Commands (available after Phase 03.1 scaffold)

```bash
bun install
bun run dev                 # Astro dev server
bun run build               # astro build (run check separately)
bun run check               # astro check + tsc --noEmit
bun run lint                # ESLint (Astro/TS/TSX)
bun run format:check        # Prettier check
bun run validate:content    # referential integrity, locale parity, placeholders
bun run test                # Vitest unit tests
bun run test:e2e            # Playwright E2E
bun run test:a11y           # axe + keyboard checks
bun run resume:pdf          # generate dist/resume.pdf and dist/es/resume.pdf
bun run resume:verify       # text/link/page checks on generated PDFs
bun run readme:check        # deterministic README drift check
bun run readme:write        # update only marked generated sections
bun run preview             # astro preview
bun run deploy              # owner-only; never run without approval
```

Pin versions exactly in `package.json`. Use `bun install --frozen-lockfile` in CI.

## Architecture rules

1. **Static-first.** Pages are prerendered at build time. The only runtime compute is `POST /api/contact`.
2. **Minimal JavaScript.** React islands: terminal, contact form. Header/dropdown/drawer and simple filters use native HTML + small vanilla TypeScript. No global state library.
3. **Content-driven.** Pages read from `src/data/` and `src/content/`. No copy duplicated in page templates.
4. **Single source of truth.** Terminal, résumé, README, metadata, and pages derive from the same records.
5. **Stable identifiers.** Kebab-case IDs. Never use display names as keys.
6. **Accessible by default.** Semantic HTML, one `h1`, visible focus, 44px touch targets, reduced-motion alternative, labels and live regions.
7. **Progressive enhancement.** Essential information is present in HTML. The terminal is an enhancement, never a gate.
8. **Maintainability over abstraction.** Prefer small data modules and explicit components over generic frameworks.

## Content rules

- Every published record must be traceable to owner-confirmed information or an approved design page.
- If a fact is unknown, omit it. Do not use `Lorem ipsum`, fake metrics, fake repository links, or fake testimonials.
- Draft writing is not published. `draft: true` content is excluded from production builds.
- The Lab may contain `idea` and `exploring` states, but no results or performance claims until measured.
- The DISAGS case study is high-level and employer-authorized. Screenshots require explicit approval, sanitization and a final confidentiality review.
- Public contact details are limited to what the owner explicitly approves. The contact form is the default channel.
- Spanish copy is written and reviewed, never auto-translated at runtime.

## Design rules

- Use the approved Pencil page instances, not the component demonstrations.
- Do not implement every experimental frame, stress test, or alternate hero as a route.
- Preserve the grid, outlined surname, terminal, L ASCII mark, editorial hierarchy, and section comments.
- Use tokens from `src/styles/tokens.css`; do not scatter hex values.
- No gradients, no light theme, no mascot, no generic SaaS/card-kit styling.
- Do not move or delete `DESIGN.pen`. It references `assets/tech/` by relative path.
- Apply approved corrections through Pencil before claiming visual parity: 320 surname legibility, 1366 hero/nav margins, interactive control contrast, functional micro-typography, footer link corrections, language selector, and résumé actions.
- Typography guidelines: decorative metadata 10–11px, terminal labels 12px, navigation 14px, form labels 14px, main body 16px. These are project guidelines, not WCAG minimums; justify responsive exceptions.
- Preserve subtle decorative borders; do not brighten every hairline. Essential control boundaries, focus indicators, and state indicators must meet WCAG 2.2 AA contrast.
- Keep `More` as a disclosure. Never create `/more`.
- Writing and Lab stay out of public navigation until approved publishable content exists.
- Do not publish draft templates, invented projects, articles, or experiments.
- Decorative numbering is not part of the public-facing LobiLux visual language. Do not add arbitrary numeric prefixes to projects, service rows, navigation items, interest categories or editorial article headings. Numbers are acceptable only when they communicate meaningful information such as dates, actual quantities, code line numbers or functional sequential instructions. Preserve meaningful technical metadata and internal design/engineering identifiers.
- The Services collaboration process reuses the Experience timeline language: 14px circular markers, 2px rail, orange accent, no cards, arrows, badges or active stage. Use one horizontal rail on desktop and a vertical rail on tablet/mobile; end the rail at the final stage.
- Project covers are typographic by default. An image-backed cover is allowed only through an approved `ProjectMedia` entry referenced by `cover.mediaId`; an unapproved or missing asset must fall back to the typographic cover. Keep the dark directional scrim, stable dimensions, no CLS, and no fabricated ERP screenshot, stock image, device frame, neon effect or heavy blur.
- `assets/design-only/` contains specimens only. Never reference it from canonical project data or the production build.

## Terminal rules

- Allowlisted command registry only. No shell, no network, no filesystem, no `eval`.
- Commands read canonical data and return localized, bounded output.
- Initial fastfetch content is server-rendered. No typing animation gate.
- Keyboard: Enter, ↑/↓ history, Ctrl+L clear, Escape dismiss. Tab is not intercepted and must leave the terminal.
- Eligible desktop homepage visits focus the real input after hydration with `preventScroll`. Neutral printable typing may focus the terminal only while the hero is visible and no interactive control is active. Do not override direct hashes, restored scroll, reloads or history restoration.
- Never intercept typing in inputs, textareas, selects, contenteditable elements, buttons or links; never intercept browser/OS shortcuts, Space, Tab or navigation keys; respect IME composition. Escape blurs and dismissed focus is not recaptured until deliberate reactivation.
- Mobile never autofocuses or opens the virtual keyboard. Preserve explicit tap-to-focus and command shortcuts. Provide a persistent, discoverable auto-focus toggle.
- `aria-live="polite"` for results; focus is never trapped. Preserve the skip link, logical Tab order and visible focus ring.
- Implement only commands justified by the approved final design and current scope. No autocomplete list is implemented in Phase 03.2.3.
- A résumé-related command must never point to a nonexistent file or redirect misleadingly to Contact. Defer it until the PDF exists, or return an honest unavailable message.
- Easter eggs remain optional and must stay safe and localized.

## Contact and security rules

- `POST /api/contact` accepts JSON only, same-origin, max 16 KB.
- Normalize submissions to a `ContactInquiry`: unique ID, name, email, inquiry type, message, locale, source `portfolio`, server-generated received timestamp.
- Keep submission handling independent of delivery. Use a small `ContactDestination` interface; the initial implementation is `EmailDestination`, optionally backed by a provider adapter.
- Keep provider credentials and destination addresses server-side. Resend remains proposed, not confirmed.
- Server-side Zod validation, Turnstile verification, honeypot, rate limit, fixed recipient, visitor Reply-To.
- Escape all user input in email HTML. Never interpolate user input into headers.
- Return stable error codes; the client owns localized messages.
- Log only request ID, status, latency, and error code. Never log name, email, body, or IP.
- No message persistence. No attachments.
- Do not add queues, event buses, CRM adapters, databases, webhooks, or MCP servers for hypothetical future requirements. Document future CRM/multi-destination delivery as an extension point with explicit retry/idempotency/failure policies.
- Apply security headers to both static assets (`public/_headers`) and Worker responses.
- LinkedIn is confirmed at `https://www.linkedin.com/in/luis-sanchez-vazquez/`. Do not add other social profiles without approval.
- Do not commit `.env`, `.dev.vars`, keys, tokens, internal URLs, or employer data.
- Do not implement the production contact Worker in Phase 03.1 unless the approved foundation scope strictly requires it.

## Résumé and README rules

- Résumé layout is a dedicated print-friendly Astro page; PDFs are generated with Playwright Chromium in CI.
- Single column, selectable text, real links, ATS-friendly headings, no screenshots.
- Generate `/resume.pdf` and `/es/resume.pdf` from `src/data/resume.ts`.
- No private information by default. Email/phone only with explicit approval.
- Phase 03.1 must not link to a nonexistent PDF. Use an honest unavailable state or defer the action.
- README generator preserves manual content outside `<!-- BEGIN GENERATED: ... -->` markers.
- README generation is deterministic, uses no GitHub API, and must not create CI loops.
- The profile README includes a generated terminal image derived from the same canonical profile data:
  - Primary output: `assets/generated/fastfetch.svg`.
  - Optional compatibility fallback: `assets/generated/fastfetch.png`.
  - Self-contained, no JavaScript/external resources, escaped text, approved public data only.
  - Preserve the Industrial Editorial identity, orange accent, exact L artwork, and terminal window design.
  - Provide meaningful alt text in `README.md`.
  - Update when canonical profile data changes.
  - Implement in the professional-tools phase (03.5), not Phase 03.1. Do not modify `README.md` in 03.1.

## Testing and quality gates

- Unit: data integrity, references, locale parity, education ordering, approved cover media, terminal registry, contact validation, README generator.
- E2E: navigation, language switch, terminal keyboard, terminal initial focus/type-to-focus/dismissal/no-JS/mobile behavior, 320px overflow, reduced motion, Escape/focus restoration, About metadata, collaboration timeline, project-cover fallback, both locales.
- Visual: Playwright at 1920/1440/1366/1280/834/390/320 in English and Spanish; compare with Pencil.
- Accessibility: axe scans on all implemented routes at 320/390/834/1440; manual keyboard walkthrough.
- Lighthouse targets: Performance 95+, Accessibility 95+, LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms.
- No fabricated test results. Record actual measurements with environment and date.

## Never do

- Never overwrite the owner's profile README without approval.
- Never commit secrets or personal contact details not approved for publication.
- Never expose DISAGS confidential information or unsanitized screenshots.
- Never add a database, auth, CMS, monorepo, or backend framework.
- Never use `eval`, `Function`, arbitrary shell, or user-controlled dynamic imports.
- Never publish draft content as if it were finished.
- Never add a light theme, gradients, mascot, or generic component-library styling.
- Never silently redesign the portfolio or modify unrelated approved Pencil frames.
- Never create a `/more` route.
- Never claim design synchronization if Pencil MCP is unavailable.
- Never claim performance, accessibility, test, or visual-parity results that were not measured.

## Where to look

- `docs/architecture/ARCHITECTURE.md` — system design.
- `docs/architecture/CONTENT_MODEL.md` — data types and content schemas.
- `docs/architecture/ROUTES.md` — URL and locale matrix.
- `docs/architecture/DESIGN_HANDOFF.md` — Pencil → implementation specification.
- `docs/architecture/IMPLEMENTATION_PLAN.md` — phased delivery and acceptance criteria.
- `docs/architecture/DEPLOYMENT.md` — Cloudflare, CI/CD, PDFs, secrets.
- `docs/architecture/SECURITY.md` — threat model and controls.
- `docs/architecture/adr/` — decisions and their status.
- `docs/architecture/PHASE_03.1_REPORT.md` — Phase 03.1 delivery evidence.
- `docs/architecture/PHASE_03.1.1_REPORT.md` — visual refinement evidence and acceptance audit.
