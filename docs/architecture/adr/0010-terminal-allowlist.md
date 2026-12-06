# ADR-0010 — Terminal allowlist interpreter

- **Status:** Proposed (requirements explicit)
- **Date:** 2026-12-05
- **Owner decision:** terminal concept confirmed; advanced features optional
- **Supersedes:** none

## Context

The approved design includes a simulated terminal with fastfetch identity output, a custom L ASCII mark, command states, and optional easter eggs. It must feel like a terminal without becoming a security or accessibility liability. Arbitrary shell execution and `eval` are forbidden.

## Decision

Implement a **front-end allowlisted command registry**:

- Static `Map<string, TerminalCommand>`; no dynamic imports, no network, no filesystem, no shell.
- Parser limits: 64 chars, 4 tokens; unknown commands return a localized recoverable error.
- Commands read canonical data.
- Public commands: `fastfetch`, `help`, `whoami`, `ls`, `cd`, `stack`, `projects`, `cat resume.pdf`, `git log`, `history`, `contact`, `clear`, `exit`.
- `cd` only navigates to allowlisted internal routes.
- `cat resume.pdf` points to the real PDF.
- Output is bounded and scrolls inside a fixed viewport; the page never grows.
- Initial fastfetch is server-rendered; no typing gate.
- Keyboard: Enter, ↑/↓, Ctrl+L, Escape; optional Tab autocomplete.
- `aria-live="polite"`; focus never trapped except inside autocomplete.
- Reduced motion: static cursor, instant output.
- Easter eggs/advanced autocomplete are optional, hidden from `help`, safe, localized, and never change routes or block the terminal.

## Consequences

Positive:

- Safe by construction: no arbitrary execution.
- Accessible and optional; essential info remains on pages.
- Consistent with canonical data.
- Bounded output preserves layout/performance.

Negative:

- Less "real" than a shell; some commands are simulated.
- Maintaining command output as data grows.
- Autocomplete/keyboard states add complexity.
- Hidden commands can be discovered and need safe wording.

Mitigations:

- Keep the registry small and tested.
- Bound output and sanitize text.
- Treat easter eggs as content, not behavior.
- Document that the terminal is a front-end simulation.

## Alternatives considered

1. **xterm.js + fake filesystem** — heavier, more complexity, no need.
2. **Server-side command execution** — forbidden/dangerous.
3. **Iframe sandbox** — unnecessary.
4. **No terminal** — violates the approved design.

## Follow-up

- Confirm which optional commands are in scope.
- Fix `cat resume.pdf` behavior.
- Add registry/parser tests.
- Owner approval.
