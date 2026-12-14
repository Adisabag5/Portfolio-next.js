/**
 * Privacy-friendly analytics with Umami (https://umami.is): no cookies, no
 * personal data, so no consent banner. Tracking stays off until
 * NEXT_PUBLIC_UMAMI_WEBSITE_ID is set at build time (see .env.example).
 */
export const UMAMI_WEBSITE_ID = process.env['NEXT_PUBLIC_UMAMI_WEBSITE_ID'] ?? '';
export const UMAMI_SCRIPT_URL =
  process.env['NEXT_PUBLIC_UMAMI_SCRIPT_URL'] ?? 'https://cloud.umami.is/script.js';
/** Only these hosts report, so local development and previews never count as visits. */
export const UMAMI_DOMAINS =
  process.env['NEXT_PUBLIC_UMAMI_DOMAINS'] ?? 'adisabag.dev,www.adisabag.dev';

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
