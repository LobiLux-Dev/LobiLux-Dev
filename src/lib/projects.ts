import type { Locale, ProjectAction, ProjectMedia, ProjectMeta } from '../data/types';
import { projectCategories, type ProjectFilter } from '../data/projects';

const filterIds = new Set<string>(projectCategories.map((category) => category.id));

export function isProjectFilter(value: string | null | undefined): value is ProjectFilter {
  return typeof value === 'string' && filterIds.has(value);
}

export function normalizeProjectFilter(value: string | null | undefined): ProjectFilter {
  return isProjectFilter(value) ? value : 'all';
}

export function filterProjects(
  projects: readonly ProjectMeta[],
  filter: ProjectFilter,
): ProjectMeta[] {
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  if (filter === 'all') return sorted;
  return sorted.filter((project) => project.category === filter);
}

export interface ProjectActionView {
  type: ProjectAction['type'];
  label: ProjectAction['label'];
  href?: string;
  external?: boolean;
}

export function getProjectActions(
  project: ProjectMeta,
  locale: Locale,
  publishedCaseStudies: readonly string[] = [],
): ProjectActionView[] {
  const actions: ProjectActionView[] = [];
  const caseStudyPublished = publishedCaseStudies.includes(project.id);

  for (const action of project.actions) {
    if (action.type === 'lab-entry') continue;

    if (action.type === 'case-study') {
      if (!caseStudyPublished) continue;
      actions.push({
        type: action.type,
        label: action.label,
        href: locale === 'en' ? `/projects/${project.id}` : `/es/projects/${project.id}`,
      });
      continue;
    }

    if (action.type === 'private-source') {
      actions.push({ type: action.type, label: action.label });
      continue;
    }

    if (action.available && action.href) {
      actions.push({
        type: action.type,
        label: action.label,
        href: action.href,
        external: action.href.startsWith('http'),
      });
    }
  }

  return actions;
}

export function projectHref(locale: Locale, slug: string): string {
  return locale === 'en' ? `/projects/${slug}` : `/es/projects/${slug}`;
}

export function shouldShowProjectFilters(projects: readonly ProjectMeta[]): boolean {
  const categories = new Set(projects.map((project) => project.category));
  return projects.length > 1 && categories.size > 1;
}

export function getApprovedProjectMedia(project: ProjectMeta): ProjectMedia[] {
  return [...(project.caseStudyMedia ?? [])]
    .filter((media) => media.approved)
    .sort((a, b) => a.order - b.order);
}

export function getProjectCoverMedia(project: ProjectMeta): ProjectMedia | undefined {
  if (!project.cover.mediaId) return undefined;
  return getApprovedProjectMedia(project).find((media) => media.id === project.cover.mediaId);
}

export interface CaseStudyEntryLike {
  id: string;
  data: { draft: boolean };
}

export function caseStudySlug(id: string): string {
  const parts = id.split('/');
  return parts.at(-1) ?? id;
}

export function selectPublishedCaseStudies<T extends CaseStudyEntryLike>(
  entries: readonly T[],
  locale: Locale,
): T[] {
  return entries.filter((entry) => entry.id.startsWith(`${locale}/`) && entry.data.draft === false);
}
