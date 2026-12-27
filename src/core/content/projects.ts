import { SITE_URL } from '@/core/site';
import type { Project, UpcomingProject } from './types';

export const PROJECTS: readonly Project[] = [
  {
    slug: 'beat-it',
    name: 'Beat It',
    tagline: 'One drum machine, two clients: Angular and React + Next.js on a single NestJS API.',
    summary:
      'A browser drum machine that looks and feels like a hardware mixer: eight tracks by sixteen steps, synthesised voices, per-step pitch, and accounts that keep your saved beats. One product and one NestJS + MySQL API, with two clients. The Angular edition is the spec, and the React 19 + Next.js 16 edition is built alongside it, each one written the way its framework intends.',
    year: '2026',
    role: 'Design & build',
    featured: true,
    cover: '/projects/beat-it.jpg',
    stack: [
      'React',
      'Next.js',
      'Angular',
      'TypeScript',
      'NestJS',
      'MySQL',
      'Tone.js',
      'Tailwind CSS',
      'Vitest',
      'Playwright',
    ],
    // TODO: swap in the Beat It live demo and the beat-it-react repo once they are public.
    links: [
      { label: 'View source', url: 'https://github.com/Adisabag5', icon: 'github' },
      {
        label: 'Angular edition',
        url: 'https://github.com/Adisabag5/visual-sequencer',
        icon: 'github',
      },
    ],
    highlights: [
      'A beat saved in either client opens in the other: one versioned save format, one API',
      'React edition on Next.js 16 App Router: Server Components for pages, the mixer as a client island',
      'Playhead and audio state read through useSyncExternalStore, never copied into state by an effect',
      'Tone.js lives in one folder behind an engine contract and loads only in the browser',
    ],
    sections: [
      {
        heading: 'Why build it twice',
        body: [
          'Beat It started as an Angular app. Building the same product again in React and Next.js is the most honest way I know to compare the two: same features, same design, same backend, so every difference in the code comes from the framework and not from the product.',
          'The rule is no line-by-line translation. Where React wants something done differently, it gets done the React way and the difference gets written down. The framework-free core (constants, the saved-state format, pitch math) is shared with its tests, and both clients read and write the same versioned SavedState, so a beat saved in one opens in the other.',
        ],
      },
      {
        heading: 'The React + Next.js edition',
        body: [
          'Next.js 16 with the App Router, React 19 and strict TypeScript, styled with Tailwind v4 on top of the same design tokens. Pages, layout and data loading are Server Components. The mixer is a client island loaded with dynamic import and ssr turned off, so window, localStorage and the audio context are always there when it runs.',
          'Sequencer state is a useReducer behind Context, with pure reducers that are unit-tested on their own. Anything that lives outside React, like the playhead and the audio engine status, comes in through useSyncExternalStore. The React Compiler is off on purpose: re-renders get found in the Profiler and fixed by hand, with a comment saying what each memo is for.',
        ],
      },
      {
        heading: 'Next.js where it earns its place',
        body: [
          'Accounts go through Next Route Handlers that sit in front of the Nest API as a backend-for-frontend, so the refresh cookie stays on the server side of the boundary. The Beats page is a Server Component tree with Suspense, loading and error states, and useOptimistic so rename and delete feel instant.',
          'The Nest backend is shared by both clients: NestJS 11, TypeORM and MySQL, JWT access tokens with rotating refresh tokens, and one error shape across every route.',
        ],
      },
      {
        heading: 'Timing is not a UI problem',
        body: [
          'Nothing schedules sound with setInterval or setTimeout. Both suffer the same main-thread jitter that makes animation stutter, and at 118 BPM a few milliseconds of drift per step is audible right away.',
          'The engine schedules against the audio clock with a lookahead window, queuing events slightly ahead of when they must sound. The playhead on screen follows that clock. Neither Angular nor React ever drives the sound from a render; they only show where the music already is.',
        ],
      },
      {
        heading: 'A hardware mixer, not a web form',
        body: [
          'The redesign turned the app into a piece of hardware: a dark chassis with corner screws, LCD displays, glowing step pads, knobs for tempo, track volume and step pitch, and a pink underglow under the whole panel. Space Grotesk for the interface, Space Mono for displays and screen-printed labels.',
          'The underglow had one real bug worth remembering. The light has to sit outside any element with overflow set, or the blur gets clipped into a hard-edged box. The mixer scrolls sideways on narrow screens rather than squashing the pads, so the glow lives on a stage element around the scroller.',
        ],
      },
    ],
  },

  {
    slug: 'portfolio',
    name: 'This Portfolio',
    tagline: 'A statically exported Next.js site where only the interactive parts ship JavaScript.',
    summary:
      'A personal site built as an engineering exercise. Next.js 16 App Router and React 19, exported to plain HTML at build time. Pages are Server Components, and only the nav, the theme toggle and the scroll reveals run on the client. It was first built in zoneless Angular 21 and then rebuilt in React with the same design.',
    year: '2026',
    role: 'Design & build',
    featured: true,
    cover: '/projects/portfolio.jpg',
    stack: ['React', 'Next.js', 'TypeScript', 'Sass'],
    links: [
      {
        label: 'View source',
        url: 'https://github.com/Adisabag5/Portfolio-next.js',
        icon: 'github',
      },
      { label: 'Live site', url: SITE_URL, icon: 'external-link' },
    ],
    highlights: [
      'Every route prerendered to static HTML, with no fetch before first paint',
      'Server Components by default, client islands only where there is state',
      'Theme applied before first paint, following the OS until you pick one',
      'One token file drives every colour, space and shadow',
    ],
    sections: [
      {
        heading: 'Server first, client where it counts',
        body: [
          'Every page is a Server Component rendered once, at build time, into static HTML. The JavaScript that reaches the browser is the router plus three small islands: the nav (active link and scroll state), the theme toggle, and the reveal wrapper that fades sections in.',
          'Project pages come from generateStaticParams, with dynamicParams off, so an unknown slug is a real 404 and not a page that renders empty.',
        ],
      },
      {
        heading: 'Same design, second framework',
        body: [
          'The first version was Angular 21, zoneless and signal-driven. Porting it was a good map of how the two frameworks think. Signal services for the theme and scroll position became small external stores read with useSyncExternalStore. The reveal directive became a client component that wraps server-rendered children. Route-level lazy loading needed no code at all, because the App Router splits per route by default.',
        ],
      },
      {
        heading: 'No theme flash',
        body: [
          'A tiny inline script in the document head sets the theme before the first paint, from the saved choice or the OS setting. The toggle then reads the theme from the document through useSyncExternalStore, so React agrees with what is already on screen instead of guessing on the server and correcting itself after hydration.',
        ],
      },
      {
        heading: 'One source of truth for design',
        body: [
          'Every colour, radius, shadow and spacing step lives once, as a CSS custom property, in a single tokens file. Component styles are CSS Modules that reference var(--token) and never a hex value or a hardcoded gap.',
          'That is what made the port cheap: the tokens file moved across untouched, and the dark theme came with it.',
        ],
      },
    ],
  },

  {
    slug: 'movie-library',
    name: 'Movie Library',
    tagline: 'A TMDB browser where every shareable piece of state lives in the URL.',
    summary:
      'A movie and series browser built on the TMDB API: browse, filter, search, and keep a personal collection that survives a reload. React 19 with a strict split between server state and client state, and any view reproducible from its URL alone.',
    year: '2026',
    role: 'Design & build',
    featured: true,
    cover: '/projects/movie-library.jpg',
    stack: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Vitest'],
    links: [
      { label: 'View source', url: 'https://github.com/Adisabag5/movie-library', icon: 'github' },
      { label: 'Live demo', url: 'https://movie-library-psi.vercel.app/', icon: 'external-link' },
    ],
    highlights: [
      'TanStack Query owns the network; Zustand owns the one thing that is not',
      'Page, filters and search live in the URL, so links and back/forward just work',
      'One queryOptions factory per resource, so a key and its fetcher cannot drift',
      '44 tests at 84% statement coverage, driving the real query and HTTP layers',
    ],
    sections: [
      {
        heading: 'Server state and client state are different problems',
        body: [
          'TanStack Query owns everything that arrives over the network; Zustand owns the one thing that does not, which is the saved collection. Drawing that line first meant there is no hand-rolled useEffect-plus-useState fetching anywhere in the codebase, and no component holding a half-copy of something the cache already knows.',
          'The correctness detail that matters is cache keys. Each resource gets exactly one queryOptions() factory, so its key and its fetcher are written together, once. Before that, the home page and the browse page were fetching the same URL into two different cache entries. It is the kind of bug that never throws; it just quietly doubles your requests.',
        ],
      },
      {
        heading: 'The URL is the state',
        body: [
          'Page, filters and search are all query parameters. A refresh, a back button press or a pasted link all reproduce the same view, because there is no second copy of that state hiding in a component.',
          'Search is the one place where the input is deliberately not purely controlled. A local draft updates on every keystroke so typing stays responsive, while the URL holds only the committed value, written with replace so that searching does not bury the back button under one history entry per character.',
        ],
      },
      {
        heading: 'Working around what TMDB will not do',
        body: [
          'TMDB has no endpoint that does text search and structured filtering at the same time. Rather than pretend otherwise, the app treats them as mutually exclusive modes: once there is a search term it calls /search and visibly disables the filters with an explanation, instead of leaving controls that silently stop mattering.',
          'Genres are a similar story. Movie and TV genre IDs are not the same list. Film has Action as 28, television has Action & Adventure as 10759, and only eight IDs overlap at all. Multiple genres also have to be joined with a pipe instead of a comma, because TMDB reads a comma as AND and would return almost nothing.',
        ],
      },
      {
        heading: 'Failure modes, decided up front',
        body: [
          'The TMDB fetcher takes a required AbortSignal, not an optional one. That is a small type-level decision with a real consequence: an uncancellable request is not something you can accidentally write, so a stale response overwriting a newer one is impossible by construction.',
          'Errors carry their HTTP status on a custom TmdbError, which lets the retry policy tell the difference between "this id does not exist" and "the server is having a bad day". A 404 never retries, a 5xx does. The persisted collection needed the same kind of care: Zustand persist without a migrate function silently wipes stored state the first time a version number moves.',
        ],
      },
      {
        heading: 'Accessibility was measured, not assumed',
        body: [
          'Every colour pair is checked against WCAG AA by measuring it instead of judging by eye, which caught two failures during a rebrand that looked perfectly fine on screen: button text on the accent colour at 3.53, and card titles on paper at 4.43. They ship at 5.17 and 5.76.',
          'The custom controls hide the native inputs instead of replacing them, so semantics, keyboard behaviour and focus all still come from the browser. Animation follows the same instinct: CSS plus a small IntersectionObserver hook, no library. The hook fails open, so a visitor gets un-animated content instead of content that never appears.',
        ],
      },
    ],
  },
];

