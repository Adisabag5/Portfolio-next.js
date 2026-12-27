import { test as base } from '@playwright/test';
import { interceptOutsideRequests, type OutsideRequests } from './outside-requests';

export { expect } from '@playwright/test';
export { ANALYTICS_SCRIPT } from './outside-requests';

/**
 * Every test runs offline from the real world (P-01), and fails when it ends if a page
 * asked for anything outside except the analytics script (P-07). So the tests never count
 * visits in Umami, never depend on its uptime, and still see the page's console errors.
 */
export const test = base.extend<{ outside: OutsideRequests }>({
  outside: [
    async ({ context, baseURL }, use) => {
      if (!baseURL) throw new Error('playwright.config.ts must set use.baseURL');
      const outside = await interceptOutsideRequests(context, baseURL);
      await use(outside);
      outside.verify();
    },
    { auto: true },
  ],
});
