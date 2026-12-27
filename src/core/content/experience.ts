import type { Fact, Role } from './types';

export const ROLES: readonly Role[] = [
  {
    period: '2024–Now',
    current: true,
    title: 'Full Stack Developer',
    company: 'Pontera',
    about: 'Fintech platform for managing retirement accounts · 400+ employees',
    highlights: [
      "Led a cross-team initiative that cut the main app's worst-case initial load from 30+ seconds to under 2.5: a new frontend caching and async-loading architecture, restructured backend data fetching, and a rollout with the infrastructure team on a fixed deadline.",
      'Designed a server-driven form architecture that is now the company-wide standard: forms are declared as TypeScript schemas and rendered from server configuration. It powers 200+ forms and cut new-form development time by about half.',
      "Delivered DocuSign e-signing, linking of clients' external financial-institution accounts, and an in-app notification center, across a React frontend, NestJS/Node.js services and infrastructure, all handling sensitive financial and personal data.",
      'Built two-factor authentication (SMS and TOTP) end to end, protecting 50,000+ user accounts.',
      'Built Node.js/NestJS and Java services in a microservices architecture, including MySQL queries and Solr-powered search over integrated client accounts.',
      "Co-led the standardisation of AI-assisted engineering with Claude Code and Cursor: shared repo rules (AGENTS.md), reusable skills, lint and type-check hooks, and an internal MCP server that brings architecture docs, OpenAPI specs and environment checks into engineers' workflows.",
    ],
    tags: [
      'React',
      'Angular',
      'TypeScript',
      'Java',
      'Node.js',
      'NestJS',
      'Microservices',
      'MySQL',
      'Solr',
      'AWS',
      'Docker',
    ],
  },
  {
    period: '2022–2024',
    title: 'Full Stack Developer',
    company: 'Browsi',
    about: 'Ad-optimization platform for display and video advertising · 100+ employees',
    highlights: [
      "Owned the frontend of the company's web products, used by several thousand customers monitoring thousands of websites, from planning through delivery and long-term maintenance. Also built a large share of the server side: NestJS REST services and AWS Lambda functions in a microservices architecture.",
      'Built a user-configurable dashboard system on ECharts: users build their own charts by choosing the data dimensions to compare, chart type, time range and aggregation.',
      'Engineered real-time dashboards with TanStack Query polling, turning large, deeply nested server payloads into chart-ready data on the fly, with application state in Redux Toolkit.',
      'Introduced Playwright UI automation, maintained the CI/CD pipelines, and onboarded and mentored new developers.',
    ],
    tags: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'TanStack Query',
      'ECharts',
      'Node.js',
      'NestJS',
      'Java',
      'AWS Lambda',
      'MySQL',
      'Solr',
      'Docker',
    ],
  },
  {
    period: '2020–2022',
    title: 'Full Stack Developer',
    company: 'Sendi.io',
    about: 'Delivery logistics platform connecting restaurants and couriers · 20+ employees',
    highlights: [
      'Built real-time delivery tracking in a React SPA: live GPS positions streamed over WebSockets onto Google Maps, live monitoring of active deliveries, and high-frequency location updates held to strict precision, plus secure payment processing (Tranzila API).',
      "Built the company's back-office and client-management system, used by internal teams to manage thousands of businesses, couriers and admins in real time, with complex third-party integrations, data-heavy live visualisations and a hierarchical role-based permission model.",
    ],
    tags: [
      'React',
      'Node.js',
      'Express',
      'WebSockets',
      'MySQL',
      'Google Maps API',
      'GCP',
      'Jenkins',
    ],
  },
];

export const FACTS: readonly Fact[] = [
  {
    label: 'Education',
    value: 'BSc in Computer Science',
    detail: 'Sapir Academic College · 2020',
  },
  {
    label: 'Military service',
    value: 'Combat soldier, Givati Brigade',
    detail: 'IDF · 2007–2010',
  },
  {
    label: 'Languages',
    value: 'Hebrew, English',
    detail: 'Native · Fluent, spoken and written',
  },
];
