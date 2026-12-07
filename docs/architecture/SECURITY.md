# Security — LobiLux Portfolio

**Status:** Phase 03.0 approved; Phase 03.1 foundation implemented. Contact Worker pending.
**Date:** 2026-12-05

## Phase 03.1 amendments

- Contact submissions normalize to `ContactInquiry` and deliver through `ContactDestination`; initial destination is email.
- No CRM, queue, database, webhook, event bus, or MCP server is added now.
- Future CRM/AI/MCP integration is an extension point; multi-destination delivery requires explicit retry, idempotency, and failure-handling policies.
- Provider credentials and recipient addresses remain server-side.
- The production Worker is Phase 03.4, not Phase 03.1.
- Resend remains proposed, not confirmed.

The repository is public. The site is static except for one contact endpoint. The primary risks are accidental disclosure of confidential employer information, secret leakage, contact-form abuse, and supply-chain compromise.

---

## 1. Assets and data classification

| Class            | Examples                                                                                                                                               | Handling                                                          |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| **Public**       | Published pages, approved profile, public project descriptions, site code                                                                              | May be public; still reviewed for accuracy.                       |
| **Internal**     | Draft copy, unpublished articles, design explorations, analytics notes                                                                                 | Repository may contain drafts; never built into production.       |
| **Confidential** | DISAGS proprietary source, credentials, customer data, pricing logic, unsanitized screenshots, infrastructure details, internal URLs, employer metrics | Never commit, never publish.                                      |
| **Secret**       | `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, Cloudflare API token, `.dev.vars`, private keys                                                              | Never commit; Cloudflare secrets / GitHub encrypted secrets only. |
| **Personal**     | Email, phone, address, birthday, identity documents, private photos                                                                                    | Publish only with explicit owner approval.                        |

Default rule: if classification is unclear, treat it as confidential and ask the owner.

---

## 2. Threat model

### 2.1 Threat actors

- Opportunistic spam bots and form scrapers.
- Automated vulnerability scanners.
- Malicious visitors attempting XSS, header injection, or resource abuse.
- Supply-chain attackers targeting npm packages or GitHub Actions.
- Accidental disclosure by the owner/agents (secrets, employer data, private contact details).
- Curious users inspecting the public repository and `DESIGN.pen`.

### 2.2 Attack surfaces

| Surface         | Risk                                      | Control                                                                                                   |
| --------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Static HTML/MDX | XSS via raw HTML/MDX                      | Trusted local content only; no user-generated MDX; React escapes; avoid `dangerouslySetInnerHTML`.        |
| Terminal input  | Code execution, route abuse               | Allowlisted registry; no eval/Function/import/fetch; bounded parser; internal route allowlist.            |
| `/api/contact`  | Spam, abuse, header injection, SSRF, cost | Same-origin, JSON only, size limit, Zod, Turnstile, honeypot, rate limit, fixed recipient, escaped email. |
| Email provider  | Reputation abuse, data leak               | Fixed recipient, verified domain, Reply-To visitor, no attachments, no logs.                              |
| Public repo     | Secret/confidential leakage               | `.gitignore`, secret scanning, review checklist, no confidential data.                                    |
| `DESIGN.pen`    | Unapproved/archived designs public        | Review contents before release; do not assume the file is secret.                                         |
| GitHub Actions  | Token theft, supply-chain attack          | Pinned actions, least privilege, no secrets in logs, environment protection.                              |
| Dependencies    | Malicious package, vulnerability          | Exact versions, lockfile, `bun install --frozen-lockfile`, Dependabot, review.                            |
| Browser         | Clickjacking, XSS, data injection         | CSP, `frame-ancestors 'none'`, `nosniff`, referrer policy, no third-party scripts except Turnstile.       |

### 2.3 Out of scope

- Account takeover (no accounts).
- Payment processing (none).
- Database breach (no database).
- CMS compromise (no CMS).
- DDoS beyond Cloudflare's baseline (Cloudflare handles network-level).

---

## 3. Secret management

### 3.1 Rules

- Never commit `.env`, `.dev.vars`, API keys, tokens, private keys, or production credentials.
- Examples contain placeholders only.
- `.gitignore` must include:

```gitignore
.env
.env.*
!.env.example
.dev.vars
.dev.vars.*
!.dev.vars.example
node_modules/
dist/
.astro/
test-results/
playwright-report/
public/resume.pdf
public/es/resume.pdf
```

- Use `wrangler secret put` for Worker secrets.
- Use GitHub encrypted secrets for Cloudflare deploy credentials only.
- Do not echo secrets in CI; mask them.
- Rotate any secret that may have been exposed. Rotation is mandatory after accidental logging or commit.
- Enable GitHub secret scanning and push protection.
- Do not store secrets in the README, docs, comments, tests, or fixtures.

### 3.2 Secret inventory

| Secret                  | Storage                  | Rotation                                |
| ----------------------- | ------------------------ | --------------------------------------- |
| `TURNSTILE_SECRET_KEY`  | Cloudflare Worker secret | On suspicion/quarterly                  |
| `RESEND_API_KEY`        | Cloudflare Worker secret | On suspicion/quarterly                  |
| `CLOUDFLARE_API_TOKEN`  | GitHub Actions secret    | On suspicion/quarterly; least privilege |
| `CLOUDFLARE_ACCOUNT_ID` | GitHub Actions secret    | Not secret, but keep scoped             |
| `CONTACT_RECIPIENT`     | Worker secret/var        | On owner request                        |
| `CONTACT_FROM`          | Worker var               | On domain change                        |
| `SITE_ORIGIN`           | Worker var               | On domain change                        |

### 3.3 If a secret leaks

1. Revoke/rotate the secret immediately.
2. Remove it from the current branch; assume Git history retains it.
3. If it was pushed publicly, treat it as compromised even after history rewrite.
4. Review provider logs for abuse.
5. Document the incident and prevention step.

---

## 4. Contact endpoint controls

### 4.1 Request validation

- Method: `POST` only; otherwise `405`.
- `Content-Type: application/json`; otherwise `415`.
- Same-origin: `Origin` must equal `SITE_ORIGIN`, or `Sec-Fetch-Site: same-origin`; otherwise `403`.
- Body size: max 16 KB; otherwise `413`. Enforce both `Content-Length` and a streaming read cap.
- JSON parse failure: `400`.
- Zod schema: strip unknown fields; enforce lengths and enums.
- Honeypot `company`: if non-empty, return a generic `200` and drop silently.
- Rate limit: Cloudflare binding, key = hash of `CF-Connecting-IP` + route; 5/60s proposed. Return `429` with retry guidance.
- Turnstile: server-side Siteverify with secret, token, remote IP, idempotency key; timeout 10s; check `success`, `action === 'contact'`, and expected hostname in production. Failure: `403`.
- No captcha bypass, no client-only validation, no trusting the client's locale for security decisions.

### 4.2 Delivery safety

- Normalize validated data to `ContactInquiry` with a server-generated ID and `receivedAt`.
- Delivery goes through `ContactDestination`; initial implementation is `EmailDestination`.
- Recipient is server-controlled (`CONTACT_RECIPIENT`); never from the request.
- `From` is a fixed verified sender; visitor email only in `Reply-To`.
- Subject is fixed/typed; never interpolate raw user input into headers. If a name is included, strip CR/LF.
- HTML email escapes every user value (`&`, `<`, `>`, `"`, `'`).
- Include a plain-text alternative.
- No attachments, no remote images, no tracking pixels.
- No auto-reply (prevents backscatter/abuse).
- No message persistence; the email provider is the only copy.
- Provider errors return a generic `502`; do not expose provider details.

