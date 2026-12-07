import { describe, expect, it } from 'vitest';
import type { ProjectCategory, ProjectMeta } from '../../src/data/types';
import {
  caseStudySlug,
  filterProjects,
  getApprovedProjectMedia,
  getProjectActions,
  getProjectCoverMedia,
  isProjectFilter,
  normalizeProjectFilter,
  projectHref,
  selectPublishedCaseStudies,
  shouldShowProjectFilters,
} from '../../src/lib/projects';

function project(
  id: string,
  category: ProjectCategory,
  order: number,
  actions: ProjectMeta['actions'] = [],
): ProjectMeta {
  return {
    id,
    category,
    categoryLabel: { en: category, es: category },
    status: 'in-progress',
    statusLabel: { en: 'In progress', es: 'En progreso' },
    visibility: 'public',
    featured: false,
    order,
    title: { en: id, es: id },
    summary: { en: 'Summary', es: 'Resumen' },
    cover: { type: 'typographic', word: id },
    technologyIds: [],
    actions,
  };
}

describe('project catalog helpers', () => {
  it('normalizes filter parameters safely', () => {
    expect(normalizeProjectFilter('professional')).toBe('professional');
    expect(normalizeProjectFilter('unknown')).toBe('all');
    expect(normalizeProjectFilter(null)).toBe('all');
    expect(isProjectFilter('open-source')).toBe(true);
    expect(isProjectFilter('invalid')).toBe(false);
  });

  it.each([1, 4, 8, 12, 20])('filters a fixture of %i projects', (count) => {
    const categories: ProjectCategory[] = ['professional', 'personal', 'academic', 'open-source'];
    const fixtures = Array.from({ length: count }, (_, index) =>
      project(`project-${index}`, categories[index % categories.length]!, index + 1),
    );

    const all = filterProjects(fixtures, 'all');
    expect(all).toHaveLength(count);
    expect(all.map((item) => item.order)).toEqual(
      [...all.map((item) => item.order)].sort((a, b) => a - b),
    );

    for (const category of categories) {
      const filtered = filterProjects(fixtures, category);
      expect(filtered.every((item) => item.category === category)).toBe(true);
      expect(filtered).toHaveLength(fixtures.filter((item) => item.category === category).length);
    }
  });

  it('returns an honest empty result for a category with no projects', () => {
    const fixtures = [project('one', 'professional', 1), project('two', 'personal', 2)];
    expect(filterProjects(fixtures, 'academic')).toEqual([]);
  });

  it('shows filters only when multiple categories are meaningful', () => {
    expect(shouldShowProjectFilters([project('one', 'professional', 1)])).toBe(false);
    expect(
      shouldShowProjectFilters([
        project('one', 'professional', 1),
        project('two', 'professional', 2),
      ]),
    ).toBe(false);
    expect(
      shouldShowProjectFilters([project('one', 'professional', 1), project('two', 'personal', 2)]),
    ).toBe(true);
    expect(
      shouldShowProjectFilters(
        Array.from({ length: 20 }, (_, index) =>
          project(`project-${index}`, index % 2 === 0 ? 'professional' : 'personal', index + 1),
        ),
      ),
    ).toBe(true);
  });

  it('keeps private-source labels and omits unavailable lab entries', () => {
    const fixtures = [
      project('disags', 'professional', 1, [
        {
          type: 'private-source',
          label: { en: 'Private source', es: 'Código privado' },
          available: true,
        },
        { type: 'lab-entry', label: { en: 'Lab entry', es: 'Laboratorio' }, available: false },
      ]),
    ];

    const actions = getProjectActions(fixtures[0]!, 'en');
    expect(actions).toHaveLength(1);
    expect(actions[0]?.type).toBe('private-source');
    expect(actions[0]?.href).toBeUndefined();
  });

  it('publishes case-study actions only when the case study is published', () => {
    const fixtures = [
      project('disags', 'professional', 1, [
        {
          type: 'case-study',
          label: { en: 'Case study', es: 'Caso de estudio' },
          available: false,
        },
      ]),
    ];

    expect(getProjectActions(fixtures[0]!, 'en')).toEqual([]);
    const published = getProjectActions(fixtures[0]!, 'en', ['disags']);
    expect(published).toHaveLength(1);
    expect(published[0]?.href).toBe('/projects/disags');
    expect(getProjectActions(fixtures[0]!, 'es', ['disags'])[0]?.href).toBe('/es/projects/disags');
  });

  it('marks external website and repository links as external', () => {
    const fixtures = [
      project('portfolio', 'personal', 1, [
        {
          type: 'website',
          href: 'https://example.org',
          label: { en: 'Website', es: 'Sitio web' },
          available: true,
        },
      ]),
    ];

    const actions = getProjectActions(fixtures[0]!, 'en');
    expect(actions[0]?.external).toBe(true);
    expect(projectHref('es', 'portfolio')).toBe('/es/projects/portfolio');
  });

  it('returns only approved media in display order', () => {
    const fixture = project('disags', 'professional', 1);
    fixture.caseStudyMedia = [
      {
        id: 'approved-second',
        src: '/images/disags/second.png',
        alt: { en: 'Second', es: 'Segunda' },
        order: 2,
        approved: true,
      },
      {
        id: 'unapproved',
        src: '/images/disags/unapproved.png',
        alt: { en: 'Unapproved', es: 'No aprobada' },
        order: 1,
        approved: false,
      },
      {
        id: 'approved-first',
        src: '/images/disags/first.png',
        alt: { en: 'First', es: 'Primera' },
        order: 1,
        approved: true,
      },
    ];

    expect(getApprovedProjectMedia(fixture).map((media) => media.id)).toEqual([
      'approved-first',
      'approved-second',
    ]);
  });

  it('uses only approved cover media and falls back when unapproved', () => {
    const fixture = project('disags', 'professional', 1);
    fixture.caseStudyMedia = [
      {
        id: 'cover',
        src: '/images/disags/cover.webp',
        alt: { en: 'Catalog', es: 'Catálogo' },
        order: 1,
        approved: true,
      },
    ];
    fixture.cover.mediaId = 'cover';
    expect(getProjectCoverMedia(fixture)?.src).toBe('/images/disags/cover.webp');

    fixture.caseStudyMedia[0]!.approved = false;
    expect(getProjectCoverMedia(fixture)).toBeUndefined();

    fixture.caseStudyMedia[0]!.approved = true;
    fixture.cover.mediaId = 'missing';
    expect(getProjectCoverMedia(fixture)).toBeUndefined();
  });

  it('selects only published case studies for the active locale', () => {
    const entries = [
      { id: 'en/published', data: { draft: false } },
      { id: 'en/draft', data: { draft: true } },
      { id: 'es/published', data: { draft: false } },
      { id: 'es/draft', data: { draft: true } },
    ];

    expect(
      selectPublishedCaseStudies(entries, 'en').map((entry) => caseStudySlug(entry.id)),
    ).toEqual(['published']);
    expect(
      selectPublishedCaseStudies(entries, 'es').map((entry) => caseStudySlug(entry.id)),
    ).toEqual(['published']);
  });
});
