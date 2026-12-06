# ADR-0008 — GitHub README generation

- **Status:** Accepted with amendments (Phase 03.1)
- **Date:** 2026-12-05
- **Owner decision:** README purpose confirmed; generator pending

## Phase 03.1 amendment

The profile README will include a generated terminal image:

- Primary: `assets/generated/fastfetch.svg`.
- Optional compatibility fallback: `assets/generated/fastfetch.png`.
- Same canonical profile data as the website terminal.
- Self-contained; no JavaScript, external resources, GitHub API, or dynamic statistics.
- Escaped text; approved public data only.
- Preserve the Industrial Editorial terminal window, orange accent, and exact L artwork.
- Meaningful alt text in `README.md`.
- Regenerated when canonical profile data changes.
- Implemented in Phase 03.5, not Phase 03.1. Do not modify `README.md` in 03.1.
- **Supersedes:** none

## Context

The root `README.md` is the owner's public GitHub profile. It must keep that purpose. Technical project documentation belongs in `docs/`. The owner wants generated sections from canonical profile data, without GitHub API integration or live statistics. CI must not create commit loops.

## Decision

Use a deterministic local generator:

- `scripts/generate-readme.ts` imports canonical data.
- Update only content between explicit markers:

```md
<!-- BEGIN GENERATED: profile -->

...
<!-- END GENERATED: profile -->
```

- `--check` reports drift; `--write` updates marked sections atomically.
- Preserve all content outside markers, including existing stats/manual notes.
- No GitHub API, no contribution graph, no live repository data, no timestamps.
- Stable ordering and LF line endings.
- Missing/malformed markers: `--write` errors; `--check` warns during adoption.
- CI workflow runs on data/script changes, commits with `[skip ci]`, ignores `README.md` in its own paths, and guards against bot actors.
- Do not add markers to the existing README without owner approval.

## Consequences

Positive:

- Profile stays consistent with the site.
- Manual content is preserved.
- Deterministic and testable.
- No API tokens or rate limits.
- No commit loops.

Negative:

- Markers add maintenance discipline.
- Manual edits inside markers are overwritten.
- Data changes can trigger a bot commit.
- The generator can drift from the site if it uses different formatting logic.

Mitigations:

- Clear marker documentation and a `--check` mode.
- Unit tests for idempotence and preservation.
- Share formatting helpers with the site where practical.
- Owner reviews the first generated diff.

## Alternatives considered

1. **GitHub API/statistics** — excluded by requirements; brittle and rate-limited.
2. **Full README generation** — would destroy manual content.
3. **Manual sync** — drifts.
4. **Separate profile repo** — the repository is the profile repo; must preserve purpose.

## Follow-up

- Owner approves marker placement.
- Decide whether to keep existing GitHub stats/email/Twitter.
- Add workflow after 03.5.
