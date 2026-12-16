import type { SkillGroup } from './types';

/** Expertise cards. Add, remove or reorder items freely. */
export const expertise: SkillGroup[] = [
  {
    title: 'Warehouse & Operations',
    icon: 'warehouse',
    description: 'Running the floor: stock that matches the system and materials that arrive when production needs them.',
    items: [
      'Warehouse Management',
      'Inventory Accuracy',
      'Material Planning',
      'Production Kitting',
      'Stock Reconciliation',
      'Cycle Counting',
      'Process Improvement',
      'Supply Chain Operations',
    ],
  },
  {
    title: 'IT & Software Development',
    icon: 'code',
    description: 'Building and maintaining the business systems that operations depend on every day.',
    items: [
      'VB.NET',
      'C#',
      'SQL Server',
      'Database Management',
      'Web Application Development',
      'Progressive Web Applications',
      'API Integration',
      'Software Maintenance',
    ],
  },
  {
    title: 'Modern Development',
    icon: 'sparkles',
    description: 'Shipping faster with AI-assisted workflows, modern tooling, and cloud deployment.',
    items: [
      'AI-Assisted Coding',
      'Claude Code',
      'Cursor AI',
      'GitHub',
      'Responsive Web Design',
      'Cloud Deployment',
      'Automation',
    ],
  },
];

/** Technology stack groups. */
export const techStack: SkillGroup[] = [
  {
    title: 'Programming',
    icon: 'code',
    description: 'Languages',
    items: ['VB.NET', 'C#', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Database',
    icon: 'database',
    description: 'Data & storage',
    items: ['Microsoft SQL Server', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'Development Tools',
    icon: 'wrench',
    description: 'Daily toolkit',
    items: ['Visual Studio', 'VS Code', 'Claude Code', 'Cursor AI', 'GitHub'],
  },
  {
    title: 'Platforms',
    icon: 'cloud',
    description: 'Delivery targets',
    items: ['Progressive Web Applications', 'Responsive Web Applications', 'Cloud Hosting', 'API Integrations'],
  },
];

export const approach = [
  { title: 'Understand the Problem', text: 'Start on the floor. Talk to the people doing the work and define what “better” actually means.' },
  { title: 'Analyze Existing Processes', text: 'Map the current flow, the data behind it, and where time, accuracy or visibility is lost.' },
  { title: 'Design the Solution', text: 'Shape a solution that fits real workflows, from data model to screens to reports.' },
  { title: 'Develop the System', text: 'Build in small, working increments that users can try early and often.' },
  { title: 'Test and Optimize', text: 'Validate with real scenarios and real users, then tune for speed and reliability.' },
  { title: 'Deploy and Continuously Improve', text: 'Roll out carefully, support the people using it, and keep improving from feedback.' },
];
