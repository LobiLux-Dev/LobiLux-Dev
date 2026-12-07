# Routes and Localization — LobiLux Portfolio

**Status:** Phase 03.2 core content routes implemented. Writing, Uses, Lab and 404 remain Phase 03.3.
**Date:** 2026-12-06

## Phase 03.2 amendments

- Implemented `/about`, `/projects`, `/projects/[slug]`, `/experience`, `/services` and `/es/...` equivalents.
- Project detail routes are generated only from published MDX entries. No case study is currently published; DISAGS remains draft.
- Primary navigation uses real routes. Contact remains a localized homepage anchor.
- Project catalog filtering uses a validated `category` query parameter and works without JavaScript.
- Language switching preserves the current route, project slug, query and hash.
- Writing, Uses and Lab remain unlinked and unimplemented.
- The sitemap includes only generated routes; unpublished case studies are excluded.
- Production canonical host confirmed: `https://lobilux.dev`. `www.lobilux.dev` redirects to the apex; HTTPS is mandatory.

## Phase 03.1 amendments

- Keep `More` as a disclosure; **no `/more` route**.
- Add a compact EN/ES language selector to desktop and mobile navigation; it uses real links and preserves the current route.
- Writing and Lab remain **hidden from public navigation** until approved publishable content exists. Their route definitions remain planned for 03.3, but they are not linked in Phase 03.1.
- Hero primary action: `Explore my work`. Secondary `Download résumé` is **deferred** until real PDFs exist; do not link to `/resume.pdf` in 03.1.
- Footer corrections apply to the homepage now; secondary-page footers follow when those pages are implemented.
- Phase 03.1 implements only `/` and `/es` as full pages. Primary nav uses in-page anchors for the homepage sections until 03.2 routes exist; no dead links.
- No `/about`, `/projects`, `/experience`, `/services`, `/contact`, `/uses`, `/writing`, or `/lab` routes are required in 03.1.

---

## 1. URL policy

- English is the default locale and has **no prefix**.
- Spanish uses the **`/es/`** prefix.
- Route slugs are identical in both languages.
- Slugs are lowercase kebab-case, ASCII, and stable.
- **No trailing slash** on canonical URLs.
- `https://` only. The production canonical host is **`lobilux.dev`** (`SITE_URL=https://lobilux.dev`).
- `www.lobilux.dev` redirects permanently to `lobilux.dev`.
- HTTPS is mandatory.
- The language switch preserves the current route and slug whenever an equivalent translation exists.

Examples:

| English                | Spanish                   |
| ---------------------- | ------------------------- |
| `/about`               | `/es/about`               |
| `/projects`            | `/es/projects`            |
| `/projects/disags-erp` | `/es/projects/disags-erp` |
| `/experience`          | `/es/experience`          |
| `/resume.pdf`          | `/es/resume.pdf`          |

Astro configuration:

```ts
{
  site: process.env.SITE_URL,
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false }
  }
}
```

`build.format: 'file'` produces `dist/about.html`, `dist/es/about.html`, etc., matching extensionless URLs. Cloudflare uses `html_handling: "auto-trailing-slash"` to serve them.

---

## 2. Route matrix

### 2.1 Public HTML routes

