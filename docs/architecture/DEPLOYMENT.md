# Deployment — LobiLux Portfolio

**Status:** Phase 03.2 technically accepted; production domain confirmed. No deployment has occurred.
**Date:** 2026-12-07

## Phase 03.2 domain amendment

- Production canonical URL: **`https://lobilux.dev`**.
- Canonical hostname: `lobilux.dev` (apex).
- `www.lobilux.dev` permanently redirects to `https://lobilux.dev`.
- HTTPS is mandatory; HTTP requests must redirect to HTTPS.
- English remains at `/`; Spanish remains at `/es/`.
- Future contact endpoint: `https://lobilux.dev/api/contact`.
- Future résumé URLs: `https://lobilux.dev/resume.pdf` and `https://lobilux.dev/es/resume.pdf`.
- Cloudflare Workers with Static Assets remains the approved hosting platform.
- DNS attachment, Cloudflare custom-domain routing, HSTS and deployment remain owner actions. This repository does not configure DNS or deploy.

## Phase 03.1 amendments

- The contact system normalizes to `ContactInquiry` and delivers through a `ContactDestination`; initial implementation is `EmailDestination`, optionally via a Resend adapter.
- No CRM, queue, database, webhook, event bus, or MCP server is deployed now. Future CRM/AI/MCP delivery is an extension point; multi-destination delivery will need explicit retry, idempotency, and failure policies.
- The production contact Worker is Phase 03.4, not Phase 03.1.
- The README terminal image is Phase 03.5, not Phase 03.1.
- Phase 03.1 creates the static foundation and homepage only; no Cloudflare deployment or Wrangler configuration is required yet.

Target: **Cloudflare Workers with Static Assets**, static Astro output, one Worker endpoint, build-time PDFs, GitHub Actions CI/CD.

---

## 1. Architecture

```text
GitHub (public repo)
  │ push / PR
  ▼
GitHub Actions
  ├─ bun install --frozen-lockfile
  ├─ astro check + tsc --noEmit
  ├─ validate content
  ├─ Vitest
  ├─ astro build → dist/
  ├─ Playwright PDFs → dist/resume.pdf, dist/es/resume.pdf
  ├─ pdftotext verification
  ├─ Playwright E2E + axe
  └─ upload dist artifact
        │ main + owner approval
        ▼
Cloudflare Workers
  ├─ Static Assets: dist/
  │    ├─ HTML/CSS/JS/fonts/SVG
  │    ├─ /resume.pdf, /es/resume.pdf
  │    ├─ 404.html, /es/404.html
  │    └─ _headers
  └─ Worker: POST /api/contact
       ├─ Turnstile Siteverify
       ├─ Rate Limiting binding
       ├─ normalize ContactInquiry
       └─ ContactDestination (EmailDestination → optional Resend adapter)
```

No Astro adapter. No server rendering. No database.

---

## 2. Environments

| Environment | Purpose                     | URL                                                                 | Data                                         |
| ----------- | --------------------------- | ------------------------------------------------------------------- | -------------------------------------------- |
| Local       | Development                 | `http://localhost:4321` (Astro), `http://localhost:8787` (Wrangler) | Test Turnstile keys; mock/log email provider |
| Preview     | PR/branch review (optional) | Cloudflare preview/version URL                                      | Test keys; no real email                     |
| Production  | Public site                 | `https://lobilux.dev` (apex canonical; `www` redirects to apex)     | Production secrets; real email               |

Preview deployments are optional. If enabled, they must not send real email and must be `noindex`.

---

## 3. Wrangler configuration

Proposed `wrangler.jsonc`:

```jsonc
{
  "$schema": "./node_modules/wrangler/config-schema.json",
  "name": "lobilux-portfolio",
  "main": "worker/index.ts",
  "compatibility_date": "2026-12-05",
  "upload_source_maps": true,
  "assets": {
    "directory": "./dist",
    "binding": "ASSETS",
    "not_found_handling": "404-page",
    "html_handling": "auto-trailing-slash",
    "run_worker_first": ["/api/*"],
  },
  "ratelimits": [
    {
      "name": "CONTACT_RATE_LIMITER",
      "namespace_id": "1001",
      "simple": {
        "limit": 5,
        "period": 60,
      },
    },
  ],
  "observability": {
    "enabled": true,
  },
}
```