export const UPCOMING: readonly UpcomingProject[] = [
  {
    name: 'Sourcely',
    tagline: 'Multi-tenant document Q&A that answers from your own files, with citations.',
    stage: 'In build',
    progress: 30,
    stack: ['React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Docker'],
  },
];

const STACK_LOGOS: Readonly<Record<string, string>> = {
  angular: 'angular.svg',
  react: 'react.svg',
  'next.js': 'nextjs.svg',
  typescript: 'typescript.svg',
  'node.js': 'nodejs.svg',
  express: 'express.svg',
  nestjs: 'nestjs.svg',
  mysql: 'mysql.svg',
  postgresql: 'postgresql.svg',
  rxjs: 'rxjs.svg',
  scss: 'sass.svg',
  sass: 'sass.svg',
  vite: 'vite.svg',
  'tanstack query': 'tanstack-query.svg',
  'tailwind css': 'tailwind.svg',
  vitest: 'vitest.svg',
  playwright: 'playwright.svg',
  docker: 'docker.svg',
  aws: 'aws.svg',
  jenkins: 'jenkins.svg',
  java: 'java.svg',
  'redux toolkit': 'redux.svg',
  redux: 'redux.svg',
  echarts: 'echarts.svg',
  ngrx: 'ngrx.svg',
  nx: 'nx.svg',
  solr: 'solr.svg',
  jest: 'jest.svg',
  gcp: 'gcp.svg',
  'google cloud': 'gcp.svg',
  'github actions': 'github-actions.svg',
  'claude code': 'claude.svg',
  cursor: 'cursor.svg',
  linux: 'linux.svg',
};

export function logoFor(tech: string): string | undefined {
  const file = STACK_LOGOS[tech.toLowerCase()];
  return file ? `/logos/${file}` : undefined;
}

export function projectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function projectAfter(slug: string): Project | undefined {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return index === -1 ? undefined : PROJECTS[(index + 1) % PROJECTS.length];
}

export const FEATURED = PROJECTS.filter((project) => project.featured);
