export interface PageLink {
  readonly label: string;
  readonly path: string;
}

/** The site's main pages, in the order the nav and the footer show them. */
export const PAGE_LINKS: readonly PageLink[] = [
  { label: 'Work', path: '/work' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];
