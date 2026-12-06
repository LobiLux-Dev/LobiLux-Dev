# ADR-0006 — Contact Worker, Turnstile, email abstraction

- **Status:** Accepted with amendments (Phase 03.1)
- **Date:** 2026-12-05
- **Owner decision:** contact endpoint confirmed; provider/recipient pending

## Phase 03.1 amendment

The owner approved a delivery abstraction:

- Normalize every valid request to `ContactInquiry` (server-generated ID, name, email, inquiry type, message, locale, source `portfolio`, server-generated `receivedAt`).
- Deliver through a `ContactDestination`; initial implementation is `EmailDestination`, optionally backed by a provider adapter.
- Keep provider credentials and recipient addresses server-side.
- No CRM, queue, database, webhook, event bus, or MCP server is introduced now.
- Future CRM/AI/MCP integration is an extension point; multi-destination delivery will require explicit retry, idempotency, and failure-handling policies.
- The production Worker is Phase 03.4, not Phase 03.1.
- **Supersedes:** none

## Context

The site needs a contact form that reaches the owner without exposing a public email address, without a database, and without a traditional backend. Spam protection is required. Resend is proposed as the initial email provider. Messages must not be persisted initially.

## Decision

Implement `POST /api/contact` as a Cloudflare Worker with:

- JSON-only, same-origin requests.
- 16 KB body limit.
- Server-side Zod validation with strict field lengths/enums.
- Honeypot field `company`.
- Cloudflare rate limiting binding (5/60s per hashed IP + route, proposed).
- Server-side Turnstile Siteverify with secret, token, remote IP, idempotency key; check `success`, `action`, expected hostname.
- Fixed server-controlled recipient; visitor email only as `Reply-To`.
- Escaped HTML + plain-text email; no attachments.
- Email provider abstraction; Resend adapter via `fetch` (no SDK) pending confirmation.
- Stable error codes; localized client messages.
- No message persistence, no auto-reply, no PII logs.

## Consequences

Positive:

- No database; low operational overhead.
- Strong spam protection without a captcha-only UX.
- Provider can be swapped behind the interface.
- Fixed recipient prevents open-relay abuse.
- Localized UX independent of server prose.

Negative:

- Email is the only record; lost emails are lost inquiries.
- Turnstile adds a third-party script on the contact page.
- Rate limiting is approximate/per-location.
- Email deliverability depends on DNS/provider setup.
- Contact form requires JavaScript because of Turnstile.

Mitigations:

- Monitor provider delivery/bounces.
- Add SPF/DKIM/DMARC.
- Provide a fallback direct channel only if the owner approves publishing it.
- Document the no-JS limitation.
- Keep the endpoint small and tested.

## Alternatives considered

1. **`mailto:` only** — exposes email, poor UX, spam.
2. **Formspree/Netlify Forms** — third-party dependency, less control.
3. **Database-backed inbox** — excluded; adds storage/privacy burden.
4. **Serverless function on another provider** — unnecessary.
5. **Resend SDK** — larger bundle; direct REST is sufficient.

## Follow-up

- Confirm Resend, recipient, sender domain.
- Configure Turnstile widget/keys.
- Add SPF/DKIM/DMARC.
- Owner approval.