### 4.3 Logging

Allowed:

- Request ID.
- Route and status.
- Latency.
- Error code.
- Rate-limit decision.
- Turnstile success/failure code (not token).

Forbidden:

- Name, email, message, budget.
- IP address (hash only for rate limiting; do not log).
- Turnstile token.
- Email provider response bodies containing PII.
- Full request bodies.

### 4.4 Response codes

| Code  | Meaning                  | Client message                          |
| ----- | ------------------------ | --------------------------------------- |
| `200` | Accepted                 | Success (localized)                     |
| `400` | Validation               | Field-specific guidance                 |
| `403` | Origin/Turnstile failure | "Verification failed. Try again."       |
| `413` | Too large                | "Message is too long."                  |
| `415` | Wrong content type       | Generic error                           |
| `429` | Rate limited             | "Too many attempts. Try again shortly." |
| `502` | Delivery failed          | "Could not send. Try again."            |

Do not reveal whether an email address exists, whether Turnstile specifically failed, or provider internals beyond the stable code.

---

## 5. Content confidentiality

### 5.1 DISAGS

Employer authorization permits a high-level public case study and sanitized ERP screenshots. Publicly allowed:

- Company name and role.
- Dates and location.
- High-level responsibilities and technologies.
- High-level architecture diagram.
- The fact that the ERP is internal/private.
- The high-level fact that authorization is hybrid: RBAC, grouped PBAC policies and employee-level overrides.
- Explicitly approved, sanitized screenshots from a real demonstration environment.

