import type { Education, Experience } from './types';

export const experiences: Experience[] = [
  {
    id: 'disags-intern',
    kind: 'professional',
    organization: 'DISAGS',
    role: {
      en: 'Software Development Intern',
      es: 'Practicante de Desarrollo de Software',
    },
    start: '2024-11',
    end: null,
    location: {
      city: 'Aguascalientes',
      country: 'Mexico',
    },
    summary: {
      en: 'Internal enterprise software: catalog, quotations, authorization, API and database architecture, SAP Business One integrations and workflow automation.',
      es: 'Software empresarial interno: catálogo, cotizaciones, autorización, arquitectura de API y base de datos, integraciones con SAP Business One y automatización de flujos.',
    },
    highlights: {
      en: [
        'Catalog and quotation workflows, from interface to persistence.',
        'Typed API boundaries and role-aware access control.',
        'SAP Business One integration work at a high level.',
      ],
      es: [
        'Flujos de catálogo y cotizaciones, desde la interfaz hasta la persistencia.',
        'Límites de API tipados y control de acceso por roles.',
        'Trabajo de integración con SAP Business One a alto nivel.',
      ],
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
    projectIds: ['disags-erp'],
    visibility: 'public',
    confidentialityNote: {
      en: 'Internal / private. No source, screenshots or infrastructure details.',
      es: 'Interno / privado. Sin código, capturas ni detalles de infraestructura.',
    },
    order: 1,
  },
  {
    id: 'upa-fullstack',
    kind: 'professional',
    organization: 'Universidad Politécnica de Aguascalientes',
    role: {
      en: 'Full-stack Developer',
      es: 'Desarrollador Full-stack',
    },
    start: '2024-08',
    end: '2024-11',
    location: {
      city: 'Aguascalientes',
      country: 'Mexico',
    },
    summary: {
      en: 'Full-stack development using modern web technologies and legacy PHP systems.',
      es: 'Desarrollo full-stack con tecnologías web modernas y sistemas PHP heredados.',
    },
    highlights: {
      en: [],
      es: [],
    },
    technologyIds: ['angular', 'nestjs', 'postgresql', 'php'],
    projectIds: [],
    visibility: 'public',
    order: 2,
  },
];

export const education: Education[] = [
  {
    id: 'upa-computer-systems',
    institution: 'Universidad Politécnica de Aguascalientes',
    degree: {
      en: 'Computer Systems Engineering',
      es: 'Ingeniería en Sistemas Computacionales',
    },
    startYear: 2023,
    endYear: 2027,
    endExpected: true,
    status: 'in-progress',
    location: {
      city: 'Aguascalientes',
      country: 'Mexico',
    },
    technologyIds: [],
    visibility: 'public',
    order: 1,
  },
  {
    id: 'cetis-80-programming',
    institution: 'CETIS No. 80',
    degree: {
      en: 'Technical High School — Programming',
      es: 'Bachillerato tecnológico en Programación',
    },
    startYear: 2020,
    endYear: 2023,
    endExpected: false,
    status: 'completed',
    technologyIds: [],
    visibility: 'public',
    order: 2,
  },
];

export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((experience) => experience.id === id);
}
