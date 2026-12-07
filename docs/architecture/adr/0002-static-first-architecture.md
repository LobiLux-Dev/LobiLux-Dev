# ADR-0002 — Static-first architecture

- **Status:** Proposed (requirements explicit)
- **Date:** 2026-12-05
- **Owner decision:** static-first confirmed; details pending
- **Supersedes:** none

## Context

The portfolio presents stable personal/professional content. It does not need per-user data, sessions, a database, or a CMS. Most pages can be built once and served from the edge.

The requirements explicitly exclude a database, authentication, CMS, monorepo, and traditional backend framework, and prioritize performance, accessibility, and maintainability.

## Decision

Prerender every public page at build time.

- Astro `output: 'static'`.
- No adapter for the site build.
- No server rendering, middleware, sessions, or API routes in Astro.
- The only runtime compute is the Cloudflare Worker `POST /api/contact`.
- Content changes trigger a rebuild and redeploy.
- No client-side data fetching for page content.

## Consequences

Positive:

- HTML is cacheable and fast; no origin server.
- No database/auth/CMS attack surface.
- Simple deployment and rollback (versioned static assets).
- Content is versioned in Git and reviewed in PRs.
- Works without JavaScript except the contact form.

Negative:

- Content updates require a commit/build/deploy.
- No dynamic personalization or real-time data.
- Contact messages are not stored; email is the only record.
- Build-time data (e.g. dates) can become stale if the site is not rebuilt.

Mitigations:

- Keep a documented content workflow and CI validation.
- Rebuild on content changes and periodically.
- Avoid displaying computed durations that go stale; if needed, compute at build and document.
- Use Cloudflare versioning for rollback.

## Alternatives considered

1. **SSR on Cloudflare** — unnecessary; adds runtime cost/complexity and a larger attack surface.
2. **SPA** — worse SEO/performance, more JS, no benefit for static content.
3. **CMS** — explicitly excluded; Git/MDX is simpler and auditable.
4. **Hybrid SSR for contact only** — the Worker endpoint already provides this without SSR.

## Follow-up

- Production builds use `SITE_URL=https://lobilux.dev`; the Astro config falls back to that canonical host when `NODE_ENV=production`. Local development falls back to localhost.
- Document the content update/deploy workflow.
- Owner approval.
