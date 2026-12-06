# ADR-0005 — Cloudflare Workers with Static Assets

- **Status:** Proposed
- **Date:** 2026-12-05
- **Owner decision:** proposed; pending confirmation
- **Supersedes:** none

## Context

The site is static but needs one dynamic endpoint (`POST /api/contact`). The requirements propose Cloudflare Workers with Static Assets. The owner values low operational overhead, edge performance, and a simple deploy path. A database/auth/CMS is excluded.

## Decision

Deploy to a single Cloudflare Worker with Static Assets:

- `assets.directory: ./dist`
- `assets.binding: ASSETS`
- `assets.not_found_handling: "404-page"`
- `assets.html_handling: "auto-trailing-slash"`
- `assets.run_worker_first: ["/api/*"]`
- Worker handles only `/api/contact`.
- Static assets are served directly, free/unlimited, and bypass the Worker.
- `_headers` provides security/cache headers for static assets.
- The Worker sets its own headers for API responses.
- Generate `dist/404.html` and `dist/es/404.html` for localized nearest 404s.
- Use Wrangler 4.171.0; compatibility date 2026-12-05.

## Consequences

Positive:

- One deployable unit: HTML, assets, PDFs, and contact API.
- Edge caching and low latency.
- Static requests are free/unlimited; only contact invocations are billed.
- Simple rollback via Worker versions.
- No separate Pages project or origin server.

Negative:

- Cloudflare-specific configuration and limits.
- Rate limiting is approximate/per-location.
- `_headers` does not apply to Worker responses (must duplicate).
- Custom domain/DNS and secrets setup required.
- Static asset version skew during deploys is possible.

Mitigations:

- Test preview deployments and rollback.
- Duplicate security headers in the Worker.
- Use Turnstile as primary abuse control.
- Document domain/DNS and secret setup.

## Alternatives considered

1. **Cloudflare Pages + Functions** — viable, but Workers Static Assets is the proposed target and keeps one Worker model.
2. **Netlify/Vercel** — valid, but the requirement proposes Cloudflare.
3. **VPS/Node server** — more operations, no need.
4. **S3/CloudFront + Lambda** — more moving parts.

## Follow-up

- Confirm Cloudflare account, worker name, and custom domain.
- Verify Rate Limiting binding availability on the owner's plan.
- Owner approval.
