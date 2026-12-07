export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export type Localized<T> = Record<Locale, T>;

export type IsoMonth = `${number}-${number}`;
export type HttpsUrl = `https://${string}`;

export type InquiryType = 'employment' | 'freelance' | 'collaboration' | 'general';

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  inquiryType: InquiryType;
  message: string;
  locale: Locale;
  source: 'portfolio';
  receivedAt: string;
}

export interface ContactDestination {
  deliver(inquiry: ContactInquiry): Promise<{
    delivered: boolean;
    reference?: string;
  }>;
}

export interface Profile {
  id: 'profile';
  legalName: string;
  displayName: string;
  familyName: string;
  alias: string;
  role: Localized<string>;
  currentRole: Localized<string>;
  headline: Localized<string>;
  summary: Localized<string>;
  location: {
    city: string;
    country: string;
    countryCode: string;
  };
  focus: Localized<string[]>;
  focusAreas: Localized<string[]>;
  interests: Localized<string[]>;
  environment: string;
  status: Localized<string>;
  about: Localized<string[]>;
  pullQuote: Localized<string>;
}

export interface AboutCuriosity {
  id: string;
  title: Localized<string>;
  description: Localized<string>;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail' | 'globe';
  visible: boolean;
  approvedForResume: boolean;
  approvedForReadme: boolean;
}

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
  id: string;
  name: string;
  categoryId: TechnologyCategoryId;
  assetKey?: string;
  order: number;
  usedProfessionally: boolean;
  visible: boolean;
}

export interface Experience {
  id: string;
  kind: 'professional' | 'academic';
  organization: string;
  role: Localized<string>;
  start: IsoMonth;
  end: IsoMonth | null;
  location: {
    city: string;
    country: string;
  };
  summary: Localized<string>;
  highlights: Localized<string[]>;
  technologyIds: string[];
  projectIds: string[];
  visibility: 'public' | 'private';
  confidentialityNote?: Localized<string>;
  order: number;
}

export interface Education {
  id: string;
  institution: string;
  degree: Localized<string>;
  startYear: number;
  endYear: number;
  endExpected: boolean;
  status: 'in-progress' | 'completed';
  location?: {
    city: string;
    country: string;
  };
  technologyIds: string[];
  visibility: 'public' | 'private';
  order: number;
}

export interface Service {
  id: string;
  title: Localized<string>;
  summary: Localized<string>;
  deliverables: Localized<string[]>;
  goodFit: Localized<string[]>;
  order: number;
  visible: boolean;
}

export type ProjectCategory = 'professional' | 'personal' | 'academic' | 'open-source';
export type ProjectStatus = 'in-progress' | 'exploring' | 'completed' | 'archived';
export type ProjectActionType =
  'case-study' | 'website' | 'github' | 'private-source' | 'lab-entry';

export interface ProjectAction {
  type: ProjectActionType;
  href?: string;
  label: Localized<string>;
  available: boolean;
}

export interface ProjectMedia {
  id: string;
  src: string;
  alt: Localized<string>;
  caption?: Localized<string>;
  order: number;
  viewport?: 'desktop' | 'mobile';
  feature?: string;
  approved: boolean;
}

export interface ProjectMeta {
  id: string;
  category: ProjectCategory;
  categoryLabel: Localized<string>;
  status: ProjectStatus;
  statusLabel: Localized<string>;
  visibility: 'public' | 'private';
  featured: boolean;
  order: number;
  title: Localized<string>;
  summary: Localized<string>;
  stackNote?: Localized<string>;
  cover: {
    type: 'typographic' | 'image' | 'website' | 'none';
    word?: string;
    note?: Localized<string>;
    image?: string;
    mediaId?: string;
    imagePosition?: string;
  };
  technologyIds: string[];
  actions: ProjectAction[];
  experienceId?: string;
  confidentialityNote?: Localized<string>;
  caseStudyMedia?: ProjectMedia[];
}

export interface ResumeConfig {
  locale: Locale;
  includeProjects: boolean;
  includeTechnologies: boolean;
  includeEmail: boolean;
  includePhone: boolean;
  maxProjects: number;
  sectionOrder: Array<'summary' | 'experience' | 'education' | 'skills' | 'projects'>;
  fileName: string;
}

export interface SiteContactConfig {
  endpoint: '/api/contact';
  inquiryTypes: InquiryType[];
  turnstileAction: 'contact';
}