| #   | English            | Spanish               | Source file (EN / ES)                                | Layout  | Indexable            | Primary nav |
| --- | ------------------ | --------------------- | ---------------------------------------------------- | ------- | -------------------- | ----------- |
| 1   | `/`                | `/es`                 | `src/pages/index.astro` / `src/pages/es/index.astro` | Page    | Yes                  | Wordmark    |
| 2   | `/about`           | `/es/about`           | `about.astro`                                        | Page    | Yes                  | Yes         |
| 3   | `/projects`        | `/es/projects`        | `projects/index.astro`                               | Page    | Yes                  | Yes         |
| 4   | `/projects/[slug]` | `/es/projects/[slug]` | `projects/[slug].astro`                              | Article | Yes (published only) | Via card    |
| 5   | `/experience`      | `/es/experience`      | `experience.astro`                                   | Page    | Yes                  | Yes         |
| 6   | `/services`        | `/es/services`        | `services.astro`                                     | Page    | Yes                  | Yes         |
| 7   | `/writing`         | `/es/writing`         | `writing/index.astro`                                | Page    | Yes                  | More        |
| 8   | `/writing/[slug]`  | `/es/writing/[slug]`  | `writing/[slug].astro`                               | Article | Yes (published only) | Via index   |
| 9   | `/uses`            | `/es/uses`            | `uses.astro`                                         | Page    | Yes                  | More/footer |
| 10  | `/lab`             | `/es/lab`             | `lab/index.astro`                                    | Page    | Yes                  | More/footer |
| 11  | `/lab/[slug]`      | `/es/lab/[slug]`      | `lab/[slug].astro`                                   | Article | Yes (published only) | Via card    |
| 12  | `/contact`         | `/es/contact`         | `contact.astro`                                      | Page    | Yes                  | CTA/footer  |
| 13  | `/404`             | `/es/404`             | `404.astro` / `es/404.astro`                         | System  | No                   | —           |

### 2.2 Public files

| URL                  | Source             | Notes                                         |
| -------------------- | ------------------ | --------------------------------------------- |
| `/resume.pdf`        | generated at build | English résumé, `Content-Disposition: inline` |
| `/es/resume.pdf`     | generated at build | Spanish résumé                                |
| `/sitemap-index.xml` | `@astrojs/sitemap` | Excludes print/resume-only pages              |
| `/robots.txt`        | Astro endpoint     | References sitemap; disallows `/resume/print` |
| `/favicon.svg`       | `public/`          | Final mark pending design                     |
| `/og/...`            | pending            | Open Graph image not designed yet             |

### 2.3 Non-public build routes

| URL                | Purpose                             | Indexable      |
| ------------------ | ----------------------------------- | -------------- |
| `/resume/print`    | English print layout for Playwright | No (`noindex`) |
| `/es/resume/print` | Spanish print layout for Playwright | No (`noindex`) |

These are static pages, not linked in navigation, not in the sitemap, and disallowed in `robots.txt`.

### 2.4 Not routes

The following are **not** implemented as routes:

- `/more` — "More" is a disclosure menu, not a page.
- `/terminal` — the terminal is a homepage/hero component and a design specimen, not a public route.
- `/design-system`, `/components`, `/styleguide` — design documentation only.
- `/500`, `/loading`, `/offline`, `/empty` — design state specimens; only 404 is a real route.
- `/en/...` — English has no prefix.
- Alternate hero stress frames (1920/1366/1280) — responsive tests, not pages.

The design QA counts "14 routes." The authoritative public set above is 13 HTML routes plus two PDFs. The discrepancy is documented in `DESIGN_HANDOFF.md` §12. If the owner wants a 14th page (for example `/more` or `/resume`), it requires a design decision.

---

## 3. Dynamic routes and slugs

### 3.1 Projects

| Slug                    | English title         | Spanish title            | Published                                |
| ----------------------- | --------------------- | ------------------------ | ---------------------------------------- |
| `disags-erp`            | DISAGS ERP            | DISAGS ERP               | Yes, subject to confidentiality approval |
| `esp32-sensor-node`     | ESP32 sensor node     | Nodo sensor ESP32        | Yes, status exploring                    |
| `interface-experiments` | Interface experiments | Experimentos de interfaz | Yes, status exploring                    |
| `lobilux-portfolio`     | LobiLux Portfolio     | Portafolio LobiLux       | Yes, status in progress                  |

### 3.2 Writing

No article is published at launch. The design's example slug `designing-type-safe-graphql-boundaries` is a **draft template**, not a route.

When published:

