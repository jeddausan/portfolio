import type { ExperienceEntry, Milestone } from './types';

/**
 * EXPERIENCE
 * Replace the template entries below with your real roles.
 * Remove `placeholder: true` from an entry once it holds real information —
 * entries still marked as placeholders are shown with a "To be added" label.
 */
export const experience: ExperienceEntry[] = [
  {
    company: 'Company name',
    position: 'IT Systems / Software Developer',
    period: 'Start – Present',
    responsibilities: [
      'Develop and maintain business systems supporting manufacturing and warehouse workflows.',
      'Translate operational requirements into software features and reports.',
    ],
    achievements: [],
    technologies: ['VB.NET', 'SQL Server', '.NET Framework'],
    placeholder: true,
  },
  {
    company: 'Company name',
    position: 'Warehouse / Inventory role',
    period: 'Start – End',
    responsibilities: [
      'Warehouse and inventory operations: stock control, cycle counting, reconciliation and production kitting.',
    ],
    achievements: [],
    technologies: [],
    placeholder: true,
  },
];

/**
 * PROFESSIONAL JOURNEY (About section). Add years in `period` when ready.
 */
export const journey: Milestone[] = [
  {
    period: 'Year',
    title: 'Operations foundation',
    description: 'Hands-on warehouse, inventory and manufacturing operations — learning how material really moves.',
    placeholder: true,
  },
  {
    period: 'Year',
    title: 'Into systems & data',
    description: 'Working with the business systems behind the floor: data accuracy, reporting and process improvement.',
    placeholder: true,
  },
  {
    period: 'Year',
    title: 'Building software',
    description: 'Developing systems with VB.NET and SQL Server for inventory, labelling, work orders and production.',
    placeholder: true,
  },
  {
    period: 'Now',
    title: 'Modern & AI-assisted products',
    description: 'Modernizing legacy apps for the web and building new digital products with AI-assisted development.',
  },
];
