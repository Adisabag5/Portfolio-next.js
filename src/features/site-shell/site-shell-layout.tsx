import type { ReactNode } from 'react';
import { Analytics } from '@/features/site-shell/components/analytics/analytics';
import { Footer } from '@/features/site-shell/components/footer/footer';
import { HydratedMark } from '@/features/site-shell/components/hydrated-mark/hydrated-mark';
import { PointerEffects } from '@/features/site-shell/components/pointer-effects/pointer-effects';
import { RouteFocus } from '@/features/site-shell/components/route-focus/route-focus';
import { SiteNav } from '@/features/site-shell/components/site-nav/site-nav';
import { themeBootScript } from '@/features/site-shell/utils/theme-boot';

/** The frame around every page. The pages come in as children, so they stay Server Components. */
export function SiteShellLayout({ children }: { readonly children: ReactNode }) {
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
        <HydratedMark />
        <PointerEffects />
        <Analytics />
      </body>
    </html>
  );
}
