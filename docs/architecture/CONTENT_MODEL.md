# Content Model — LobiLux Portfolio

**Status:** Phase 03.2 core content routes implemented. Writing/Lab/Uses content remains Phase 03.3.
**Date:** 2026-12-06

## Phase 03.2.2 amendments

- DISAGS authorization is described as hybrid: RBAC, grouped PBAC policies and employee-level permission overrides.
- Authorization remains a backend responsibility; no external policy engine is implied.
- Quotation approval states are not published unless separately verified; the case study describes quotation preparation only.
- Editorial case-study sections use comments such as `// context` and `// technical_decisions` instead of decorative numbering.
- Services collaboration stages use connected markers instead of `01–05` labels.
- Approved media remains governed by the existing `ProjectMedia` model; no screenshots are published yet.

## Phase 03.2.1 amendments

- DISAGS ERP is the only publicly displayed project.
- The employer-authorized DISAGS case study is published in English and Spanish.
- `esp32-sensor-node` and `interface-experiments` were removed as demonstration records.
- `lobilux-portfolio` was removed from the canonical inventory to keep the public bundles and generated output limited to DISAGS.
- `ProjectMedia` supports approved screenshots with localized alt text/caption, order, viewport, feature association and approval status. No screenshots are published yet.
- The project catalog remains data-driven and supports future projects, filters and case studies without structural redesign.

## Phase 03.2 amendments

- `Profile` adds `focusAreas` and `environment`.
- About curiosity records are canonical in `src/data/about.ts`.
- Project filter categories are canonical in `src/data/projects.ts`.
- Project MDX frontmatter adds optional `scope`; `draft` remains the publication gate.
- Case-study routes are generated only from published locale entries.
- DISAGS case-study MDX is present as a draft pair and is not published.
- Catalog filtering uses category values from canonical data and a validated query parameter.
- No pricing, testimonial, metric, or employer-confidential fields were added.
- Production canonical URL confirmed: `https://lobilux.dev`; `www` redirects to the apex and HTTPS is mandatory.

This document defines the data contracts that keep the website, terminal, résumé PDFs, and GitHub README consistent.

Legend: **[Confirmed]**, **[Proposed]**, **[Open]**.

---

## 1. Principles

1. **One canonical record per fact.** A role, technology, project, service, or link exists once.
2. **Stable identifiers.** IDs are kebab-case, locale-independent, and never derived from display names.
3. **Localized fields are explicit.** Human-readable fields use `Localized<T>`; dates, IDs, URLs, and enums do not.
4. **Build-time validation.** Zod validates MDX frontmatter; a validation script checks TypeScript data references, locale parity, and placeholders.
5. **Provenance.** Every published record must be traceable to owner-confirmed information or an approved design page.
6. **No private data by default.** Confidential employer information, credentials, internal URLs, customer data, and unapproved contact details are excluded.
7. **Derive, do not duplicate.** Cards, terminal output, résumé sections, README sections, and metadata read from the same records.
8. **Draft is a state, not a suggestion.** Draft content is excluded from production builds.

---

## 2. Core types