| Slug                                     | Locale | Source                          |
| ---------------------------------------- | ------ | ------------------------------- |
| `designing-type-safe-graphql-boundaries` | en     | `src/content/writing/en/...mdx` |
| same                                     | es     | `src/content/writing/es/...mdx` |

### 3.3 Lab

| Slug                 | Status    | Detail page           |
| -------------------- | --------- | --------------------- |
| `esp32-sensor-node`  | exploring | Yes                   |
| `interface-lab`      | exploring | Only when body exists |
| `game-experiments`   | idea      | Only when body exists |
| `architecture-notes` | idea      | Only when body exists |

If a lab entry has no body, it appears as a card without a detail link. Do not publish empty detail pages.

---

## 4. Navigation

### 4.1 Desktop primary navigation

`About · Projects · Experience · Services · More · EN/ES · Let's talk`

- `More` is a disclosure. No `/more` route.
- Primary links target real routes: `/about`, `/projects`, `/experience`, `/services`.
- `More` contains only available/approved items. Writing and Lab are hidden until publishable content exists. A deferred résumé item is shown as unavailable, not a dead link.
- `Let's talk` links to the localized homepage contact anchor (`/#contact` or `/es#contact`) until a dedicated contact route exists.
- Active route state uses `aria-current="page"`; project detail paths activate Projects.
- The wordmark links home.
- Active route/section gets a 1px underline/indicator.
- `EN / ES` is a compact real-link language selector; it preserves the current path.
- The hero primary action is `Explore my work`; the secondary `Download résumé` is deferred until 03.5.

### 4.2 Mobile navigation

- 56px header with wordmark and 44px menu button.
- Full-screen `<dialog>` drawer with real route links: `About`, `Projects`, `Experience`, `Services`, `Contact`, `EN / ES`, and confirmed social links. Writing/Lab are hidden.
- Escape closes; focus is trapped while open; focus returns to the menu button.
- `EN / ES` is a real-link selector; no JavaScript-only toggle.

### 4.3 Footer

Approved correction (Phase 03.1, homepage):

- Site: About, Projects, Experience, Services, Contact.
- Index: GitHub (confirmed), Résumé (unavailable/deferred), EN/ES.
- Wordmark, build note, copyright, version.
- Remove duplicate Services and ambiguous More.
- Normalize `LOBILUX` spelling.
- Writing/Lab hidden until publishable content exists.

Secondary-page footers adopt the same component when those pages are implemented.

---

## 5. Language switching

Given a current path and target locale:

1. Strip a leading `/es` for Spanish or use the path as-is for English.
2. Resolve the route key and dynamic slug.
3. Verify an equivalent translation exists (build-time parity for published content).
4. Build the target path with or without `/es`.
5. Preserve query/hash only when meaningful (e.g. project filter); otherwise drop.
6. Update `lang`, canonical, and hreflang.

Examples:

| Current                | Switch to ES                  | Switch to EN               |
| ---------------------- | ----------------------------- | -------------------------- |
| `/`                    | `/es`                         | `/`                        |
| `/projects`            | `/es/projects`                | `/projects`                |
| `/projects/disags-erp` | `/es/projects/disags-erp`     | `/projects/disags-erp`     |
| `/es/contact`          | `/es/contact`                 | `/contact`                 |
| `/writing/unknown`     | not available → `/es/writing` | not available → `/writing` |

Rules:

- Never switch to the locale home if an equivalent translation exists.
- If a translation is missing, the build fails for published content; for drafts/unpublished, link to the localized index and mark it unavailable.
- The switch is a link, not a JavaScript-only toggle, so it works without JS and is crawlable.

---

## 6. Canonical, hreflang, and metadata

For every indexable route:

```html
<link rel="canonical" href="https://lobilux.dev/projects/disags-erp" />
<link rel="alternate" hreflang="en" href="https://lobilux.dev/projects/disags-erp" />
<link rel="alternate" hreflang="es" href="https://lobilux.dev/es/projects/disags-erp" />
<link rel="alternate" hreflang="x-default" href="https://lobilux.dev/projects/disags-erp" />
```

