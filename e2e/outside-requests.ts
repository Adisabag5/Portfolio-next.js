import type { BrowserContext } from '@playwright/test';
import { DEFAULT_UMAMI_SCRIPT_URL } from '@/core/analytics';

/** The tracker this build loads. Build and test with the same NEXT_PUBLIC_UMAMI_SCRIPT_URL. */
export const ANALYTICS_SCRIPT =
  process.env['NEXT_PUBLIC_UMAMI_SCRIPT_URL'] ?? DEFAULT_UMAMI_SCRIPT_URL;

export interface OutsideRequests {
  /** Requests for the analytics script. */
  readonly expected: readonly string[];
  /** Everything else that tried to leave the local server. */
  readonly unexpected: readonly string[];
  /** Throws, naming the addresses, if anything unexpected was requested. */
  verify(): void;
}

/**
 * Answers every request to another origin locally, so nothing reaches the real world
 * (P-01), and records it. Only the exact analytics script is expected (P-07).
 */
export async function interceptOutsideRequests(
  context: BrowserContext,
  siteUrl: string,
): Promise<OutsideRequests> {
  const { host } = new URL(siteUrl);
  const expected: string[] = [];
  const unexpected: string[] = [];
  const isOutside = (url: URL) => /^(http|ws)s?:$/.test(url.protocol) && url.host !== host;

  await context.route(isOutside, (route) => {
    const url = route.request().url();
    if (url === ANALYTICS_SCRIPT) {
      expected.push(url);
      return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
    }
    unexpected.push(url);
    return route.fulfill({ status: 204 });
  });
  // Never connected to a server, so the socket stays local.
  await context.routeWebSocket(isOutside, (socket) => {
    unexpected.push(socket.url());
  });

  return {
    expected,
    unexpected,
    verify() {
      if (unexpected.length === 0) return;
      throw new Error(
        [
          'The page made unexpected outside requests:',
          ...unexpected.map((url) => `  - ${url}`),
          `Only the analytics script is expected: ${ANALYTICS_SCRIPT}`,
          'If one of these is the analytics script, build and run the tests with the same',
          'NEXT_PUBLIC_UMAMI_SCRIPT_URL. Otherwise remove the request.',
        ].join('\n'),
      );
    },
  };
}