```ts
export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export type Localized<T> = Record<Locale, T>;

export type Visibility = 'public' | 'private';
export type PublicationStatus = 'draft' | 'review' | 'published';

export type IsoMonth = `${number}-${number}`; // YYYY-MM
export type IsoDate = `${number}-${number}-${number}`; // YYYY-MM-DD
export type HttpsUrl = `https://${string}`;
```

### 2.1 Profile

```ts
export interface Profile {
  id: 'profile';
  legalName: string; // José Luis Sánchez Vázquez
  displayName: string; // José Luis
  familyName: string; // Sánchez Vázquez
  alias: string; // LobiLux
  role: Localized<string>; // Software Developer
  currentRole: Localized<string>; // Software Development Intern
  headline: Localized<string>; // I like knowing how things work...
  summary: Localized<string>; // hero support paragraph
  location: {
    city: string; // Aguascalientes
    country: string; // Mexico
    countryCode: string; // MX
  };
  availability: Localized<string>; // e.g. open to opportunities (owner-approved)
  focus: Localized<string[]>;
  interests: Localized<string[]>;
  approvedPublicEmail?: string; // omitted unless explicitly approved
}
```

**Confirmed values:**

- Legal name: José Luis Sánchez Vázquez.
- Alias: LobiLux.
- Role: Software Developer (homepage identity line).
- Current role: Software Development Intern at DISAGS.
- Education: Computer Systems Engineering, Universidad Politécnica de Aguascalientes, 2023–2027 (Expected), in progress.
- Previous education: Technical High School — Programming, CETIS No. 80, 2020–2023, completed.
- Location: Aguascalientes, Mexico (canonical data only; not shown in the About metadata panel).

**Open:** public email, phone, avatar/photograph, availability wording, exact hero summary approval for Spanish.

### 2.2 Social links

```ts
export interface SocialLink {
  id: string; // 'github' | 'linkedin' | 'email' | 'website'
  label: Localized<string>;
  href: string; // https: or /contact for email
  handle?: string;
  icon: 'github' | 'linkedin' | 'mail' | 'globe';
  visible: boolean;
  approvedForResume: boolean;
  approvedForReadme: boolean;
}
```

Rules:

- `github`: `https://github.com/LobiLux-Dev` **[Confirmed from repository]**.
- `linkedin`: `https://www.linkedin.com/in/luis-sanchez-vazquez/` **[Confirmed, Phase 03.1.1]**. The same canonical record feeds hero, footer, contact, terminal, résumé, and README generators.
- `email`: **Open** — existing README contains a personal address; site publication requires explicit approval. Default behavior: link to `/contact`, not `mailto:`.
- `website`: canonical site URL, **Open** until domain is confirmed.
- Twitter/X exists in the old README but is not part of the approved design; **Open**, do not add by default.

### 2.3 Technology catalog

```ts
export type TechnologyCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'data'
  | 'mobile'
  | 'infrastructure'
  | 'design'
  | 'environment'
  | 'exploring';

export interface TechnologyCategory {
  id: TechnologyCategoryId;
  label: Localized<string>;
  order: number;
  accentRule?: 'solid' | 'dashed';
}

export interface Technology {
  id: string; // 'typescript', 'sap-business-one'
  name: string; // display name, not localized
  categoryId: TechnologyCategoryId;
  iconMono?: string; // path under assets/tech, optional
  iconColor?: string; // path under assets/tech, optional
  url?: HttpsUrl; // official site, optional
  order: number;
  usedProfessionally: boolean; // factual, default false
  visible: boolean;
}
```

**Confirmed catalog** (from the approved design and owner brief):

| Category                      | IDs / names                                                       |
| ----------------------------- | ----------------------------------------------------------------- |
| Programming languages         | `typescript`, `javascript`, `python`, `java`, `go`, `rust`, `php` |
| Frontend                      | `react`, `angular`, `vite`, `apollo-client`                       |
| Backend                       | `nestjs`, `fastapi`, `flask`, `graphql`, `bun`, `prisma`          |
| Databases & caching           | `postgresql`, `mongodb`, `redis`, `sap-hana`                      |
| Mobile                        | `react-native`                                                    |
| Infrastructure & integrations | `docker`, `cloudflare`, `sap-business-one`                        |
| Design & prototyping          | `figma`, `pencil`                                                 |
| Development environment       | `arch-linux`, `zed`, `git`, `zsh`                                 |
| Currently exploring           | `esp32`, `embedded-systems`, `cybersecurity`, `game-development`  |

Rules:

- No proficiency scores, percentages, or star ratings.
- `usedProfessionally` is factual; do not mark every technology as professional.
- Missing marks (Zed, Pencil, SAP HANA) render typographically or reuse the SAP mark for SAP products, per design QA.
- `assets/tech/` contains mono and color variants for most marks. Preserve them; do not relicense.
- Asset provenance/licensing must be documented before publication (likely Simple Icons; verify).

### 2.4 Experience

```ts
export interface Experience {
  id: string; // 'disags-intern', 'upa-fullstack'
  kind: 'professional' | 'academic';
  organization: string;
  organizationUrl?: HttpsUrl; // only if approved
  role: Localized<string>;
  start: IsoMonth; // '2024-11'
  end: IsoMonth | null; // null = present
  location: {
    city: string;
    country: string;
  };
  summary: Localized<string>;
  highlights: Localized<string[]>;
  technologyIds: string[];
  projectIds: string[];
  visibility: Visibility;
  confidentialityNote?: Localized<string>;
  order: number;
}
```

**Confirmed records:**

```ts
{
  id: 'disags-intern',
  kind: 'professional',
  organization: 'DISAGS',
  role: { en: 'Software Development Intern', es: 'Practicante de Desarrollo de Software' },
  start: '2024-11',
  end: null,
  location: { city: 'Aguascalientes', country: 'Mexico' },
  summary: {
    en: 'Internal enterprise software: catalog, quotations, authorization, API and database architecture, SAP Business One integrations and workflow automation.',
    es: 'Software empresarial interno: catálogo, cotizaciones, autorización, arquitectura de API y base de datos, integraciones con SAP Business One y automatización de flujos.'
  },
  technologyIds: ['react', 'typescript', 'nestjs', 'graphql', 'postgresql', 'docker', 'sap-business-one'],
  projectIds: ['disags-erp'],
  visibility: 'public',
  confidentialityNote: { en: 'Internal / private. No source, screenshots or infrastructure details.', es: 'Interno / privado. Sin código, capturas ni detalles de infraestructura.' }
}

{
  id: 'upa-fullstack',
  kind: 'professional',
  organization: 'Universidad Politécnica de Aguascalientes',
  role: { en: 'Full-stack Developer', es: 'Desarrollador Full-stack' },
  start: '2024-08',
  end: '2024-11',
  location: { city: 'Aguascalientes', country: 'Mexico' },
  summary: {
    en: 'Full-stack development using modern web technologies and legacy PHP systems.',
    es: 'Desarrollo full-stack con tecnologías web modernas y sistemas PHP heredados.'
  },
  technologyIds: ['angular', 'nestjs', 'postgresql', 'php'],
  projectIds: [],
  visibility: 'public',
  order: 2
}
```

Rules:

- November 2024 is a transition month; do not double-count duration.
- Do not invent projects, metrics, or achievements for the university role.
- No hardcoded duration; derive from dates at build time if displayed.

### 2.5 Education

```ts
export interface Education {
  id: string; // 'upa-computer-systems'
  institution: string;
  degree: Localized<string>;
  startYear: number; // 2023
  endYear: number; // 2027
  endExpected: boolean; // true
  status: 'in-progress' | 'completed';
  location?: { city: string; country: string };
  technologyIds: string[];
  visibility: Visibility;
  order: number; // reverse-chronological display order
}
```

**Confirmed records:**

```ts
{
  id: 'upa-computer-systems',
  institution: 'Universidad Politécnica de Aguascalientes',
  degree: { en: 'Computer Systems Engineering', es: 'Ingeniería en Sistemas Computacionales' },
  startYear: 2023,
  endYear: 2027,
  endExpected: true,
  status: 'in-progress',
  location: { city: 'Aguascalientes', country: 'Mexico' },
  visibility: 'public',
  order: 1
}
```

```ts
{
  id: 'cetis-80-programming',
  institution: 'CETIS No. 80',
  degree: { en: 'Technical High School — Programming', es: 'Bachillerato tecnológico en Programación' },
  startYear: 2020,
  endYear: 2023,
  endExpected: false,
  status: 'completed',
  visibility: 'public',
  order: 2
}
```