- `x-default` points to English.
- `og:locale` = `en_US` / `es_ES` (or `es_MX` if owner prefers; pick one and be consistent).
- `og:locale:alternate` for the other locale.
- `<html lang="en">` / `<html lang="es">`.
- Canonical host from `SITE_URL=https://lobilux.dev`; no `www`/non-`www` duplication. `www` redirects to the apex.
- 404 pages are `noindex`.

### Sitemap

- Generated by `@astrojs/sitemap`.
- Includes both locales and dynamic published routes.
- Excludes `/resume/print`, `/es/resume/print`, and 404.
- Includes PDFs only if the owner wants them indexed; default: no.
- `robots.txt`:

```text
User-agent: *
Allow: /
Disallow: /resume/print
Disallow: /es/resume/print

Sitemap: https://lobilux.dev/sitemap-index.xml
```

---

## 7. Status codes and 404 behavior

| Situation                    | Response                                   |
| ---------------------------- | ------------------------------------------ |
| Known static page            | `200`                                      |
| Known PDF                    | `200` with `Content-Type: application/pdf` |
| Unknown path                 | `404` with nearest `404.html`              |
| Unknown `/es/*` path         | `404` with `dist/es/404.html`              |
| `/api/contact` wrong method  | `405`                                      |
| Contact validation failure   | `400`                                      |
| Contact verification failure | `403`                                      |
| Contact rate limit           | `429`                                      |
| Contact delivery failure     | `502`                                      |
| Request too large            | `413`                                      |
| Unsupported media type       | `415`                                      |

Cloudflare config:

```jsonc
"assets": {
  "directory": "./dist",
  "binding": "ASSETS",
  "not_found_handling": "404-page",
  "html_handling": "auto-trailing-slash",
  "run_worker_first": ["/api/*"]
}
```

Cloudflare serves the nearest `404.html` with a `404` status. Generate `dist/404.html` and `dist/es/404.html`.

The 404 page must not require the terminal. It offers:

- Return home.
- Explore work.
- Language switch.
- The error motif is decorative.

---

## 8. Redirects and aliases

Initial release: **no redirects** except platform-level trailing-slash normalization.

If the owner later renames a slug:

- Add a static redirect in `public/_redirects`.
- Keep the old route for at least one release.
- Update canonical, sitemap, terminal `ls`/`cd`, and internal links.
- Do not create redirect loops.

Potential aliases (not implemented):

- `/work` → `/projects`
- `/cv` → `/resume.pdf`
- `/es/cv` → `/es/resume.pdf`

These require owner approval and design copy.

---

## 9. Route implementation pattern

To avoid duplicating page logic, English and Spanish pages render shared components with an explicit locale:

```astro
---
// src/pages/es/about.astro
import AboutPage from '../../components/pages/AboutPage.astro';
---

<AboutPage locale="es" />
```

Dynamic routes:

```astro
---
// src/pages/projects/[slug].astro
export async function getStaticPaths() {
  return getPublishedProjects('en').map((project) => ({
    params: { slug: project.id },
    props: { project, locale: 'en' as const },
  }));
}
---
```

Both locale files must generate the same slug set. A validation test enforces parity.

---

## 10. Acceptance checks

- [ ] English routes have no `/en` prefix.
- [ ] Spanish routes use `/es`.
- [ ] Slugs are identical across locales.
- [ ] No trailing slash in canonical URLs.
- [ ] Every page has a canonical and en/es/x-default hreflang.
- [ ] Language switch preserves the current route.
- [ ] 404 is localized with the correct status.
- [ ] `/resume.pdf` and `/es/resume.pdf` resolve and are downloadable.
- [ ] Print pages are `noindex` and not in the sitemap.
- [ ] No dead internal links.
- [ ] No `/more` or `/terminal` route unless approved.
- [ ] `robots.txt` references the sitemap and disallows print pages.
