import { z } from 'zod';

export const localeSchema = z.enum(['en', 'es']);
export const localizedStringSchema = z.object({
  en: z.string().min(1),
  es: z.string().min(1),
});
export const localizedStringArraySchema = z.object({
  en: z.array(z.string().min(1)),
  es: z.array(z.string().min(1)),
});

const isoMonthSchema = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);

export const profileSchema = z.object({
  id: z.literal('profile'),
  legalName: z.string().min(1),
  displayName: z.string().min(1),
  familyName: z.string().min(1),
  alias: z.string().min(1),
  role: localizedStringSchema,
  currentRole: localizedStringSchema,
  headline: localizedStringSchema,
  summary: localizedStringSchema,
  location: z.object({
    city: z.string().min(1),
    country: z.string().min(1),
    countryCode: z.string().length(2),
  }),
  focus: localizedStringArraySchema,
  focusAreas: localizedStringArraySchema,
  interests: localizedStringArraySchema,
  environment: z.string().min(1),
  status: localizedStringSchema,
  about: localizedStringArraySchema,
  pullQuote: localizedStringSchema,
});

export const aboutCuriositySchema = z.object({
  id: z.string().min(1),
  title: localizedStringSchema,
  description: localizedStringSchema,
});

export const socialLinkSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  href: z.string().min(1),
  icon: z.enum(['github', 'linkedin', 'mail', 'globe']),
  visible: z.boolean(),
  approvedForResume: z.boolean(),
  approvedForReadme: z.boolean(),
});

export const technologyCategorySchema = z.object({
  id: z.enum([
    'languages',
    'frontend',
    'backend',
    'data',
    'mobile',
    'infrastructure',
    'design',
    'environment',
    'exploring',
  ]),
  label: localizedStringSchema,
  order: z.number().int().positive(),
  accentRule: z.enum(['solid', 'dashed']).optional(),
});

export const technologySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  categoryId: technologyCategorySchema.shape.id,
  assetKey: z.string().min(1).optional(),
  order: z.number().int().positive(),
  usedProfessionally: z.boolean(),
  visible: z.boolean(),
});

export const experienceSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(['professional', 'academic']),
  organization: z.string().min(1),
  role: localizedStringSchema,
  start: isoMonthSchema,
  end: isoMonthSchema.nullable(),
  location: z.object({ city: z.string().min(1), country: z.string().min(1) }),
  summary: localizedStringSchema,
  highlights: localizedStringArraySchema,
  technologyIds: z.array(z.string().min(1)),
  projectIds: z.array(z.string().min(1)),
  visibility: z.enum(['public', 'private']),
  confidentialityNote: localizedStringSchema.optional(),
  order: z.number().int().positive(),
});

export const educationSchema = z.object({
  id: z.string().min(1),
  institution: z.string().min(1),
  degree: localizedStringSchema,
  startYear: z.number().int().min(1900),
  endYear: z.number().int().min(1900),
  endExpected: z.boolean(),
  status: z.enum(['in-progress', 'completed']),
  location: z.object({ city: z.string().min(1), country: z.string().min(1) }).optional(),
  technologyIds: z.array(z.string().min(1)),
  visibility: z.enum(['public', 'private']),
  order: z.number().int().positive(),
});

export const serviceSchema = z.object({
  id: z.string().min(1),
  title: localizedStringSchema,
  summary: localizedStringSchema,
  deliverables: localizedStringArraySchema,
  goodFit: localizedStringArraySchema,
  order: z.number().int().positive(),
  visible: z.boolean(),
});

const projectMediaSchema = z.object({
  id: z.string().min(1),
  src: z.string().min(1),
  alt: localizedStringSchema,
  caption: localizedStringSchema.optional(),
  order: z.number().int().positive(),
  viewport: z.enum(['desktop', 'mobile']).optional(),
  feature: z.string().min(1).optional(),
  approved: z.boolean(),
});

const projectActionSchema = z.object({
  type: z.enum(['case-study', 'website', 'github', 'private-source', 'lab-entry']),
  href: z.string().min(1).optional(),
  label: localizedStringSchema,
  available: z.boolean(),
});

export const projectSchema = z.object({
  id: z.string().min(1),
  category: z.enum(['professional', 'personal', 'academic', 'open-source']),
  categoryLabel: localizedStringSchema,
  status: z.enum(['in-progress', 'exploring', 'completed', 'archived']),
  statusLabel: localizedStringSchema,
  visibility: z.enum(['public', 'private']),
  featured: z.boolean(),
  order: z.number().int().positive(),
  title: localizedStringSchema,
  summary: localizedStringSchema,
  stackNote: localizedStringSchema.optional(),
  cover: z.object({
    type: z.enum(['typographic', 'image', 'website', 'none']),
    word: z.string().min(1).optional(),
    note: localizedStringSchema.optional(),
    image: z.string().min(1).optional(),
    mediaId: z.string().min(1).optional(),
    imagePosition: z.string().min(1).optional(),
  }),
  technologyIds: z.array(z.string().min(1)),
  actions: z.array(projectActionSchema),
  experienceId: z.string().min(1).optional(),
  confidentialityNote: localizedStringSchema.optional(),
  caseStudyMedia: z.array(projectMediaSchema).optional(),
});

export const resumeConfigSchema = z.object({
  locale: localeSchema,
  includeProjects: z.boolean(),
  includeTechnologies: z.boolean(),
  includeEmail: z.boolean(),
  includePhone: z.boolean(),
  maxProjects: z.number().int().min(0),
  sectionOrder: z.array(z.enum(['summary', 'experience', 'education', 'skills', 'projects'])),
  fileName: z.string().min(1),
});

export const contactInputSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  inquiryType: z.enum(['employment', 'freelance', 'collaboration', 'general']),
  message: z.string().trim().min(10).max(5000),
  budget: z.string().trim().max(100).optional(),
  locale: localeSchema,
  turnstileToken: z.string().min(1).max(2048),
  company: z.string().max(0).optional(),
});

export const contactInquirySchema = z.object({
  id: z.uuid(),
  name: z.string().min(2).max(100),
  email: z.email().max(254),
  inquiryType: z.enum(['employment', 'freelance', 'collaboration', 'general']),
  message: z.string().min(10).max(5000),
  locale: localeSchema,
  source: z.literal('portfolio'),
  receivedAt: z.iso.datetime(),
});