No certifications, coursework, grades or languages studied are inferred.

### 2.6 Services

```ts
export interface Service {
  id: string; // 'full-stack-web-systems'
  title: Localized<string>;
  summary: Localized<string>;
  deliverables: Localized<string[]>;
  goodFit: Localized<string[]>;
  order: number;
  visible: boolean;
}
```

**Confirmed services (design-approved):**

1. Full-stack web systems.
2. Internal tools & business software.
3. APIs & integrations.
4. Workflow automation.

Copy is in `DESIGN_HANDOFF.md` §7. No pricing, timelines, client names, or guarantees.

### 2.7 Projects

Project metadata is shared across the homepage, projects index, terminal, résumé, and README. The long-form case-study body is localized MDX.

```ts
export type ProjectCategory = 'professional' | 'personal' | 'academic' | 'open-source';
export type ProjectStatus = 'in-progress' | 'exploring' | 'completed' | 'archived';
export type ProjectCover = 'typographic' | 'image' | 'website' | 'none';
export type ProjectActionType =
  'case-study' | 'website' | 'github' | 'private-source' | 'lab-entry';

export interface ProjectAction {
  type: ProjectActionType;
  href?: string; // required except private-source / lab-entry
  label: Localized<string>;
}

export interface ProjectMedia {
  id: string;
  src: string; // root-relative public asset or approved HTTPS URL
  alt: Localized<string>;
  caption?: Localized<string>;
  order: number;
  viewport?: 'desktop' | 'mobile';
  feature?: string;
  approved: boolean;
}

export interface ProjectMeta {
  id: string; // stable slug: 'disags-erp'
  category: ProjectCategory;
  categoryLabel: Localized<string>;
  status: ProjectStatus;
  statusLabel: Localized<string>;
  visibility: Visibility;
  featured: boolean;
  order: number;
  title: Localized<string>;
  summary: Localized<string>;
  cover: {
    type: ProjectCover;
    word?: string; // 'DISAGS', 'LL'
    note?: Localized<string>;
    image?: string; // approved local asset path
    mediaId?: string; // approved ProjectMedia id used as the background
    imagePosition?: string; // CSS background-position, e.g. 'center right'
  };
  technologyIds: string[];
  actions: ProjectAction[];
  experienceId?: string;
  confidentialityNote?: Localized<string>;
  caseStudyMedia?: ProjectMedia[];
}
```

**Confirmed projects (design-approved):**

| ID           | Title      | Category     | Status                 | Stack IDs                                                                | Actions                              |
| ------------ | ---------- | ------------ | ---------------------- | ------------------------------------------------------------------------ | ------------------------------------ |
| `disags-erp` | DISAGS ERP | professional | in-progress (internal) | react, typescript, nestjs, graphql, postgresql, docker, sap-business-one | published case study, private source |

Rules:

- `disags-erp`: employer-authorized high-level case study. Never publish internal URLs, source, credentials, customer data, pricing logic, proprietary business rules, infrastructure details, or unsanitized screenshots. Screenshots require explicit approval and a final confidentiality review.
- Project cover images use the existing `ProjectMedia` approval model. `cover.mediaId` must reference an `approved: true` item; otherwise the typographic cover is used. No unapproved image, placeholder or invented ERP screenshot may render.
- `assets/design-only/` contains abstract specimens only; it is never referenced by project data or the production build.
- Filter categories `academic` and `open-source` exist in the UI; initial data has no such projects, so the empty state is real.

### 2.8 Experiments (Lab)

```ts
export type ExperimentStatus = 'idea' | 'exploring' | 'paused' | 'completed';

export interface ExperimentMeta {
  id: string; // 'esp32-sensor-node'
  title: Localized<string>;
  summary: Localized<string>;
  status: ExperimentStatus;
  statusLabel: Localized<string>;
  technologyIds: string[];
  startedAt?: IsoMonth;
  hasDetail: boolean;
  order: number;
  visibility: Visibility;
}
```