Never publish:

- Credentials, tokens, connection strings, hostnames, IPs, internal URLs.
- Customer, supplier, pricing, quotation, or employee data.
- Proprietary quotation formulas, pricing precedence, or business rules.
- Proprietary source code or database schemas.
- Unsanitized internal screenshots, dashboards, or reconstructed interfaces.
- Security controls, deployment topology, or vulnerability details.
- Performance metrics or business results unless explicitly approved.

Screenshot rules:

- Only sanitized, explicitly approved images may enter the public repository.
- Remove sensitive pixels permanently from the exported image; do not rely on CSS overlays or browser-side cropping.
- Inspect URLs, tabs, tables, tooltips, notifications, user menus, barcodes, identifiers, customer names and prices.
- Remove unnecessary embedded metadata.
- Never commit unsanitized originals.
- Do not store confidential screenshots in `DESIGN.pen`.
- If safety cannot be verified, exclude the image and request owner review.

The production cover remains typographic until the owner supplies an approved image. The optional image-backed cover uses `ProjectMedia` (`cover.mediaId`) and renders only when `approved: true`; an unapproved or missing asset falls back to the typographic cover.

Before any DISAGS image is published, verify that it contains no:

- Customer information.
- Employee personal information.
- Commercial pricing.
- Actual stock quantities or sensitive operational data.
- Internal identifiers that cannot be disclosed.
- Internal endpoints or credentials.
- Proprietary business rules.

Use sanitized demonstration data where necessary. The cover image is a decorative CSS background; do not duplicate the project name in image alternative text. `assets/design-only/disags-cover-demo.svg` and its PNG are abstract design specimens, not ERP screenshots, and must never enter the production content pipeline.

### 5.2 Public contact details

- The contact form is the default channel.
- Do not publish an email address or phone number without explicit approval.
- LinkedIn is confirmed at `https://www.linkedin.com/in/luis-sanchez-vazquez/`. Do not add other social profiles without approval.
- The existing README contains a personal email and Twitter link. Preserve it, but do not copy those details into the site/resume without approval.
- The résumé omits email/phone by default.

### 5.3 Design file

`DESIGN.pen` is in a public repository and may contain rejected directions, archived screenshots, or notes. It is not a secret store. Before publishing, the owner should review it for confidential content. Preserve it, but do not add secrets to it.

---

## 6. Browser and web security

### 6.1 Headers

Static assets (`public/_headers`) and Worker responses:

```text
Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
Cross-Origin-Opener-Policy: same-origin
```

- Do not add `unsafe-inline` to `script-src`.
- Turnstile is the only third-party script/frame.
- If a new third-party script is proposed, it requires a security review and CSP update.
- HSTS: add `Strict-Transport-Security: max-age=31536000; includeSubDomains` after the domain is stable. Do not preload prematurely.
- `frame-ancestors 'none'` prevents clickjacking; do not also rely on `X-Frame-Options` alone.

### 6.2 XSS

- React escapes text.
- Avoid `dangerouslySetInnerHTML`; if unavoidable for trusted static markup, document why.
- MDX is local/trusted; never render user-submitted MDX/HTML.
- Email HTML is escaped.
- JSON responses use `Response.json`.
- No `eval`, `Function`, or `setTimeout(string)`.

### 6.3 CSRF

- The contact form has no cookies/session, so classic CSRF impact is limited.
- Enforce same-origin and Turnstile.
- Do not add cookie-based auth later without a CSRF review.

### 6.4 Open redirects

- Terminal `cd` uses an allowlist of internal routes.
- `next`/`redirect` query parameters are not accepted.
- External links use `rel="noopener noreferrer"` when `target="_blank"`.

### 6.5 Third-party content

