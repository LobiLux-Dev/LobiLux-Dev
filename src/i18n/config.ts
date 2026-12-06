import { defaultLocale, locales, type Locale } from '../data/types';

export { defaultLocale, locales };
export type { Locale };

export const localeLabels: Record<Locale, string> = {
  en: 'EN',
  es: 'ES',
};

export const htmlLang: Record<Locale, string> = {
  en: 'en',
  es: 'es',
};

export const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  es: 'es_MX',
};