Initial design entries:

- ESP32 sensor node — exploring.
- Interface lab — exploring.
- Game experiments — idea.
- Architecture notes — idea.

Rules:

- No fabricated results, benchmarks, or "tested" claims.
- Detail pages show hypothesis/objective/approach/tools/progress/results/lessons only when data exists; otherwise omit.
- The Lab is explicitly allowed to be unfinished.

### 2.9 Writing / articles

Article metadata is localized frontmatter because it is content-specific. The body is localized MDX.

```ts
export interface ArticleFrontmatter {
  title: string;
  description: string;
  publishedAt: IsoDate;
  updatedAt?: IsoDate;
  category: 'engineering' | 'embedded' | 'product';
  tags: string[];
  draft: boolean;
  featured?: boolean;
  readingTimeMinutes?: number; // optional override; prefer computed
  cover?: string; // approved asset only
}
```

Rules:

- No published articles at launch unless the owner supplies finished content.
- Drafts are excluded from production (`draft: true`).
- The design's article template is a template, not published content.
- Search/filter works with zero articles by showing an empty state.
- Reading time is computed from word count; do not invent it.

### 2.10 Résumé configuration

```ts
export interface ResumeConfig {
  locale: Locale;
  includeProjects: boolean;
  includeTechnologies: boolean;
  includeEmail: boolean;
  includePhone: boolean;
  maxProjects: number;
  sectionOrder: Array<'summary' | 'experience' | 'education' | 'skills' | 'projects'>;
  fileName: string; // 'Jose-Luis-Sanchez-Vazquez-Resume'
}
```

Defaults:

```ts
{
  locale: 'en',
  includeProjects: true,
  includeTechnologies: true,
  includeEmail: false,
  includePhone: false,
  maxProjects: 2,
  sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects'],
  fileName: 'Jose-Luis-Sanchez-Vazquez-Resume'
}
```

Open: whether ATS requires an email/phone; owner must approve any contact detail.

### 2.11 Site configuration

```ts
export interface SiteConfig {
  url: HttpsUrl; // https://lobilux.dev (confirmed production SITE_URL)
  name: 'LobiLux';
  defaultLocale: Locale;
  locales: Locale[];
  nav: NavItem[];
  footer: FooterGroup[];
  contact: {
    endpoint: '/api/contact';
    inquiryTypes: InquiryType[];
    turnstileAction: 'contact';
  };
}
```

**Open:** production URL/domain, Cloudflare account/worker name, social links, contact recipient, analytics (none by default).

### 2.12 UI strings

```ts
export type UIStrings = {
  'nav.about': string;
  'nav.projects': string;
  'nav.experience': string;
  'nav.services': string;
  'nav.more': string;
  'nav.contact': string;
  'nav.resume': string;
  'nav.language': string;
  'common.skipToContent': string;
  'common.loading': string;
  'common.error': string;
  'common.retry': string;
  'common.backHome': string;
  'projects.all': string;
  'projects.empty.title': string;
  'projects.empty.body': string;
  'terminal.help': string;
  'terminal.unknown': string;
  'contact.name': string;
  'contact.email': string;
  'contact.message': string;
  'contact.inquiryType': string;
  'contact.budget': string;
  'contact.submit': string;
  'contact.success': string;
  'contact.error': string;
  'contact.required': string;
  'contact.privacy': string;
  // ...
};

export type Dictionary = Record<Locale, Record<keyof UIStrings, string>>;
```

A TypeScript test enforces identical key sets and no empty values.

### 2.13 Contact inquiry and delivery

Contact submission handling is independent of delivery. Normalize every valid request to:

