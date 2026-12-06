# ADR-0009 — Public repository licensing boundaries

- **Status:** Proposed
- **Date:** 2026-12-05
- **Owner decision:** MIT proposed; pending confirmation
- **Supersedes:** none

## Context

The source code will be public. The repository also contains personal identity, the owner's profile README, a design file, technology logos, and potentially photographs/résumé content. A single open-source license over everything would grant rights the owner may not intend for personal/design/brand assets.

## Decision

Separate **code** from **content and identity**:

- **Code:** MIT license (proposed), covering `src/`, `worker/`, `scripts/`, `tests/`, and configuration.
- **Content and identity:** all rights reserved, covering:
  - Personal name, biography, copy, résumé text/PDFs.
  - Photographs, avatar, personal marks.
  - `DESIGN.pen` and design assets.
  - The LobiLux wordmark/identity.
  - The root profile README and personal links.
- **Third-party assets:** technology logos/trademarks remain the property of their owners; used for identification/nominative purposes. Verify Simple Icons/other provenance and include notices.
- **Fonts:** SIL OFL (Space Grotesk, Geist, JetBrains Mono); include license notices.
- **Icons:** Lucide ISC; include attribution if inlined.
- No confidential employer content is licensed or published.

Add:

- `LICENSE` — MIT for code.
- `CONTENT-LICENSE.md` — scope of personal/design content.
- `THIRD_PARTY_NOTICES.md` — fonts, icons, logos, sources.

Do not apply MIT to `DESIGN.pen`, `assets/tech/`, personal copy, or résumé content.

## Consequences

Positive:

- Clear reuse rights for code.
- Protects personal identity, design, and brand.
- Third-party trademarks handled explicitly.
- Public repository remains open for code review/learning.

Negative:

- Two-license model requires explanation.
- Some users may assume everything is MIT.
- Asset provenance may be incomplete.
- Legal review may be needed before publication.

Mitigations:

- Put the scope in `README.md`/`LICENSE` headers and `CONTENT-LICENSE.md`.
- Add notices for third-party assets.
- Ask the owner to confirm licenses/provenance.
- Do not publish assets with unclear rights.

## Alternatives considered

1. **MIT everything** — over-grants personal/design assets.
2. **All rights reserved** — contradicts public code intent.
3. **CC BY-NC for content** — plausible, but personal identity/design may still need exclusion; owner decision.
4. **No license** — unclear reuse rights; not recommended.

## Follow-up

- Owner confirms MIT and content scope.
- Verify logo/font/icon licenses.
- Add license files in 03.1 after approval.
- Legal review if needed.
