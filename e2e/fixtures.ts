import { test as base } from '@playwright/test';

export { expect } from '@playwright/test';

/** Umami's tracker, as the site loads it in production builds. */
export const UMAMI_SCRIPT = 'https://cloud.umami.is/script.js';

/**
 * Every test runs offline from the real world (P-01): a request to any host but
 * the local server is answered here with an empty response and recorded in
 * `outside`. So the tests never count visits in Umami, never depend on its
 * uptime, and still see the page's own console errors.
 */
export const test = base.extend<{ outside: string[] }>({
  outside: [
    async ({ context }, use) => {
      const outside: string[] = [];
      await context.route(
        (url) => url.hostname !== 'localhost' && url.hostname !== '127.0.0.1',
        (route) => {
          const url = route.request().url();
          outside.push(url);
          return route.fulfill(
            url.endsWith('.js')
              ? { status: 200, contentType: 'text/javascript', body: '' }
              : { status: 204 },
          );
        },
      );
      await use(outside);
    },
    { auto: true },
  ],
});
