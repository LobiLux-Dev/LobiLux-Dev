import type { ResumeConfig } from './types';

export const resumeConfig: ResumeConfig = {
  locale: 'en',
  includeProjects: true,
  includeTechnologies: true,
  includeEmail: false,
  includePhone: false,
  maxProjects: 2,
  sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects'],
  fileName: 'Jose-Luis-Sanchez-Vazquez-Resume',
};

export const resumeAvailability = {
  available: false,
  note: {
    en: 'Résumé PDF is not available yet. This link is intentionally unavailable for now.',
    es: 'El PDF del CV no está disponible todavía. Este enlace no está disponible por ahora.',
  },
};
