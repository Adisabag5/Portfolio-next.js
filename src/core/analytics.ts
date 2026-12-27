/**
 * Script address and click events for Umami analytics (https://umami.is). The tracker itself is
 * loaded by <Analytics> in the site shell.
 */

/** Umami's tracker script, unless NEXT_PUBLIC_UMAMI_SCRIPT_URL names another one. */
export const DEFAULT_UMAMI_SCRIPT_URL = 'https://cloud.umami.is/script.js';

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
