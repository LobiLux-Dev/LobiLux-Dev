import { describe, expect, it } from 'vitest';
import {
  alternatePaths,
  getLocaleFromPath,
  localizedPath,
  stripLocale,
  switchLocalePath,
} from '../../src/i18n/routes';

describe('localized routes', () => {
  it('keeps English unprefixed and prefixes Spanish', () => {
    expect(localizedPath('en', '/')).toBe('/');
    expect(localizedPath('es', '/')).toBe('/es');
    expect(localizedPath('en', '/projects')).toBe('/projects');
    expect(localizedPath('es', '/projects')).toBe('/es/projects');
  });

  it('strips the Spanish prefix', () => {
    expect(stripLocale('/es')).toBe('/');
    expect(stripLocale('/es/projects')).toBe('/projects');
    expect(stripLocale('/projects')).toBe('/projects');
  });

  it('switches locale without changing the route', () => {
    expect(switchLocalePath('/', 'es')).toBe('/es');
    expect(switchLocalePath('/es', 'en')).toBe('/');
    expect(switchLocalePath('/es/projects', 'en')).toBe('/projects');
    expect(switchLocalePath('/projects', 'es')).toBe('/es/projects');
  });

  it('produces both alternates', () => {
    expect(alternatePaths('/es/projects')).toEqual({
      en: '/projects',
      es: '/es/projects',
    });
  });

  it('detects the locale from a path', () => {
    expect(getLocaleFromPath('/')).toBe('en');
    expect(getLocaleFromPath('/es')).toBe('es');
    expect(getLocaleFromPath('/es/anything')).toBe('es');
  });
});
