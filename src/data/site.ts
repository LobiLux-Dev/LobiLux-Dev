import type { SiteContactConfig } from './types';

export const siteContact: SiteContactConfig = {
  endpoint: '/api/contact',
  inquiryTypes: ['employment', 'freelance', 'collaboration', 'general'],
  turnstileAction: 'contact',
};

export const primaryNav = [
  { id: 'about', href: '/about' },
  { id: 'projects', href: '/projects' },
  { id: 'experience', href: '/experience' },
  { id: 'services', href: '/services' },
] as const;

export const moreNav = [
  { id: 'resume', href: null },
  { id: 'github', href: 'https://github.com/LobiLux-Dev', external: true },
] as const;

export const footerSiteLinks = [
  { id: 'about', href: '/about' },
  { id: 'projects', href: '/projects' },
  { id: 'experience', href: '/experience' },
  { id: 'services', href: '/services' },
  { id: 'contact', href: null, anchor: 'contact' },
] as const;

export const footerIndexLinks = [
  { id: 'linkedin', href: 'https://www.linkedin.com/in/luis-sanchez-vazquez/', external: true },
  { id: 'github', href: 'https://github.com/LobiLux-Dev', external: true },
  { id: 'resume', href: null },
] as const;
