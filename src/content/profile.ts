/**
 * ─────────────────────────────────────────────────────────────
 *  PROFILE & CONTACT — edit this file to update your details.
 *  Anything left as null is hidden or replaced with a safe
 *  fallback on the site; nothing here is invented.
 * ─────────────────────────────────────────────────────────────
 */
export const profile = {
  name: 'Jed Dausan',
  initials: 'JD',
  title: 'Warehouse Operations & IT Systems Specialist',
  subtitle: 'Software Developer · Digital Innovator',
  brandStatement:
    'I build practical technology solutions that connect business operations, automation, and innovation.',
  tagline: 'Turning Operational Challenges Into Intelligent Digital Solutions.',

  hero: {
    greeting: 'Hi, I’m Jed Dausan.',
    headline: 'Building Better Systems Through Technology, Operations & Innovation.',
    description:
      'I combine operational experience and software development to create solutions that simplify processes, improve efficiency, and turn ideas into working digital products.',
  },

  /** Availability pill in the hero. Set show: false to hide it. */
  availability: {
    show: true,
    label: 'Open to projects & collaborations',
  },

  /**
   * Optional portrait, path relative to /public (e.g. "images/portrait.webp").
   * Leave null to show the initials monogram.
   */
  photo: null as string | null,

  bio: [
    'I am a multidisciplinary professional with experience in warehouse operations, inventory management, manufacturing processes, IT systems development, and business process automation.',
    'My experience combines hands-on operational management with software development, allowing me to understand business challenges from both the operational and technical perspectives.',
    'I develop systems and digital solutions that improve efficiency, streamline workflows, enhance data accuracy, and support better business decisions.',
    'I am continuously exploring modern technologies, AI-assisted development, and innovative digital products.',
  ],

  focusAreas: [
    'Warehouse Management',
    'Inventory Control',
    'Manufacturing Operations',
    'IT Systems Development',
    'ERP Solutions',
    'Process Automation',
    'Application Development',
  ],

  location: null as string | null, // e.g. "Philippines"
};

export const contact = {
  /** Public email address. null = not shown. */
  email: null as string | null,
  /**
   * Resume file in /public (e.g. "resume/Jed-Dausan-Resume.pdf").
   * null = "Download Resume" buttons become "Request Resume" and scroll to the contact form.
   */
  resume: null as string | null,
  socials: {
    linkedin: null as string | null, // e.g. "https://www.linkedin.com/in/your-handle"
    github: 'https://github.com/jeddausan' as string | null,
    facebook: null as string | null,
    x: null as string | null,
  },
};
