import { education } from '../../data/experience';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/social';
import { projects } from '../../data/projects';
import { technologies, technologyCategories } from '../../data/technologies';
import type { Locale } from '../../data/types';
import { homeAnchorPath, localizedPath } from '../../i18n/routes';
import { t, type UIKey } from '../../i18n/ui';
import type { TerminalContext, TerminalLine, TerminalResult } from './types';

export interface TerminalCommandInfo {
  name: string;
  descriptionKey: UIKey;
}

export const publicCommands: TerminalCommandInfo[] = [
  { name: 'fastfetch', descriptionKey: 'terminal.fastfetchCommand' },
  { name: 'help', descriptionKey: 'terminal.helpCommand' },
  { name: 'whoami', descriptionKey: 'terminal.whoamiCommand' },
  { name: 'stack', descriptionKey: 'terminal.stackCommand' },
  { name: 'projects', descriptionKey: 'terminal.projectsCommand' },
  { name: 'contact', descriptionKey: 'terminal.contactCommand' },
  { name: 'ls', descriptionKey: 'terminal.lsCommand' },
  { name: 'cd', descriptionKey: 'terminal.cdCommand' },
  { name: 'history', descriptionKey: 'terminal.historyCommand' },
  { name: 'clear', descriptionKey: 'terminal.clearCommand' },
  { name: 'exit', descriptionKey: 'terminal.exitCommand' },
];

export const commandNames = publicCommands.map((command) => command.name);

function routeMap(locale: Locale): Record<string, string> {
  return {
    about: localizedPath(locale, '/about'),
    projects: localizedPath(locale, '/projects'),
    experience: localizedPath(locale, '/experience'),
    services: localizedPath(locale, '/services'),
    contact: homeAnchorPath(locale, 'contact'),
    home: localizedPath(locale, '/'),
  };
}

const maxInputLength = 64;
const maxTokens = 4;

export function parseTerminalInput(raw: string): { name: string; args: string[] } | null {
  const input = raw.trim();
  if (!input || input.length > maxInputLength) return null;
  const tokens = input.split(/\s+/);
  if (tokens.length > maxTokens) return null;
  const [name, ...args] = tokens;
  if (!name) return null;
  return { name: name.toLowerCase(), args };
}

function line(text: string, tone: TerminalLine['tone'] = 'default'): TerminalLine {
  return { text, tone };
}

function techName(id: string): string {
  return technologies.find((technology) => technology.id === id)?.name ?? id;
}

function primaryEducation() {
  return education
    .filter((item) => item.visibility === 'public')
    .sort((a, b) => a.order - b.order)[0];
}

function projectStack(technologyIds: string[], stackNote?: string): string {
  const names = technologyIds.map(techName);
  return [...names, stackNote].filter(Boolean).join(' · ');
}

function help(locale: Locale): TerminalLine[] {
  return [
    line(t(locale, 'terminal.helpTitle'), 'accent'),
    ...publicCommands.map((command) =>
      line(`${command.name.padEnd(10)} ${t(locale, command.descriptionKey)}`),
    ),
    line(t(locale, 'terminal.helpHint'), 'muted'),
    line(t(locale, 'terminal.formHint'), 'muted'),
  ];
}

function whoami(locale: Locale): TerminalLine[] {
  const shortDegree =
    locale === 'es' ? 'Ing. en Sistemas Computacionales' : 'Computer Systems Eng.';
  const degree = primaryEducation();
  return [
    line(t(locale, 'terminal.fastfetchTitle'), 'accent'),
    line(`${t(locale, 'terminal.name')}      ${profile.legalName}`),
    line(`${t(locale, 'terminal.alias')}     ${profile.alias}`),
    line(`${t(locale, 'terminal.role')}      ${profile.currentRole[locale]}`),
    line(
      `${t(locale, 'terminal.education')} ${shortDegree} ${degree?.startYear ?? 2023}—${
        degree?.endYear ?? 2027
      } (${t(locale, 'experience.expected')})`,
    ),
    line(`${t(locale, 'terminal.focus')}     ${profile.focus[locale].join(' · ')}`),
    line(
      `${t(locale, 'terminal.location')}  ${profile.location.city}, ${profile.location.countryCode}`,
    ),
  ];
}

function stack(locale: Locale): TerminalLine[] {
  const lines: TerminalLine[] = [line(t(locale, 'terminal.stackTitle'), 'accent')];
  for (const category of technologyCategories) {
    const names = technologies
      .filter((technology) => technology.visible && technology.categoryId === category.id)
      .sort((a, b) => a.order - b.order)
      .map((technology) => technology.name);
    lines.push(line(`${category.label[locale].toLowerCase()}: ${names.join(' · ')}`));
  }
  return lines;
}

