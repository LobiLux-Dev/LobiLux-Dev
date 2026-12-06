# ADR-0013 — Bidirectional Pencil MCP workflow

- **Status:** Accepted (owner decision, Phase 03.1)
- **Date:** 2026-12-05
- **Owner decision:** approved
- **Supersedes:** the Phase 03.0 assumption that `DESIGN.pen` remains unchanged during implementation

## Context

Phase 03.0 treated `DESIGN.pen` as a frozen visual source. The owner can run Pencil with `DESIGN.pen` open and provide MCP access. During implementation, legitimate visual/interaction corrections will emerge (responsive fixes, accessibility contrast, new language selector, navigation/footer changes, résumé actions, contact states). If the design file is not updated, it stops being a reliable source of truth.

## Decision

Adopt a **bidirectional design-development workflow**:

1. Inspect relevant approved page instances and component references through Pencil MCP.
2. Implement the approved visual design.
3. Compare browser screenshots against the corresponding Pencil frames.
4. Correct implementation discrepancies.
5. When a legitimate design change is required, update the corresponding Pencil frames/components.
6. Synchronize responsive variants and affected design documentation.
7. Save `DESIGN.pen`.

Scope of required Pencil synchronization:

- New visible components.
- New interaction states.
- Accessibility corrections.
- Responsive layout corrections.
- Language selector.
- Résumé download actions.
- Contact form states.
- Navigation changes.
- Design token changes.

Internal refactoring and nonvisual implementation details do not require Pencil changes.

Rules:

- Preserve `DESIGN.pen` at its current location and keep `assets/tech/` relative references valid.
- Do not modify unrelated approved designs.
- Do not silently redesign the portfolio.
- If Pencil MCP is unavailable, report the blocker. Nonvisual foundation work may continue, but do not claim design synchronization or complete visual acceptance.
- Visual parity means matching the approved composition and states, not identical internal component hierarchies.

## Consequences

Positive:

- Design and implementation cannot drift silently.
- Responsive/accessibility corrections are reflected in the source of truth.
- Future pages can reuse updated components.
- Screenshot comparison becomes a concrete acceptance step.

Negative:

- Every visual change has two surfaces to update.
- Pencil MCP availability is a dependency for visual acceptance.
- Design file changes need review and saving discipline.
- Concurrent edits can conflict; re-read the document before changes.

Mitigations:

- Keep changes targeted to named frames/components.
- Re-inspect before editing; do not rely on stale node state.
- Save after each coherent batch.
- Record Pencil node IDs and changes in the delivery report.
- Run visual comparison at all required breakpoints.

## Alternatives considered

1. **Keep DESIGN.pen frozen** — rejected by owner; causes drift.
2. **Implementation-only source of truth** — loses the visual design tool and owner review surface.
3. **Manual export/screenshot workflow only** — no component/state updates.
4. **Bidirectional but only for new pages** — misses corrections to existing frames.

## Follow-up

- Add Pencil sync steps to `AGENTS.md`, `DESIGN_HANDOFF.md`, and the implementation plan.
- Record exact Pencil changes in the Phase 03.1 delivery report.
- Require screenshot comparison before visual acceptance.