```ts
export type InquiryType = 'employment' | 'freelance' | 'collaboration' | 'general';

export interface ContactInquiry {
  id: string; // server-generated UUID
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  locale: Locale;
  source: 'portfolio';
  receivedAt: string; // server-generated ISO timestamp
}

export interface ContactDestination {
  deliver(inquiry: ContactInquiry): Promise<{
    delivered: boolean;
    reference?: string;
  }>;
}
```

Initial implementation:

- `EmailDestination` — sends to a fixed server-controlled recipient.
- Optional provider adapter, initially Resend via REST `fetch`.
- Visitor email is only `Reply-To`; `From` is server-controlled.
- No message persistence, no CRM, no queue, no webhook, no MCP server.
- Credentials/recipients are server-side only.
- Future CRM/AI/MCP delivery is an extension point. Multi-destination delivery will need explicit retry, idempotency, and failure-handling policies before implementation.

The production Worker is Phase 03.4, not 03.1. Phase 03.1 may define shared types/Zod schemas and tests without deploying the endpoint.

### 2.14 README terminal image

The profile README includes a generated terminal image:

- `assets/generated/fastfetch.svg` — primary, self-contained, deterministic.
- `assets/generated/fastfetch.png` — optional compatibility fallback.
- Derived from the same canonical profile data as the website terminal.
- Approved public information only; escape all inserted text.
- Preserve the Industrial Editorial terminal window, orange accent, and exact L artwork.
- No JavaScript, external fonts/resources, GitHub API, or dynamic statistics.
- `README.md` includes meaningful alt text.
- Regenerated when canonical profile data changes.
- Implemented in Phase 03.5, not Phase 03.1.

---

## 3. Content collections

### 3.1 Configuration

