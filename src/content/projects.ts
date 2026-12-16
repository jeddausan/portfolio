import type { Project } from './types';

/**
 * PROJECTS
 * - Set hidden: true to remove a project from the site without deleting it.
 * - images: add screenshots to /public/images/projects/ and list their paths.
 *   Never add screenshots of confidential employer systems or data.
 * - After adding/removing a project, the build automatically creates its page.
 */
export const projects: Project[] = [
  {
    slug: 'enterprise-management-system',
    title: 'Enterprise Management System (EMS)',
    summary: 'A business management system supporting manufacturing and operational workflows.',
    description:
      'A business management system developed to support manufacturing and operational workflows — from material stocks and labelling through work orders, shortages, production tracking and shipment.',
    category: 'Professional',
    context:
      'Professional work for an employer. The system, its source code and its data belong to the company; no code, internal data or screenshots are shared here.',
    status: 'Completed',
    technologies: ['VB.NET', 'SQL Server', '.NET Framework', 'Web Technologies'],
    features: [
      'Inventory Management',
      'Material Stocks',
      'QR Labelling',
      'Label Verification',
      'Work Order Management',
      'Job Shortage Summary',
      'Shipment Tracking',
      'Inventory Reporting',
      'Purchase Requests',
      'BOM Management',
      'Production Tracking',
    ],
    images: [],
    accent: 'blue',
    featured: true,
  },
  {
    slug: 'ems-web-application',
    title: 'EMS Web Application',
    summary: 'Modernizing legacy business applications into centralized, web-based systems.',
    description:
      'Modernization of legacy business applications into web-based systems, focusing on usability, accessibility, centralized functionality, and performance.',
    category: 'Professional',
    context:
      'Professional work for an employer. Details are described at a high level only; no proprietary code, data or screenshots are shared.',
    status: 'In development',
    technologies: ['Web Technologies', 'Responsive UI', 'Database Integration'],
    features: [
      'Browser-based access to existing business functions',
      'Centralized functionality in one application',
      'Improved usability and accessibility',
      'Performance-focused modernization',
    ],
    images: [],
    accent: 'cyan',
    featured: true,
  },
  {
    slug: 'pda-rack-location-management',
    title: 'PDA & Rack Location Management',
    summary: 'Mobile warehouse solution for rack locations, picking and stock allocation.',
    description:
      'A warehouse inventory solution designed to support rack location tracking, material picking, stock allocation, and inventory accuracy using mobile devices.',
    category: 'Professional',
    context:
      'Professional work for an employer. No proprietary code, data or screenshots are shared.',
    status: 'Completed',
    technologies: ['Handheld PDA Devices', 'Mobile Workflows', 'Inventory Database'],
    features: [
      'Rack location tracking',
      'Material picking',
      'Stock allocation',
      'Inventory accuracy on handheld devices',
    ],
    images: [],
    accent: 'emerald',
    featured: true,
  },
  {
    slug: 'bumpbites',
    title: 'BumpBites',
    summary: 'Pregnancy-focused food discovery to help families make more informed food choices.',
    description:
      'A pregnancy-focused food discovery and information application designed to help families make more informed food choices during pregnancy.',
    category: 'Personal',
    context: 'Personal product. General information only — not a substitute for advice from a healthcare provider.',
    status: 'In development',
    technologies: ['Progressive Web App', 'Location-based Search', 'Mobile-first Web'],
    features: [
      'Food discovery',
      'Pregnancy food information',
      'Food safety guidance',
      'Restaurant discovery',
      'Location-based search',
      'Mobile-first PWA experience',
    ],
    images: [],
    accent: 'violet',
    featured: true,
  },
  {
    slug: 'ai-video-content-generator',
    title: 'AI Video Content Generator',
    summary: 'Generating short-form videos and streamlining publishing to TikTok and YouTube.',
    description:
      'An application concept for generating short-form videos and streamlining content publishing workflows for platforms such as TikTok and YouTube.',
    category: 'Conceptual',
    context: 'Personal concept / work in progress.',
    status: 'Concept',
    technologies: ['AI Video Generation', 'Workflow Automation', 'Web Application'],
    features: [
      'AI-assisted short-form video generation',
      'Streamlined publishing workflow',
      'Targets TikTok and YouTube Shorts',
    ],
    images: [],
    accent: 'amber',
    featured: true,
  },
];

export const visibleProjects = projects.filter((p) => !p.hidden);

export const projectCategories = ['All', ...Array.from(new Set(visibleProjects.map((p) => p.category)))] as const;

export function getProject(slug: string | undefined) {
  return visibleProjects.find((p) => p.slug === slug);
}
