/**
 * SITE SETTINGS
 * siteUrl: the public address of the site, no trailing slash.
 *   Set VITE_SITE_URL at build time, or edit the fallback below.
 * formEndpoint: a form service URL (e.g. Formspree "https://formspree.io/f/xxxxxxx").
 *   Set VITE_FORM_ENDPOINT at build time (GitHub → Settings → Secrets and variables → Actions → Variables).
 */
export const site = {
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://jeddausan.github.io/portfolio',
  formEndpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) || null,
  defaultTitle: 'Jed Dausan — Warehouse Operations & IT Systems Specialist | Software Developer',
  defaultDescription:
    'Jed Dausan combines warehouse and inventory operations with software development — building ERP, manufacturing and process-automation systems that turn operational challenges into practical digital solutions.',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'approach', label: 'Approach' },
  { id: 'contact', label: 'Contact' },
];
