import type { ProjectMeta } from './types';

export const projects: ProjectMeta[] = [
  {
    id: 'disags-erp',
    category: 'professional',
    categoryLabel: { en: 'Professional', es: 'Profesional' },
    status: 'in-progress',
    statusLabel: { en: 'Private', es: 'Privado' },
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
        available: false,
      },
      {
        type: 'private-source',
        label: { en: 'Private source', es: 'Código privado' },
        available: true,
      },
    ],
    experienceId: 'disags-intern',
    confidentialityNote: {
      en: 'Internal / private. No source, screenshots or infrastructure details.',
      es: 'Interno / privado. Sin código, capturas ni detalles de infraestructura.',
    },
  },
  {
    id: 'esp32-sensor-node',
    category: 'personal',
    categoryLabel: { en: 'Personal / Lab', es: 'Personal / Lab' },
    status: 'exploring',
    statusLabel: { en: 'Exploring', es: 'Explorando' },
    visibility: 'public',
    featured: true,
    order: 2,
    title: { en: 'ESP32 sensor node', es: 'Nodo sensor ESP32' },
    summary: {
      en: 'A low-power environmental node exploring firmware and telemetry.',
      es: 'Un nodo ambiental de bajo consumo que explora firmware y telemetría.',
    },
    stackNote: { en: 'C/C++ · telemetry', es: 'C/C++ · telemetría' },
    cover: {
      type: 'typographic',
      word: 'ESP32',
      note: { en: 'Embedded systems', es: 'Sistemas embebidos' },
    },
    technologyIds: ['esp32'],
    actions: [
      {
        type: 'lab-entry',
        label: { en: 'Lab entry', es: 'Entrada de laboratorio' },
        available: false,
      },
    ],
  },
  {
    id: 'interface-experiments',
    category: 'personal',
    categoryLabel: { en: 'Personal / Lab', es: 'Personal / Lab' },
    status: 'exploring',
    statusLabel: { en: 'Exploring', es: 'Explorando' },
    visibility: 'public',
    featured: true,
    order: 3,
    title: { en: 'Interface experiments', es: 'Experimentos de interfaz' },
    summary: {
      en: 'Small tools and interaction prototypes for dashboards and developer utilities.',
      es: 'Herramientas pequeñas y prototipos de interacción para paneles y utilidades de desarrollo.',
    },
    cover: {
      type: 'typographic',
      word: 'INTERFACE',
      note: { en: 'Studies', es: 'Estudios' },
    },
    technologyIds: ['typescript', 'react'],
    actions: [
      {
        type: 'lab-entry',
        label: { en: 'Lab entry', es: 'Entrada de laboratorio' },
        available: false,
      },
    ],
  },
  {
    id: 'lobilux-portfolio',
    category: 'personal',
    categoryLabel: { en: 'Personal / Design', es: 'Personal / Diseño' },
    status: 'in-progress',
    statusLabel: { en: 'In progress', es: 'En progreso' },
    visibility: 'public',
    featured: true,
    order: 4,
    title: { en: 'LobiLux Portfolio', es: 'Portafolio LobiLux' },
    summary: {
      en: 'This portfolio: a design system, editorial layout and interactive terminal.',
      es: 'Este portafolio: un sistema de diseño, una composición editorial y una terminal interactiva.',
    },
    cover: {
      type: 'typographic',
      word: 'LL',
      note: { en: 'Portfolio system', es: 'Sistema de portafolio' },
    },
    technologyIds: ['react', 'typescript', 'pencil'],
    actions: [],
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
