# ADR-0007 — Build-time PDF generation

- **Status:** Proposed (requirements explicit)
- **Date:** 2026-12-05
- **Owner decision:** PDF requirement confirmed; details pending
- **Supersedes:** none

## Context

The site needs English and Spanish PDF résumés at stable URLs (`/resume.pdf`, `/es/resume.pdf`). They must be generated from the same validated content as the website, be ATS-friendly, contain selectable text and functional links, and not be generated on every visitor request. Screenshot-based PDFs are forbidden.

## Decision

Generate PDFs during CI/build with **Playwright Chromium** against dedicated print pages:

- `/resume/print` and `/es/resume/print` — static Astro pages, `noindex`, not in nav/sitemap.
- Single-column A4 layout, black on white, 14mm margins.
- Standard headings, real text, real links, no images/tables for layout.
- `astro build` → `astro preview --background` → Playwright `page.pdf()`.
- Output to `dist/resume.pdf` and `dist/es/resume.pdf`.
- Verify with `pdfinfo`/`pdftotext` (exists, page count, name/role/experience/education).
- PDFs are build artifacts, not committed.
- `src/data/resume.ts` controls inclusion of projects/technologies and omits private details by default.

## Consequences

Positive:

- One source of truth for site and résumé.
- Selectable text and real links.
- No visitor-time PDF generation.
- Deterministic per Playwright/Chromium version.
- Stable public URLs served as static assets.

Negative:

- CI needs Chromium and poppler-utils.
- PDF pagination can shift across Playwright/Chromium versions.
- Tagged PDF/PDF-UA accessibility is not guaranteed by Chromium.
- ATS parsing varies by vendor.
- Print layout is an additional design surface.

Mitigations:

- Pin Playwright exactly.
- Verify text/content in CI.
- Manual ATS import test before launch.
- Keep the layout simple and single-column.
- Document accessibility limitations.

## Alternatives considered

1. **Client-side PDF generation** — rejected: inconsistent, not build-time, no stable URL.
2. **Screenshot PDFs** — explicitly forbidden.
3. **LaTeX/Pandoc** — extra toolchain; harder to keep visually consistent.
4. **PDF library from scratch** — more work, less faithful layout.
5. **On-demand Worker PDF** — explicitly excluded; slow/costly.

## Follow-up

- Confirm résumé content/contact details.
- Choose A4; confirm US Letter not needed.
- Add ATS test.
- Owner approval.
