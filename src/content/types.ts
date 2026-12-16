export type ProjectCategory = 'Professional' | 'Personal' | 'Experimental' | 'Conceptual';
export type ProjectStatus = 'In production' | 'In development' | 'Prototype' | 'Concept' | 'Completed';

export interface Project {
  /** URL-safe id used in /projects/:slug */
  slug: string;
  title: string;
  summary: string;
  description: string;
  category: ProjectCategory;
  /** Short note shown on the detail page, e.g. ownership or confidentiality context. */
  context?: string;
  status: ProjectStatus;
  technologies: string[];
  features: string[];
  /** Image paths relative to /public (e.g. "images/projects/bumpbites-1.webp"). Empty = visual placeholder. */
  images: string[];
  links?: { label: string; href: string }[];
  /** Visual accent used for the generated placeholder art. */
  accent: 'blue' | 'cyan' | 'violet' | 'emerald' | 'amber';
  featured?: boolean;
  hidden?: boolean;
}

export interface ExperienceEntry {
  company: string;
  position: string;
  period: string;
  location?: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  /** true while the entry still holds template text, so it is shown as a placeholder. */
  placeholder?: boolean;
}

export interface Milestone {
  period: string;
  title: string;
  description: string;
  placeholder?: boolean;
}

export interface SkillGroup {
  title: string;
  icon: 'warehouse' | 'code' | 'sparkles' | 'database' | 'wrench' | 'cloud';
  description: string;
  items: string[];
}
