# ADR-0003 — Local MDX and TypeScript content

- **Status:** Proposed
- **Date:** 2026-12-05
- **Owner decision:** pending
- **Supersedes:** none

## Context

The site has two kinds of content:

1. **Structured facts** used in multiple places (profile, technologies, experience, education, services, social links, résumé configuration, project metadata). These must be validated and reused by pages, terminal, PDFs, and README.
2. **Long-form prose** (project case studies, articles, lab notes) with headings, code, tables, callouts, and figures.

Using one mechanism for both creates duplication or awkward schemas. A CMS/database is excluded.

## Decision

Use **both**, with a clear boundary:

- `src/data/*.ts` — canonical structured data, typed and validated at build time.
- `src/content/*` — Astro Content Collections + MDX for long-form bodies.
- Projects: shared metadata in `src/data/projects.ts`; localized body only in `src/content/projects/{en,es}/<slug>.mdx`.
- Writing: localized metadata + body in `src/content/writing/{en,es}/<slug>.mdx`.
- Lab: shared metadata in `src/data/experiments.ts`; localized body in `src/content/lab/{en,es}/<slug>.mdx`.
- Zod schemas use `astro/zod`; the validation script checks TypeScript data and locale parity.
- Drafts are excluded from production builds.

## Consequences

Positive:

- One source of truth for facts used in multiple outputs.
- MDX authoring for prose without duplicating project metadata in frontmatter.
- Build-time validation catches missing fields, broken references, and locale gaps.
- Content is reviewable in Git.

Negative:

- Two content locations require documentation and discipline.
- Project metadata and body can drift if slugs are renamed.
- MDX is trusted local content; it cannot be user-generated.
- Content collections require TypeScript configuration and `astro sync`.

Mitigations:

- Stable IDs and a validation script.
- Locale parity tests.
- Template files and contributor docs.
- Do not render untrusted MDX.

## Alternatives considered

1. **All content in MDX frontmatter** — duplicates project metadata across locales and makes terminal/résumé/README parse content files.
2. **All content in TypeScript** — poor authoring for long-form prose, code blocks, and tables.
3. **JSON/YAML data only** — no prose authoring.
4. **Headless CMS** — excluded; adds runtime/dependency complexity.

## Follow-up

- Confirm project metadata ownership (data module vs frontmatter) at 03.2.
- Add a content template and validation rules.
- Owner approval.
