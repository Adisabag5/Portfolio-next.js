import Script from 'next/script';
import { DEFAULT_UMAMI_SCRIPT_URL } from '@/core/analytics';
import { SITE_URL } from '@/core/site';

/*
 * Privacy-friendly analytics with Umami (https://umami.is): no cookies, no
 * personal data, so no consent banner. The website ID is public (it ships in
 * every page), so it lives here; a NEXT_PUBLIC_ variable can override it at build
 * time (see .env.example).
 */

/** The adisabag.vercel.app site in Umami Cloud. */
const DEFAULT_WEBSITE_ID = '01cfb8d3-98fc-4a55-9e1f-c38362d50e3b';

const UMAMI_WEBSITE_ID = process.env['NEXT_PUBLIC_UMAMI_WEBSITE_ID'] || DEFAULT_WEBSITE_ID;
const UMAMI_SCRIPT_URL = process.env['NEXT_PUBLIC_UMAMI_SCRIPT_URL'] ?? DEFAULT_UMAMI_SCRIPT_URL;
/** Only the site's own host reports, so local runs and preview deployments never count. */
const UMAMI_DOMAINS = process.env['NEXT_PUBLIC_UMAMI_DOMAINS'] ?? new URL(SITE_URL).host;

/**
 * Loads the Umami tracker after the page is interactive. It records page views
 * (including client-side navigation), referrers, country and device, plus the
 * click events marked with track() from `@/core/analytics`. Respects Do Not Track.
 * Renders nothing when no website ID is configured.
 */
export function Analytics() {
  if (!UMAMI_WEBSITE_ID) return null;

  return (
    <Script
      src={UMAMI_SCRIPT_URL}
      data-website-id={UMAMI_WEBSITE_ID}
      data-domains={UMAMI_DOMAINS}
      data-do-not-track="true"
      strategy="afterInteractive"
    />
  );
}
