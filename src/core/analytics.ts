/**
 * Privacy-friendly analytics with Umami (https://umami.is): no cookies, no
 * personal data, so no consent banner. The website ID is public (it ships in
 * every page), so it lives here; an environment variable can override it.
 */
import { SITE_URL } from './site';

/** The adisabag.vercel.app site in Umami Cloud. */
const DEFAULT_WEBSITE_ID = '01cfb8d3-98fc-4a55-9e1f-c38362d50e3b';

export const UMAMI_WEBSITE_ID = process.env['NEXT_PUBLIC_UMAMI_WEBSITE_ID'] || DEFAULT_WEBSITE_ID;
export const UMAMI_SCRIPT_URL =
  process.env['NEXT_PUBLIC_UMAMI_SCRIPT_URL'] ?? 'https://cloud.umami.is/script.js';
/** Only the site's own host reports, so local runs and preview deployments never count. */
export const UMAMI_DOMAINS = process.env['NEXT_PUBLIC_UMAMI_DOMAINS'] ?? new URL(SITE_URL).host;

export type TrackedEvent = 'cv-download' | 'contact-click' | 'outbound-click' | 'project-link';

/**
 * Data attributes that make Umami record a click as a named event, with optional
 * properties: `<a {...track('cv-download', { location: 'nav' })}>`.
 * They do nothing when analytics is off.
 */
type EventAttributes = Record<`data-umami-event${string}`, string>;

export function track(
  event: TrackedEvent,
  properties: Readonly<Record<string, string>> = {},
): EventAttributes {
  const attributes: EventAttributes = { 'data-umami-event': event };
  for (const [key, value] of Object.entries(properties)) {
    attributes[`data-umami-event-${key}`] = value;
  }
  return attributes;
}
