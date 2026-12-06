# Architecture Decision Records

One decision per file. Status values:

- **Proposed** — recommended by architecture, pending owner approval.
- **Accepted** — owner-approved; implementation may proceed.
- **Superseded** — replaced by another ADR.
- **Rejected** — considered and not chosen.

Phase 03.0 records decisions as **Proposed** unless the requirement is already explicit.

| ADR                                                 | Title                                        | Status                           |
| --------------------------------------------------- | -------------------------------------------- | -------------------------------- |
| [0001](./0001-astro-react-islands.md)               | Astro with React islands                     | Proposed                         |
| [0002](./0002-static-first-architecture.md)         | Static-first architecture                    | Proposed (requirements explicit) |
| [0003](./0003-local-mdx-and-typescript-content.md)  | Local MDX and TypeScript content             | Proposed                         |
| [0004](./0004-english-spanish-localization.md)      | English and Spanish localization             | Proposed (requirements explicit) |
| [0005](./0005-cloudflare-workers-static-assets.md)  | Cloudflare Workers with Static Assets        | Proposed                         |
| [0006](./0006-contact-worker.md)                    | Contact Worker, Turnstile, email abstraction | Proposed (requirements explicit) |
| [0007](./0007-build-time-pdf-generation.md)         | Build-time PDF generation                    | Proposed (requirements explicit) |
| [0008](./0008-github-readme-generation.md)          | GitHub README generation                     | Proposed (requirements explicit) |
| [0009](./0009-public-repository-licensing.md)       | Public repository licensing boundaries       | Proposed                         |
| [0010](./0010-terminal-allowlist.md)                | Terminal allowlist interpreter               | Proposed (requirements explicit) |
| [0011](./0011-styling-and-design-tokens.md)         | Tailwind CSS + native CSS tokens             | Proposed                         |
| [0012](./0012-testing-and-quality-gates.md)         | Testing and quality gates                    | Proposed                         |
| [0013](./0013-bidirectional-pencil-mcp-workflow.md) | Bidirectional Pencil MCP workflow            | Accepted                         |

## Conventions

- ADRs are immutable after acceptance except for status and a short addendum.
- Superseding decisions get a new ADR.
- Owner decisions are recorded explicitly; do not present a proposal as approved.
- Every ADR names its consequences and the alternatives considered.
