import type { SocialLink } from './types';

/**
 * Only confirmed public links belong here.
 * LinkedIn, email, Twitter/X and the production website are intentionally omitted
 * until the owner approves them for publication.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/LobiLux-Dev',
    icon: 'github',
    visible: true,
    approvedForResume: true,
    approvedForReadme: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/luis-sanchez-vazquez/',
    icon: 'linkedin',
    visible: true,
    approvedForResume: true,
    approvedForReadme: true,
  },
];
