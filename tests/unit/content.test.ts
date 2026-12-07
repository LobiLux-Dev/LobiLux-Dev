import { describe, expect, it } from 'vitest';
import { validateContent } from '../../src/lib/validation/content';
import { projects } from '../../src/data/projects';
import { technologies } from '../../src/data/technologies';
import { experiences } from '../../src/data/experience';
import { socialLinks } from '../../src/data/social';
import { aboutCuriosity } from '../../src/data/about';
import { ui } from '../../src/i18n/ui';

describe('canonical content', () => {
  it('passes build-time validation', () => {
    const result = validateContent();
    expect(result.errors).toEqual([]);
    expect(result.ok).toBe(true);
  });

  it('has unique technology, project and about identifiers', () => {
    expect(new Set(technologies.map((technology) => technology.id)).size).toBe(technologies.length);
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);
    expect(new Set(aboutCuriosity.map((item) => item.id)).size).toBe(aboutCuriosity.length);
  });

  it('publishes exactly one project and removes demo records', () => {
    expect(projects).toHaveLength(1);
    expect(projects[0]?.id).toBe('disags-erp');
    expect(projects[0]?.visibility).toBe('public');
    expect(projects.map((project) => project.id)).not.toContain('esp32-sensor-node');
    expect(projects.map((project) => project.id)).not.toContain('interface-experiments');
    expect(projects.map((project) => project.id)).not.toContain('lobilux-portfolio');
  });

  it('resolves every project technology reference', () => {
    const ids = new Set(technologies.map((technology) => technology.id));
    for (const project of projects) {
      for (const id of project.technologyIds) expect(ids.has(id)).toBe(true);
    }
  });

  it('resolves every experience technology and project reference', () => {
    const techIds = new Set(technologies.map((technology) => technology.id));
    const projectIds = new Set(projects.map((project) => project.id));
    for (const experience of experiences) {
      for (const id of experience.technologyIds) expect(techIds.has(id)).toBe(true);
      for (const id of experience.projectIds) expect(projectIds.has(id)).toBe(true);
    }
  });

  it('keeps English and Spanish UI dictionaries complete', () => {
    expect(Object.keys(ui.en).sort()).toEqual(Object.keys(ui.es).sort());
    for (const value of Object.values(ui.en)) expect(value.trim().length).toBeGreaterThan(0);
    for (const value of Object.values(ui.es)) expect(value.trim().length).toBeGreaterThan(0);
  });

  it('includes the confirmed LinkedIn profile exactly once as canonical data', () => {
    const linkedin = socialLinks.filter((link) => link.id === 'linkedin');
    expect(linkedin).toHaveLength(1);
    expect(linkedin[0]?.href).toBe('https://www.linkedin.com/in/luis-sanchez-vazquez/');
    expect(linkedin[0]?.approvedForResume).toBe(true);
    expect(linkedin[0]?.approvedForReadme).toBe(true);
  });

  it('does not contain placeholder public content', () => {
    const serialized = JSON.stringify({ projects, technologies, experiences, ui });
    expect(serialized).not.toMatch(/example\.com|localhost|replace-me|Lorem ipsum|TODO/);
  });
});