`src/content.config.ts`:

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const project = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: z.object({
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.mdx' }),
  schema: z.object({
    title: z.string().min(1).max(120),
    description: z.string().min(1).max(240),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    category: z.enum(['engineering', 'embedded', 'product']),
    tags: z.array(z.string().min(1).max(32)).max(8).default([]),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});

const lab = defineCollection({
  loader: glob({ base: './src/content/lab', pattern: '**/*.mdx' }),
  schema: z.object({
    draft: z.boolean().default(false),
  }),
});

export const collections = { project, writing, lab };
```

### 3.2 Localized entries

```text
src/content/
├── projects/
│   ├── en/disags-erp.mdx
│   └── es/disags-erp.mdx
├── writing/
│   ├── en/<slug>.mdx
│   └── es/<slug>.mdx
└── lab/
    ├── en/esp32-sensor-node.mdx
    └── es/esp32-sensor-node.mdx
```

- Entry ID = `en/disags-erp` or `es/disags-erp`.
- Locale = first path segment.
- Slug/translation key = basename.
- Routes use the basename for both locales.
- A build test enforces that every published record has both locales and no orphan MDX.

### 3.3 Page rendering

```ts
const entries = await getCollection(
  'projects',
  ({ id, data }) => id.startsWith(`${locale}/`) && !data.draft,
);

const body = await getEntry('projects', `${locale}/${projectId}`);
const { Content } = await render(body);
```

Project metadata comes from `src/data/projects.ts`; MDX supplies only the case-study body. Writing metadata comes from frontmatter; the body is the article.

### 3.4 MDX components

- `Callout` — note/warning/decision.
- `CodeBlock` — language, filename, copy button (CSS/JS enhancement).
- `Figure` — approved image with caption; no private screenshots.
- `DecisionTable` — accessible table, not layout.
- `ArchitectureDiagram` — semantic HTML/CSS boxes, responsive, no image-only content.

MDX content is trusted local content. Do not render untrusted MDX or raw HTML from users.

---

## 4. Derived outputs

| Output                | Reads from                                                                 | Must not                              |
| --------------------- | -------------------------------------------------------------------------- | ------------------------------------- |
| Homepage hero         | `profile`, `social`                                                        | duplicate copy in template            |
| Homepage projects     | `projects`, `technologies`                                                 | hardcode project order                |
| Homepage arsenal      | `technologies`, `categories`                                               | hardcode category lists               |
| Homepage timeline     | `experience`, `education`                                                  | hardcode duration                     |
| Services page         | `services`                                                                 | hardcode service copy                 |
| Terminal `whoami`     | `profile`, `education`                                                     | hardcode identity                     |
| Terminal `stack`      | `technologies`                                                             | hardcode stack strings                |
| Terminal `projects`   | `projects`                                                                 | claim repository links                |
| Contact page          | `site.contact`, `social`                                                   | hardcode inquiry types                |
| Contact inquiry       | validated request + server timestamp                                       | trust client timestamps/IDs           |
| Résumé print          | `resume`, `profile`, `experience`, `education`, `projects`, `technologies` | include private data                  |
| README generator      | `profile`, `experience`, `education`, `technologies`, `social`             | overwrite manual content              |
| README terminal image | `profile`, `experience`, `education`                                       | use external stats or unapproved data |
| SEO metadata          | `profile`, `site`, page record                                             | fabricate descriptions                |

---

## 5. Canonical inventory and provenance

| Record                     | Source               | Status               | Notes                               |
| -------------------------- | -------------------- | -------------------- | ----------------------------------- |
| Profile identity           | Owner brief + design | Confirmed            | José Luis Sánchez Vázquez / LobiLux |
| DISAGS internship          | Owner brief + design | Confirmed            | Nov 2024–Present; internal/private  |
| UPA full-stack role        | Owner brief + design | Confirmed            | Aug–Nov 2024; no invented projects  |
| UPA education              | Owner brief + design | Confirmed            | 2023–2027 expected, in progress     |
| CETIS education            | Owner brief          | Confirmed            | 2020–2023, completed                |
| Technology catalog         | Owner brief + design | Confirmed            | No proficiency scores               |
| Project catalog            | Design + owner brief | Confirmed            | One public project; statuses honest |
| Services                   | Design               | Design-approved      | No pricing/metrics                  |
| Social links               | Repository + design  | Confirmed            | GitHub and LinkedIn confirmed       |
| Writing                    | Design               | Placeholder/template | No published articles               |
| Lab entries                | Design               | Design-approved      | Exploring/idea; no results          |
| Résumé details             | Design + owner brief | Partial              | Email/phone open                    |
| Domain/contact recipient   | None                 | Open                 | Do not invent                       |
| Company website screenshot | None                 | Not provided         | Do not use                          |

---

## 6. Validation rules

`bun run validate:content` (proposed) checks:

### 6.1 Referential integrity

- All IDs unique within their collection.
- `experience.technologyIds` resolve.
- `project.technologyIds` resolve.
- `project.experienceId` resolves.
- `service` IDs unique.
- `social` IDs unique.
- `project.featured` count matches homepage selection if applicable.
- `resume.maxProjects` ≤ published project count.

### 6.2 Date integrity

- `start` ≤ `end` when `end` exists.
- `end` not in the future for completed roles.
- Education years consistent.
- No hardcoded duration strings.
- Transition month (Nov 2024) not double-counted.

### 6.3 Locale parity

- Every dictionary key exists in both `en` and `es`.
- No empty translations.
- Every published project/experiment/article has both locale MDX files.
- No MDX file without a metadata record.
- No route slug differs between locales.
- `hreflang` pairs resolve.

### 6.4 Publication safety

- No `draft: true` entries in production build.
- No `TODO`, `TBD`, `Lorem`, `example.com`, `localhost`, or placeholder tokens in public content.
- No `password`, `secret`, `token`, `api_key`, or internal URL patterns in content.
- No `DISAGS` confidential terms (customer names, credentials, internal hostnames).
- No unapproved contact details.
- No fabricated metrics (`%`, `x faster`, `users`, `downloads`) unless sourced.

### 6.5 URL integrity

- All `https:` links valid.
- All internal links resolve to a known route.
- Dynamic links use canonical slugs.
- `mailto:` only if `approvedPublicEmail` exists.
- No `javascript:` URLs.

### 6.6 Accessibility/content

- Every project has a title and summary.
- Every image has alt text; decorative images are marked.
- No heading level skips in MDX (checked in E2E or lint).
- Code blocks have language labels.
- Tables have headers.

---

## 7. Content lifecycle

```text
Owner provides fact
  ▼
Add to data module or MDX (draft)
  ▼
Run validate:content + tests
  ▼
Owner reviews English/Spanish copy
  ▼
Set published / remove draft
  ▼
Build generates pages, terminal output, résumé, README
```

Rules:

- Only the owner approves publication of personal, professional, or client information.
- Employer-related content requires employer approval where applicable.
- Drafts can exist in the repository; production builds must exclude them.
- The design's placeholder copy is not automatically production copy.

---

## 8. Example records

### 8.1 Project metadata

```ts
export const projects: ProjectMeta[] = [
  {
    id: 'disags-erp',
    category: 'professional',
    categoryLabel: { en: 'Professional', es: 'Profesional' },
    status: 'in-progress',
    statusLabel: { en: 'Internal', es: 'Interno' },
    visibility: 'public',
    featured: true,
    order: 1,
    title: { en: 'DISAGS ERP', es: 'DISAGS ERP' },
    summary: {
      en: 'An internal enterprise platform for a pharmaceutical distributor.',
      es: 'Una plataforma empresarial interna para una distribuidora farmacéutica.',
    },
    cover: {
      type: 'typographic',
      word: 'DISAGS',
      note: { en: 'Enterprise platform', es: 'Plataforma empresarial' },
    },
    technologyIds: [
      'react',
      'typescript',
      'nestjs',
      'graphql',
      'postgresql',
      'docker',
      'sap-business-one',
    ],
    actions: [
      {
        type: 'case-study',
        label: { en: 'Case study', es: 'Caso de estudio' },
        available: true,
      },
      {
        type: 'private-source',
        label: { en: 'Private source', es: 'Código privado' },
        available: true,
      },
    ],
    experienceId: 'disags-intern',
    confidentialityNote: {
      en: 'Internal / private. Source, credentials and sensitive business logic are not public.',
      es: 'Interno / privado. El código, las credenciales y la lógica de negocio sensible no son públicos.',
    },
  },
];
```

### 8.2 Technology

```ts
{
  id: 'typescript',
  name: 'TypeScript',
  categoryId: 'languages',
  iconMono: 'assets/tech/typescript-mono.svg',
  iconColor: 'assets/tech/typescript-color.svg',
  url: 'https://www.typescriptlang.org/',
  order: 1,
  usedProfessionally: true,
  visible: true
}
```

### 8.3 Article frontmatter

```md
---
title: 'Designing type-safe GraphQL boundaries'
description: 'Where the schema ends and the domain begins.'
publishedAt: 2026-12-05
category: engineering
tags: ['graphql', 'typescript', 'architecture']
draft: true
featured: false
---
```

This example is a **draft template**, not published content.

---

## 9. Open content decisions

1. Public email/phone for site and résumé.
2. LinkedIn URL and whether to include Twitter/X.
3. Exact Spanish translations and tone; owner review required.
4. Whether to publish the DISAGS case study and its high-level architecture diagram.
5. Whether to publish the four Lab entries at launch or show an empty Lab.
6. Résumé project/technology inclusion and file naming.
7. Availability wording ("open to opportunities", "available for freelance") — do not invent.
8. Whether to include an avatar/photograph (design currently has none).
9. Production domain and canonical URL.
10. Asset provenance/licensing for technology marks.
11. Whether to add a privacy notice for contact data.
