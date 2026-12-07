import type { ProjectMeta } from './types';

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

export const projectCategories = [
  { id: 'all', label: { en: 'All', es: 'Todos' } },
  { id: 'professional', label: { en: 'Professional', es: 'Profesional' } },
  { id: 'personal', label: { en: 'Personal', es: 'Personal' } },
  { id: 'academic', label: { en: 'Academic', es: 'Académico' } },
  { id: 'open-source', label: { en: 'Open source', es: 'Código abierto' } },
] as const;

export type ProjectFilter = (typeof projectCategories)[number]['id'];

export function getProjectById(id: string): ProjectMeta | undefined {
  return projects.find((project) => project.id === id);
}
