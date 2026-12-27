import type { ContactChannel, ContactDetail } from './types';

export const PROFILE = {
  name: 'Adi Sabag',
  title: 'Full Stack Developer',
  location: 'Tel Aviv, Israel',
  phone: '052-7021356',
  phoneHref: 'tel:+972527021356',
  whatsappHref: 'https://wa.me/972527021356',
  email: 'adisabag5@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adi-sabag',
  github: 'https://github.com/Adisabag5',
  cvUrl: '/Adi-Sabag-CV.pdf',
  description:
    'Adi Sabag is a full stack developer in Tel Aviv with 6+ years designing and shipping production web applications end to end, from API and database design to the frontend.',
  heroLead:
    'Full stack developer in Tel Aviv. 6+ years designing and shipping production web applications end to end, from API and database design to the frontend. React-first, with deep TypeScript on both sides of the API.',
  aboutTitle: ['I own features from', 'idea to deploy'],
  aboutLead:
    "I'm a full stack developer with deep TypeScript expertise. React-first on the frontend, and Angular too: state with Redux Toolkit and TanStack Query, data-heavy dashboards, and the architecture that keeps a large app fast and maintainable. On the backend I work in Node.js, NestJS and Java across microservices and AWS Lambda, with REST API and schema design on MySQL and PostgreSQL. I've led cross-team performance work, built architecture adopted company-wide, and brought AI-assisted engineering (Claude Code, Cursor, MCP) into team workflows.",
  contactLead:
    "Open to new full stack roles. Email is the fastest way to reach me, and I'll get back to you quickly.",
} as const;

/** About me, on the home page. */
export const CONTACT_DETAILS: readonly ContactDetail[] = [
  { icon: 'location', label: PROFILE.location },
  { icon: 'phone', label: PROFILE.phone, href: PROFILE.phoneHref },
  { icon: 'mail', label: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: 'linkedin', label: 'LinkedIn', href: PROFILE.linkedin, external: true },
];

/** The contact page. */
export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  { key: 'linkedin', name: 'LinkedIn', icon: 'linkedin', href: PROFILE.linkedin, external: true },
  { key: 'gmail', name: 'Gmail', icon: 'gmail', href: `mailto:${PROFILE.email}` },
  {
    key: 'whatsapp',
    name: 'WhatsApp',
    icon: 'whatsapp',
    href: PROFILE.whatsappHref,
    external: true,
  },
  { key: 'call', name: 'Call', icon: 'phone-call', href: PROFILE.phoneHref },
];
