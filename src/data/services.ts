import type { Service } from './types';

export const services: Service[] = [
  {
    id: 'full-stack-web-systems',
    index: '01',
    title: {
      en: 'Full-stack web systems',
      es: 'Sistemas web full-stack',
    },
    summary: {
      en: 'Sites, dashboards and web applications with a pragmatic backend and a clear interface.',
      es: 'Sitios, paneles y aplicaciones web con un backend pragmático y una interfaz clara.',
    },
    deliverables: {
      en: ['Sites, dashboards, web apps'],
      es: ['Sitios, paneles, aplicaciones web'],
    },
    goodFit: {
      en: ['New products, redesigns, MVPs'],
      es: ['Productos nuevos, rediseños, MVPs'],
    },
    order: 1,
    visible: true,
  },
  {
    id: 'internal-tools',
    index: '02',
    title: {
      en: 'Internal tools & business software',
      es: 'Herramientas internas y software de negocio',
    },
    summary: {
      en: 'Replace spreadsheets and disconnected steps with one reliable internal workflow.',
      es: 'Reemplaza hojas de cálculo y pasos desconectados con un flujo interno confiable.',
    },
    deliverables: {
      en: ['A working internal system'],
      es: ['Un sistema interno funcional'],
    },
    goodFit: {
      en: ['Operations, catalog, internal teams'],
      es: ['Operaciones, catálogo, equipos internos'],
    },
    order: 2,
    visible: true,
  },
  {
    id: 'apis-integrations',
    index: '03',
    title: {
      en: 'APIs & integrations',
      es: 'APIs e integraciones',
    },
    summary: {
      en: 'Typed APIs and integrations between the tools already in use, including SAP Business One.',
      es: 'APIs tipadas e integraciones entre las herramientas que ya se usan, incluido SAP Business One.',
    },
    deliverables: {
      en: ['A documented interface'],
      es: ['Una interfaz documentada'],
    },
    goodFit: {
      en: ['Data flow, integrations, migrations'],
      es: ['Flujo de datos, integraciones, migraciones'],
    },
    order: 3,
    visible: true,
  },
  {
    id: 'workflow-automation',
    index: '04',
    title: {
      en: 'Workflow automation',
      es: 'Automatización de flujos',
    },
    summary: {
      en: 'Small automations for repetitive, error-prone work: scripts, scheduled jobs, internal utilities.',
      es: 'Automatizaciones pequeñas para trabajo repetitivo y propenso a errores: scripts, tareas programadas, utilidades internas.',
    },
    deliverables: {
      en: ['A reliable handoff'],
      es: ['Una entrega confiable'],
    },
    goodFit: {
      en: ['Reporting, data entry, handoffs'],
      es: ['Reportes, captura de datos, entregas'],
    },
    order: 4,
    visible: true,
  },
];
