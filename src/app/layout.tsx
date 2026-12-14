import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/anybody/standard.css';
import '@fontsource-variable/schibsted-grotesk';
import './globals.scss';
import { Analytics } from '@/components/analytics/analytics';
import { Footer } from '@/components/footer/footer';
import { PointerEffects } from '@/components/pointer-effects/pointer-effects';
import { RouteFocus } from '@/components/route-focus/route-focus';
import { SiteNav } from '@/components/site-nav/site-nav';
import { PROFILE } from '@/data/profile';
import { SITE_URL } from '@/lib/site';
import { themeBootScript } from '@/lib/theme';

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
  return (
    // The boot script sets data-theme and the js class before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <div className="app-bg" aria-hidden="true">
          <div className="app-light" />
        </div>
        <div className="scroll-progress" aria-hidden="true" />
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <SiteNav />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <RouteFocus />
        <PointerEffects />
        <Analytics />
      </body>
    </html>
  );
}
