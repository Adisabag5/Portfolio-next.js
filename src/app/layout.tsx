import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/anybody/standard.css';
import '@fontsource-variable/schibsted-grotesk';
import '@/styles/globals.scss';
import { PROFILE } from '@/core/content/profile';
import { SITE_URL } from '@/core/site';
import { SiteShellLayout } from '@/features/site-shell/site-shell-layout';

const HOME_TITLE = `${PROFILE.name} — ${PROFILE.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s — ${PROFILE.name}` },
  description: PROFILE.description,
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
  },
  openGraph: {
    title: HOME_TITLE,
    description: PROFILE.description,
    url: '/',
    siteName: PROFILE.name,
    images: ['/projects/portfolio.jpg'],
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#f6efe5',
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return <SiteShellLayout>{children}</SiteShellLayout>;
}