Notes:

- Attach the apex `lobilux.dev` as the canonical custom domain. Attach `www.lobilux.dev` and configure a permanent redirect to `https://lobilux.dev` (Cloudflare Redirect Rule or equivalent). Do not create a second canonical hostname.
- Keep HTTPS enforced at the Cloudflare zone. Add HSTS only after the domain and redirect are stable.
- Do not commit account IDs, API tokens, or DNS records.
- `run_worker_first: ["/api/*"]` sends only API requests to the Worker. Static assets are served directly and are free/unlimited.
- `not_found_handling: "404-page"` serves the nearest `404.html` with a `404` status. `dist/404.html` and `dist/es/404.html` cover English and Spanish.
- `html_handling: "auto-trailing-slash"` serves file-format output (`about.html`) at `/about` and folder indexes with a trailing slash.
- The Rate Limiting binding is approximate and per-location. Turnstile and the honeypot remain primary.
- `compatibility_date` should be at or before the deployment date; update deliberately and test.
- No `nodejs_compat` flag is required: the Worker uses `fetch`, `Request`, `Response`, `crypto`, `AbortSignal`, and Zod only.

---

## 4. Static headers and caching

Create `public/_headers` (copied to `dist/_headers`). Proposed:

```text
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
  Cache-Control: public, max-age=0, must-revalidate

/_astro/*
  ! Cache-Control
  Cache-Control: public, max-age=31536000, immutable

/assets/*
  ! Cache-Control
  Cache-Control: public, max-age=31536000, immutable

/resume.pdf
  Content-Disposition: inline; filename="Jose-Luis-Sanchez-Vazquez-Resume.pdf"
  Content-Type: application/pdf
  Cache-Control: public, max-age=0, must-revalidate

/es/resume.pdf
  Content-Disposition: inline; filename="Jose-Luis-Sanchez-Vazquez-CV.pdf"
  Content-Type: application/pdf
  Cache-Control: public, max-age=0, must-revalidate
```

Notes:

- `_headers` does not apply to Worker-generated responses. The Worker sets its own security headers, `Cache-Control: no-store`, and `Vary: Origin`.
- `style-src 'unsafe-inline'` is proposed because Astro may inline small styles and Turnstile may inject host styles. Do not add `unsafe-inline` to `script-src`.
- If JSON-LD is inline and blocked by CSP, add a hash or move the data. Test with browser console and CSP reports.
- `Strict-Transport-Security` can be added once the custom domain is stable. Do not submit to preload prematurely.
- `Content-Security-Policy` may need `https://challenges.cloudflare.com` in `connect-src` for the widget; verify.
- `_headers` has a 100-rule limit; this file is well below it.

---

## 5. Environment variables and secrets

### 5.1 Build-time (public)

| Name                        | Example                           | Where                                                    |
| --------------------------- | --------------------------------- | -------------------------------------------------------- |
| `SITE_URL`                  | `https://lobilux.dev`             | GitHub Actions env, local `.env`; required in production |
| `PUBLIC_TURNSTILE_SITE_KEY` | `1x00000000000000000000AA` (test) | Build env; public by design                              |
| `PUBLIC_CONTACT_EMAIL`      | empty                             | Only if owner approves a public address                  |

`SITE_URL` is used for canonical URLs, hreflang, sitemap, Open Graph, and PDF links. Production builds fall back to `https://lobilux.dev` when `NODE_ENV=production`; CI sets it explicitly. Local development and preview fall back to `http://localhost:4321` unless overridden.

### 5.2 Worker runtime (secret or var)

| Name                          | Type       | Notes                                                      |
| ----------------------------- | ---------- | ---------------------------------------------------------- |
| `TURNSTILE_SECRET_KEY`        | Secret     | `wrangler secret put`; never in repo/CI logs               |
| `RESEND_API_KEY`              | Secret     | `wrangler secret put`; provider abstraction                |
| `CONTACT_RECIPIENT`           | Secret/var | Fixed owner inbox; never client-controlled                 |
| `CONTACT_FROM`                | Var/secret | Verified sender, e.g. `LobiLux Portfolio <contact@domain>` |
| `SITE_ORIGIN`                 | Var        | Expected origin for same-origin checks                     |
| `TURNSTILE_EXPECTED_HOSTNAME` | Var        | Production hostname; empty in local/test                   |
| `CONTACT_PROVIDER`            | Var        | `resend` (default)                                         |
| `CONTACT_RATE_LIMITER`        | Binding    | Configured in `wrangler.jsonc`                             |
| `ASSETS`                      | Binding    | Static assets                                              |

