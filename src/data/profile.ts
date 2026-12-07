import type { Profile } from './types';

export const profile: Profile = {
  id: 'profile',
  legalName: 'José Luis Sánchez Vázquez',
  displayName: 'José Luis',
  familyName: 'Sánchez Vázquez',
  alias: 'LobiLux',
  role: {
    en: 'Software Developer',
    es: 'Desarrollador de Software',
  },
  currentRole: {
    en: 'Software Development Intern',
    es: 'Practicante de Desarrollo de Software',
  },
  headline: {
    en: 'I like knowing how things work. Then I build my own.',
    es: 'Me gusta entender cómo funcionan las cosas. Luego construyo las mías.',
  },
  summary: {
    en: 'I build software, explore how systems work, and turn complex problems into things people can actually use. From APIs and enterprise systems to electronics and everything in between.',
    es: 'Construyo software, exploro cómo funcionan los sistemas y convierto problemas complejos en cosas que la gente puede usar de verdad. Desde APIs y sistemas empresariales hasta electrónica y todo lo que hay en medio.',
  },
  location: {
    city: 'Aguascalientes',
    country: 'Mexico',
    countryCode: 'MX',
  },
  focus: {
    en: ['Full-stack & systems'],
    es: ['Full-stack y sistemas'],
  },
  focusAreas: {
    en: ['Software', 'systems', 'interfaces'],
    es: ['Software', 'sistemas', 'interfaces'],
  },
  interests: {
    en: ['Security', 'electronics', 'architecture'],
    es: ['Seguridad', 'electrónica', 'arquitectura'],
  },
  environment: 'Arch Linux · Zed',
  status: {
    en: 'Always learning',
    es: 'Siempre aprendiendo',
  },
  about: {
    en: [
      'I build software, study systems, and follow the question until the whole picture makes sense. Engineering is how I learn; curiosity is why I start.',
      "I'm a Computer Systems Engineering student at Universidad Politécnica de Aguascalientes. My work sits between software and the systems it runs on: APIs, data, interfaces, and the occasional circuit.",
      "I care about understanding the layer below the one I'm working in. That is why the interests below keep pulling me in different directions — and why they keep connecting.",
    ],
    es: [
      'Construyo software, estudio sistemas y sigo la pregunta hasta que el panorama completo tiene sentido. La ingeniería es mi forma de aprender; la curiosidad es la razón por la que empiezo.',
      'Soy estudiante de Ingeniería en Sistemas Computacionales en la Universidad Politécnica de Aguascalientes. Mi trabajo está entre el software y los sistemas sobre los que corre: APIs, datos, interfaces y algún circuito ocasional.',
      'Me importa entender la capa debajo de aquella en la que estoy trabajando. Por eso los intereses de abajo siguen tirando en direcciones distintas — y por eso siguen conectando.',
    ],
  },
  pullQuote: {
    en: 'I want to know how the whole thing fits together, not just the part I was asked to touch.',
    es: 'Quiero saber cómo encaja todo, no solo la parte que me pidieron tocar.',
  },
};