- No analytics, ads, embeds, or social widgets by default.
- Turnstile is loaded only on the contact page.
- External links are normal links; no iframes.
- No remote fonts; fonts are self-hosted via Astro.

---

## 7. Supply chain and dependencies

- Exact versions in `package.json`; `bun.lock` committed.
- `bun install --frozen-lockfile` in CI.
- Review new dependencies for necessity, maintenance, license, and transitive size.
- No `postinstall` scripts from untrusted packages; use Bun `trustedDependencies` if needed.
- Dependabot or Renovate for updates; review before merging.
- Pin GitHub Actions to full commit SHAs; avoid `@master`.
- Use least-privilege workflow permissions (`contents: read` by default; `contents: write` only for README sync).
- Do not use `pull_request_target` with untrusted code.
- Cache keys must not include secrets.
- Playwright browser downloads are pinned by version.

---

## 8. Repository security

- Public repository; assume everything committed is public forever.
- Enable branch protection on `main`: require PR, CI, review, no force push.
- Enable secret scanning and push protection.
- Enable Dependabot alerts/security updates.
- Restrict who can push to `main`.
- Do not store generated PDFs or build artifacts in Git.
- Do not commit `node_modules`, `dist`, `.astro`, test reports, or coverage.
- Review `DESIGN.pen` and `assets/tech/` for confidential/proprietary content before release.
- Preserve Git history; do not rewrite it to hide a secret (rotate instead).

---

## 9. Privacy

- No cookies, no analytics, no tracking by default.
- Contact data is used only to reply; no persistence, no marketing, no sharing.
- Email provider retention is governed by the provider and owner's account.
- Add a short privacy note near the form if the owner requires it:

> Your message is sent by email to the site owner and is not stored in a database. It is used only to reply to your inquiry.

- Do not log PII.
- Do not publish private contact details.
- Do not include sensitive personal details in the résumé.

---

## 10. Incident response

1. **Contain:** revoke/rotate secrets, disable the endpoint if abused, roll back the deployment.
2. **Assess:** identify scope (secrets, PII, employer data), check provider logs, check Cloudflare/GitHub audit logs.
3. **Notify:** owner; employer if confidential data was exposed; provider if abuse.
4. **Remediate:** patch, rotate, update tests/headers, add monitoring.
5. **Document:** incident notes, root cause, prevention.
6. **Verify:** confirm the fix in production and CI.

Keep an owner-controlled contact path outside the site for incidents.

---

## 11. Security checklist

### Repository

- [ ] `.gitignore` covers env/secrets/build artifacts.
- [ ] No secrets in current files or history (scan).
- [ ] No confidential DISAGS data.
- [ ] Branch protection and secret scanning enabled.
- [ ] Actions pinned and least-privilege.

### Contact

- [ ] Same-origin, JSON, 16 KB limit.
- [ ] Zod validation and field lengths.
- [ ] Honeypot.
- [ ] Turnstile server verification with action/hostname.
- [ ] Rate limit.
- [ ] Fixed recipient; Reply-To visitor.
- [ ] Escaped HTML + plain text.
- [ ] No PII logs, no persistence, no attachments.
- [ ] Error codes stable and localized client-side.

### Browser

- [ ] CSP, nosniff, referrer policy, permissions policy, frame-ancestors.
- [ ] Turnstile is the only third-party script.
- [ ] No `eval`, `Function`, raw HTML injection, or open redirects.
- [ ] External links use `noopener noreferrer`.

### Content

- [ ] Public contact details approved.
- [ ] Résumé omits private data by default.
- [ ] No confidential employer information.
- [ ] No fabricated claims/metrics.

### Operations

- [ ] Secrets configured in Cloudflare, not GitHub.
- [ ] SPF/DKIM/DMARC configured.
- [ ] Monitoring enabled without PII.
- [ ] Rollback tested.
- [ ] Incident contact known.

---

## 12. Limitations

- Static sites cannot enforce server-side authorization; there is no private content.
- Turnstile reduces but does not eliminate spam.
- Rate limiting is approximate and per-location.
- Email deliverability depends on DNS/provider configuration.
- Public Git history cannot be truly erased; rotate leaked secrets.
- `DESIGN.pen` may contain unapproved content; review before release.
- The contact endpoint is a small attack surface but still requires monitoring.
- No formal security certification or penetration test is claimed.