### 5.3 GitHub Actions secrets

| Name                    | Scope       | Notes                                                                                |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------ |
| `CLOUDFLARE_API_TOKEN`  | Deploy only | Least privilege: Workers Scripts:Edit, Workers KV/Assets as required for the account |
| `CLOUDFLARE_ACCOUNT_ID` | Deploy only | Account ID                                                                           |

Do not store `TURNSTILE_SECRET_KEY` or `RESEND_API_KEY` in GitHub if they are already Worker secrets. CI uses public test keys and a mocked provider.

### 5.4 Local

- `.env` for `SITE_URL`, `PUBLIC_TURNSTILE_SITE_KEY`.
- `.dev.vars` for Worker secrets/test values.
- Both are gitignored. Provide `.env.example` and `.dev.vars.example` with placeholders only.

Example `.dev.vars.example`:

```dotenv
TURNSTILE_SECRET_KEY=replace-me
RESEND_API_KEY=replace-me
CONTACT_RECIPIENT=owner@example.com
CONTACT_FROM=LobiLux Portfolio <contact@example.com>
SITE_ORIGIN=http://localhost:4321
TURNSTILE_EXPECTED_HOSTNAME=
CONTACT_PROVIDER=resend
```

Example `.env.example`:

```dotenv
SITE_URL=https://lobilux.dev
PUBLIC_TURNSTILE_SITE_KEY=replace-me
```

For a local-only canonical override, use a gitignored `.env.local` with `SITE_URL=http://localhost:4321`.

---

## 6. Build pipeline

### 6.1 Commands

```bash
bun install --frozen-lockfile
bun run check
bun run validate:content
bun run test
bun run build
bun run resume:pdf
bun run resume:verify
bun run test:e2e
bun run test:a11y
```

### 6.2 PDF generation in CI

1. `bunx playwright install --with-deps chromium`.
2. `bunx astro preview --background --port 4321`.
3. `bun run resume:pdf`:
   - Visit `http://127.0.0.1:4321/resume/print`.
   - `await page.evaluate(() => document.fonts.ready)`.
   - `page.pdf({ path: 'dist/resume.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true })`.
   - Repeat for `/es/resume/print` → `dist/es/resume.pdf`.
4. `bun run resume:verify`:
   - Files exist and are non-empty.
   - `pdfinfo` page count ≥1.
   - `pdftotext` contains the name, role, experience, education.
   - No `TODO`/placeholder.
5. `bunx astro preview stop`.

Install `poppler-utils` on the Ubuntu runner for `pdfinfo`/`pdftotext`.

PDFs are build artifacts, not committed. They are uploaded as part of `dist/`.

### 6.3 Artifact contents

Upload `dist/` after PDF generation. The deploy job downloads the tested artifact and runs `wrangler deploy`; it does not rebuild.

---

## 7. GitHub Actions

### 7.1 CI workflow

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<pinned-sha>
      - uses: oven-sh/setup-bun@<pinned-sha>
        with:
          bun-version: 1.4.5
      - uses: actions/setup-node@<pinned-sha>
        with:
          node-version: 24
      - run: bun install --frozen-lockfile
      - run: bun run check
      - run: bun run validate:content
      - run: bun run test
      - run: bun run build
        env:
          SITE_URL: https://lobilux.dev
          PUBLIC_TURNSTILE_SITE_KEY: 1x00000000000000000000AA
      - run: bunx playwright install --with-deps chromium
      - run: sudo apt-get update && sudo apt-get install -y poppler-utils
      - run: bunx astro preview --background --port 4321
      - run: bun run resume:pdf
      - run: bun run resume:verify
      - run: bun run test:e2e
      - run: bun run test:a11y
      - uses: actions/upload-artifact@<pinned-sha>
        with:
          name: dist
          path: dist
