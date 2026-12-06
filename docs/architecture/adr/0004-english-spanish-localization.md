# ADR-0004 — English and Spanish localization

- **Status:** Proposed (requirements explicit)
- **Date:** 2026-12-05
- **Owner decision:** bilingual support confirmed; copy pending
- **Supersedes:** none

## Context

The owner wants English and Spanish from the beginning. English is the default and must not have a URL prefix. Spanish uses `/es/`. Route slugs must stay consistent. Metadata, canonical URLs, hreflang, résumé PDFs, and the language selector must all be localized. Runtime AI translation is forbidden.

## Decision

- English at `/`, Spanish at `/es/`.
- Identical kebab-case slugs in both locales.
- Astro i18n routing with `prefixDefaultLocale: false`.
- `src/i18n/ui.ts` — typed UI dictionary, both locales required.
- `src/data/*` — `Localized<T>` fields.
- `src/content/{collection}/{en,es}/<slug>.mdx` — localized long-form content.
- `src/i18n/routes.ts` — path helpers and language-switch logic.
- Canonical + `hreflang` en/es/x-default (English).
- No trailing slashes (`build.format: 'file'`, `trailingSlash: 'never'`).
- Language switch is a real link that preserves the current route.
- Build-time parity checks fail on missing translations.
- No runtime translation service; no machine translation.

## Consequences

Positive:

- Clean default URLs, predictable Spanish URLs.
- SEO-friendly hreflang/canonical.
- Type-safe dictionaries and content parity.
- Works without JavaScript.

Negative:

- Every page/content item needs two translations.
- More build-time validation and review effort.
- Spanish copy quality depends on owner review.
- Route duplication in `src/pages/es/` (thin wrappers).

Mitigations:

- Shared page components with a `locale` prop.
- Parity tests and a content checklist.
- Owner review of all Spanish copy.
- Language switch hidden/redirected only when a translation genuinely does not exist.

## Alternatives considered

1. **`/en/` prefix for English** — rejected by requirements.
2. **Localized slugs** (`/es/proyectos`) — rejected: slugs must stay consistent.
3. **Client-side i18n** — rejected: worse SEO, duplicate content, JS dependency.
4. **External translation API** — explicitly forbidden.

## Follow-up

- Confirm `es_MX` vs `es_ES` for Open Graph locale.
- Confirm Spanish job titles and tone.
- Add hreflang/canonical tests.
- Owner approval.
