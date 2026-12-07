import { aboutCuriosity } from '../../data/about';
import { education, experiences } from '../../data/experience';
import { profile } from '../../data/profile';
import { projects, projectCategories } from '../../data/projects';
import { resumeConfig } from '../../data/resume';
import {
  aboutCuriositySchema,
  educationSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  resumeConfigSchema,
  serviceSchema,
  socialLinkSchema,
  technologyCategorySchema,
  technologySchema,
} from '../../data/schemas';
import { services } from '../../data/services';
import { socialLinks } from '../../data/social';
import { technologies, technologyCategories } from '../../data/technologies';
import { ui } from '../../i18n/ui';

export interface ContentValidationResult {
  ok: boolean;
  errors: string[];
  warnings: string[];
}

const forbiddenPublicTokens = [
  'TODO',
  'TBD',
  'Lorem ipsum',
  'example.com',
  'localhost',
  'replace-me',
  'javascript:',
];

function uniqueIds(items: Array<{ id: string }>, label: string, errors: string[]): void {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item.id)) errors.push(`${label}: duplicate id "${item.id}"`);
    seen.add(item.id);
  }
}

function checkInternalHref(href: string, label: string, errors: string[]): void {
  if (href.startsWith('#')) return;
  if (href.startsWith('/')) {
    if (href.startsWith('//')) errors.push(`${label}: protocol-relative URL is not allowed`);
    return;
  }
  if (/^https:\/\//.test(href) || /^mailto:[^@\s]+@[^@\s]+$/.test(href)) return;
  errors.push(`${label}: unsupported or unsafe href "${href}"`);
}

export function validateContent(): ContentValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  try {
    profileSchema.parse(profile);
  } catch {
    errors.push('profile: schema validation failed');
  }

  for (const [label, items, schema] of [
    ['aboutCuriosity', aboutCuriosity, aboutCuriositySchema],
    ['socialLinks', socialLinks, socialLinkSchema],
    ['technologyCategories', technologyCategories, technologyCategorySchema],
    ['technologies', technologies, technologySchema],
    ['experiences', experiences, experienceSchema],
    ['education', education, educationSchema],
    ['services', services, serviceSchema],
    ['projects', projects, projectSchema],
    ['resumeConfig', [resumeConfig], resumeConfigSchema],
  ] as const) {
    for (const item of items) {
      const result = schema.safeParse(item);
      if (!result.success) {
        errors.push(`${label}: invalid record "${'id' in item ? item.id : label}"`);
      }
    }
  }

  uniqueIds(aboutCuriosity, 'aboutCuriosity', errors);
  uniqueIds(socialLinks, 'socialLinks', errors);
  uniqueIds(technologyCategories, 'technologyCategories', errors);
  uniqueIds(technologies, 'technologies', errors);
  uniqueIds(experiences, 'experiences', errors);
  uniqueIds(education, 'education', errors);
  uniqueIds(services, 'services', errors);
  uniqueIds(projects, 'projects', errors);
  uniqueIds(
    projectCategories.filter((category) => category.id !== 'all'),
    'projectCategories',
    errors,
  );

  const categoryIds = new Set(technologyCategories.map((category) => category.id));
  const projectCategoryIds = new Set(
    projectCategories.filter((category) => category.id !== 'all').map((category) => category.id),
  );
  const technologyIds = new Set(technologies.map((technology) => technology.id));
  const projectIds = new Set(projects.map((project) => project.id));
  const experienceIds = new Set(experiences.map((experience) => experience.id));

  for (const technology of technologies) {
    if (!categoryIds.has(technology.categoryId)) {
      errors.push(
        `technologies: "${technology.id}" has unknown category "${technology.categoryId}"`,
      );
    }
  }

  for (const experience of experiences) {
    for (const technologyId of experience.technologyIds) {
      if (!technologyIds.has(technologyId)) {
        errors.push(
          `experiences: "${experience.id}" references unknown technology "${technologyId}"`,
        );
      }
    }
    for (const projectId of experience.projectIds) {
      if (!projectIds.has(projectId)) {
        errors.push(`experiences: "${experience.id}" references unknown project "${projectId}"`);
      }
    }
    if (experience.end && experience.start > experience.end) {
      errors.push(`experiences: "${experience.id}" starts after it ends`);
    }
  }

  for (const project of projects) {
    if (!projectCategoryIds.has(project.category)) {
      errors.push(`projects: "${project.id}" has unknown category "${project.category}"`);
    }
    for (const technologyId of project.technologyIds) {
      if (!technologyIds.has(technologyId)) {
        errors.push(`projects: "${project.id}" references unknown technology "${technologyId}"`);
      }
    }
    if (project.experienceId && !experienceIds.has(project.experienceId)) {
      errors.push(
        `projects: "${project.id}" references unknown experience "${project.experienceId}"`,
      );
    }
    for (const action of project.actions) {
      if (action.href) checkInternalHref(action.href, `projects:${project.id}`, errors);
      // Case-study hrefs are derived from published MDX entries at build time.
      if (
        action.available &&
        action.type !== 'private-source' &&
        action.type !== 'case-study' &&
        !action.href
      ) {
        warnings.push(
          `projects: "${project.id}" has available action "${action.type}" without an href`,
        );
      }
    }

    const mediaIds = new Set<string>();
    for (const media of project.caseStudyMedia ?? []) {
      if (mediaIds.has(media.id)) {
        errors.push(`projects: "${project.id}" has duplicate media id "${media.id}"`);
      }
      mediaIds.add(media.id);
      checkInternalHref(media.src, `projects:${project.id}:media:${media.id}`, errors);
    }
  }

  for (const social of socialLinks) {
    checkInternalHref(social.href, `socialLinks:${social.id}`, errors);
  }

  for (const dictionary of Object.values(ui)) {
    for (const [key, value] of Object.entries(dictionary)) {
      if (!value.trim()) errors.push(`i18n: empty value for "${key}"`);
    }
  }

  const resumeProjectCount = projects.filter(
    (project) => project.visibility === 'public' && project.featured,
  ).length;
  if (resumeConfig.maxProjects > resumeProjectCount) {
    warnings.push('resumeConfig: maxProjects exceeds the number of featured public projects');
  }

  const publicContent = JSON.stringify({
    profile,
    aboutCuriosity,
    socialLinks,
    technologies,
    technologyCategories,
    experiences,
    education,
    services,
    projects,
    resumeConfig,
  });
  for (const token of forbiddenPublicTokens) {
    if (publicContent.includes(token)) {
      errors.push(`content: forbidden public token "${token}"`);
    }
  }

  if (!socialLinks.some((link) => link.id === 'github' && link.visible)) {
    warnings.push('socialLinks: no visible GitHub link');
  }

  return { ok: errors.length === 0, errors, warnings };
}