```

Notes:

- Pin every action to a full commit SHA.
- Use `SITE_URL=https://lobilux.dev` for CI builds and canonical tests; the preview server still runs on `http://localhost:4321`. Local development uses the localhost fallback unless overridden.
- Use Cloudflare's documented test Turnstile keys in CI; never production keys.
- If `astro preview --background` is unavailable, start a background process manually and wait for the port.

### 7.2 Deploy workflow

Preferred: a `deploy` job in the same workflow, gated by `main` + `push`, `needs: verify`, environment `production`.

```yaml
deploy:
  if: github.event_name == 'push' && github.ref == 'refs/heads/main'
  needs: verify
  runs-on: ubuntu-latest
  environment: production
  permissions:
    contents: read
  steps:
    - uses: actions/checkout@<pinned-sha>
    - uses: actions/download-artifact@<pinned-sha>
      with:
        name: dist
        path: dist
    - uses: oven-sh/setup-bun@<pinned-sha>
      with:
        bun-version: 1.4.5
    - run: bun install --frozen-lockfile
    - run: bunx wrangler deploy
      env:
        CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
        CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
```

Caveats:

- The artifact must be built with `SITE_URL=https://lobilux.dev`. The repository CI now sets that value for every verification build, so canonical/hreflang/sitemap metadata matches production. Local preview servers can still serve the built artifact on localhost; only the canonical metadata points to production.
- `wrangler deploy` runs from the repository root and reads `wrangler.jsonc`.
- The Worker secrets are already configured in Cloudflare; do not pass them in the workflow.
- Add a manual approval environment for production if the owner wants a gate.

### 7.3 README sync workflow

```yaml
name: README sync
on:
  workflow_dispatch:
  push:
    branches: [main]
    paths:
      - 'src/data/**'
      - 'scripts/generate-readme.ts'
      - '.github/workflows/readme.yml'

permissions:
  contents: write

concurrency:
  group: readme-${{ github.ref }}
  cancel-in-progress: true

jobs:
  sync:
    if: github.actor != 'github-actions[bot]'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@<pinned-sha>
      - uses: oven-sh/setup-bun@<pinned-sha>
        with:
          bun-version: 1.4.5
      - run: bun install --frozen-lockfile
      - run: bun run readme:write
      - run: |
          if git diff --quiet; then
            echo "No README changes."
            exit 0
          fi
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add README.md
          git commit -m "docs: sync profile README [skip ci]"
          git push
```

Loop prevention:

- Pushes made with `GITHUB_TOKEN` do not trigger new workflow runs.
- `[skip ci]` is an extra guard.
- `paths` excludes `README.md` itself.
- The bot guard prevents self-triggering.
- `concurrency` prevents overlapping runs.

Do not add README markers until the owner approves. The generator must no-op or warn safely on an unmarked README.

---

## 8. Local development

### 8.1 Site

```bash
bun run dev
```

Astro serves pages at `http://localhost:4321`. The contact form posts to `/api/contact`; configure a Vite proxy to `http://localhost:8787` for `wrangler dev`.

### 8.2 Worker

```bash
bunx wrangler dev
```

Wrangler serves the Worker at `http://localhost:8787`. For integrated static + API testing, build first and use `wrangler dev` (it serves `dist` assets). For rapid page development, use Astro dev + proxy.

### 8.3 PDFs

```bash
bun run build
bunx astro preview --background --port 4321
bun run resume:pdf
bun run resume:verify
bunx astro preview stop
```

### 8.4 Email testing

- Use a test provider that logs a redacted message, or Resend's test recipient.
- Never send real email from local/test unless the owner requests it.
- Do not log message bodies.

---

## 9. Domain, DNS, and TLS

Confirmed decisions:

- Canonical host: **`lobilux.dev`** (apex).
- `www.lobilux.dev` permanently redirects to `https://lobilux.dev`.
- HTTPS is mandatory; HTTP redirects to HTTPS.
- `SITE_URL=https://lobilux.dev`.
- `SITE_ORIGIN=https://lobilux.dev` in production Worker configuration.
- Future contact endpoint: `https://lobilux.dev/api/contact`.
- Future résumé URLs: `/resume.pdf` and `/es/resume.pdf`.

Owner/Cloudflare actions still pending (not performed by this repository):

