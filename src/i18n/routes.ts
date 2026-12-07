import { defaultLocale, type Locale } from '../data/types';

export function stripLocale(pathname: string): string {
  if (pathname === '/es' || pathname === '/es/') return '/';
  if (pathname.startsWith('/es/')) return pathname.slice(3);
  return pathname || '/';
}

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : defaultLocale;
}

export function localizedPath(locale: Locale, path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const base = stripLocale(normalized);
  if (locale === defaultLocale) return base;
  return base === '/' ? '/es' : `/es${base}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  return localizedPath(target, stripLocale(pathname));
}

export function homeAnchorPath(locale: Locale, anchor: string): string {
  const base = locale === defaultLocale ? '/' : '/es';
  return `${base}#${anchor}`;
}

export function alternatePaths(pathname: string): Record<Locale, string> {
  return {
    en: switchLocalePath(pathname, 'en'),
    es: switchLocalePath(pathname, 'es'),
  };
}

export function canonicalPath(pathname: string, site: URL | undefined): string {
  const path = localizedPath(getLocaleFromPath(pathname), stripLocale(pathname));
  if (!site) return path;
  return new URL(path, site).toString();
}
