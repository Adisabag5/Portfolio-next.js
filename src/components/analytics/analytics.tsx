import Script from 'next/script';
import { UMAMI_DOMAINS, UMAMI_SCRIPT_URL, UMAMI_WEBSITE_ID } from '@/lib/analytics';

/**
 * Loads the Umami tracker after the page is interactive. It records page views
 * (including client-side navigation), referrers, country and device, plus the
 * click events marked with track(). Respects Do Not Track. Renders nothing when
 * no website ID is configured.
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