1. Attach `lobilux.dev` to the Cloudflare Worker.
2. Attach `www.lobilux.dev` and create the permanent redirect to the apex.
3. Configure DNS (Cloudflare nameservers or CNAME).
4. Enable TLS and force HTTPS.
5. Add SPF, DKIM, and DMARC for the sending domain.
6. Verify Resend domain authentication when email delivery is implemented.
7. Add HSTS after the domain and redirect are stable.
8. Submit the sitemap to search consoles (optional).

Do not commit DNS records, account IDs, or production secrets. The domain is referenced through `SITE_URL` in build configuration.

---

## 10. Monitoring and logging

- Cloudflare Workers Logs/Observability: enable, but never log PII or message bodies.
- Log only: request ID, route, status, latency, error code, rate-limit outcome.
- Monitor 4xx/5xx rates for `/api/contact`.
- Monitor Resend delivery/bounce events if available.
- Uptime check for `/` and `/resume.pdf` (optional).
- No client analytics by default. If added later, require owner approval and a privacy note; prefer cookieless Cloudflare Web Analytics.

---

## 11. Rollback

Cloudflare Workers versions allow rollback:

1. Identify the last known-good version in the Cloudflare dashboard or with Wrangler.
2. Roll back the Worker version.
3. Confirm static assets and API behavior.
4. If a bad content deploy, revert the Git commit and redeploy.
5. PDFs are part of the versioned asset manifest; rollback restores the previous PDFs.

Document the exact commands used by the owner. Do not delete old versions until the new one is verified.

---

## 12. Cost and limits

- Static asset requests are free/unlimited.
- Worker invocations for `/api/contact` are billed per Workers pricing; volume is low.
- Static asset limits: 20,000 files/version on Free, 25 MiB/file. The site is far below.
- `_headers` rules: 100 max; current plan is well below.
- Rate limiting binding is approximate; no strict global limit without Durable Objects (not needed).
- Turnstile and Resend have their own plans/limits; confirm with owner.

---

## 13. Pre-launch checklist

### Content

- [ ] Owner-approved English and Spanish copy.
- [ ] No private DISAGS data.
- [ ] No fake metrics/links/repositories.
- [ ] No unapproved contact details.
- [ ] Drafts excluded.

### Technical

- [ ] `bun install --frozen-lockfile` clean.
- [ ] `bun run check`, `validate:content`, `test`, `build` pass.
- [ ] PDFs generated and verified.
- [ ] E2E and axe pass.
- [ ] Lighthouse targets met or accepted.
- [ ] 320/390/834/1440 visual review.
- [ ] Canonical/hreflang/sitemap correct for production URL.
- [ ] 404 status localized.
- [ ] `_headers` verified on static and API responses.

### Contact

- [ ] Turnstile production keys configured.
- [ ] Resend domain verified (SPF/DKIM/DMARC).
- [ ] Fixed recipient correct.
- [ ] Test submission received.
- [ ] Rate limit returns 429.
- [ ] Failure path shows retry guidance.
- [ ] No PII in logs.

### Security

- [ ] No secrets in repo/history.
- [ ] `.env`/`.dev.vars` ignored.
- [ ] CSP/security headers verified.
- [ ] GitHub Actions pinned and least-privilege.
- [ ] Branch protection enabled.
- [ ] Dependabot/secret scanning enabled.

### Operations

- [ ] Domain/TLS/HTTPS.
- [ ] Rollback plan tested.
- [ ] Monitoring enabled.
- [ ] Owner sign-off.

---

## 14. Verified sources

Accessed 2026-12-05:

- Cloudflare Workers Static Assets — https://developers.cloudflare.com/workers/static-assets/
- SSG and custom 404 — https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- Static asset headers — https://developers.cloudflare.com/workers/static-assets/headers/
- Static assets billing/limits — https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- Rate Limiting binding — https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/
- Turnstile server-side validation — https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
- Turnstile client rendering — https://developers.cloudflare.com/turnstile/get-started/client-side-rendering/
- Resend Send Email API — https://resend.com/docs/api-reference/emails/send-email
- Playwright `page.pdf()` — https://playwright.dev/docs/api/class-page#page-pdf
- Astro CLI (`preview --background`) — https://docs.astro.build/en/reference/cli-reference/
- Astro 7 upgrade notes — https://docs.astro.build/en/guides/upgrade-to/v7/