function projectList(locale: Locale): TerminalLine[] {
  const lines: TerminalLine[] = [line(t(locale, 'terminal.projectsTitle'), 'accent')];
  for (const project of projects.filter((item) => item.visibility === 'public')) {
    lines.push(
      line(
        `${project.title[locale]} — ${project.statusLabel[locale].toLowerCase()} · ${projectStack(
          project.technologyIds,
          project.stackNote?.[locale],
        )}`,
      ),
    );
  }
  return lines;
}

function contact(locale: Locale): TerminalLine[] {
  const links = socialLinks.filter((social) => social.visible);
  return [
    line(t(locale, 'terminal.contactTitle'), 'accent'),
    line(t(locale, 'terminal.contact')),
    ...links.map((social) => line(`${social.label}: ${social.href}`)),
  ];
}

function listRoutes(locale: Locale): TerminalLine[] {
  const routes = routeMap(locale);
  return [
    line(t(locale, 'terminal.lsTitle'), 'accent'),
    line(routes.about ?? '/about'),
    line(routes.projects ?? '/projects'),
    line(routes.experience ?? '/experience'),
    line(routes.services ?? '/services'),
    line(routes.contact ?? '/#contact'),
  ];
}

function history(locale: Locale, commands: string[]): TerminalLine[] {
  if (commands.length === 0) return [line(t(locale, 'terminal.emptyHistory'), 'muted')];
  return [
    line(t(locale, 'terminal.historyTitle'), 'accent'),
    ...commands
      .slice(-12)
      .map((command, index) => line(`${String(index + 1).padStart(2, '0')}  ${command}`)),
  ];
}

export function runTerminalCommand(raw: string, context: TerminalContext): TerminalResult {
  const parsed = parseTerminalInput(raw);
  if (!parsed) {
    return {
      action: 'output',
      lines: [
        line(t(context.locale, 'terminal.unknown', { command: raw.trim().slice(0, 24) }), 'muted'),
      ],
    };
  }

  const { name, args } = parsed;

  switch (name) {
    case 'fastfetch':
      return { action: 'fastfetch' };
    case 'help':
      return { action: 'output', lines: help(context.locale) };
    case 'whoami':
      return { action: 'output', lines: whoami(context.locale) };
    case 'stack':
      return { action: 'output', lines: stack(context.locale) };
    case 'projects':
      return { action: 'output', lines: projectList(context.locale) };
    case 'contact':
      return { action: 'output', lines: contact(context.locale) };
    case 'ls':
      return { action: 'output', lines: listRoutes(context.locale) };
    case 'history':
      return { action: 'output', lines: history(context.locale, context.history) };
    case 'clear':
      return { action: 'clear' };
    case 'exit':
      return { action: 'restore' };
    case 'cat':
      return {
        action: 'output',
        lines: [
          line(
            args[0] === 'resume.pdf'
              ? t(context.locale, 'terminal.resumeUnavailable')
              : t(context.locale, 'terminal.unknown', { command: 'cat' }),
            'muted',
          ),
        ],
      };
    case 'cd': {
      const target = args[0]?.toLowerCase();
      const href = target ? routeMap(context.locale)[target] : undefined;
      if (!href) {
        return {
          action: 'output',
          lines: [line(t(context.locale, 'terminal.navUnavailable'), 'muted')],
        };
      }
      return {
        action: 'navigate',
        href,
        lines: [line(t(context.locale, 'terminal.navigate', { path: href }), 'accent')],
      };
    }
    default:
      return {
        action: 'output',
        lines: [line(t(context.locale, 'terminal.unknown', { command: name }), 'muted')],
      };
  }
}

export interface TerminalIdentityField {
  label: string;
  value: string;
}

export function getTerminalIdentityFields(locale: Locale): TerminalIdentityField[] {
  const shortDegree =
    locale === 'es' ? 'Ing. en Sistemas Computacionales' : 'Computer Systems Eng.';
  const degree = primaryEducation();
  return [
    { label: t(locale, 'terminal.name'), value: profile.legalName },
    { label: t(locale, 'terminal.alias'), value: profile.alias },
    { label: t(locale, 'terminal.role'), value: profile.currentRole[locale] },
    {
      label: t(locale, 'terminal.education'),
      value: `${shortDegree} ${degree?.startYear ?? 2023}—${
        degree?.endYear ?? 2027
      } (${t(locale, 'experience.expected')})`,
    },
    { label: t(locale, 'terminal.university'), value: degree?.institution ?? '' },
    { label: t(locale, 'terminal.focus'), value: profile.focus[locale].join(' & ') },
    { label: t(locale, 'terminal.interests'), value: profile.interests[locale].join(' · ') },
    { label: t(locale, 'terminal.status'), value: profile.status[locale] },
  ];
}
