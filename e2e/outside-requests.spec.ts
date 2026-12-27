import { ANALYTICS_SCRIPT, expect, test } from './fixtures';
import { interceptOutsideRequests } from './outside-requests';

const ROUTES = [
  '/',
  '/work',
  '/projects',
  '/projects/beat-it',
  '/projects/portfolio',
  '/projects/movie-library',
  '/contact',
  '/does-not-exist',
];

// Each test opens its own context, so the request it plants is caught here and doesn't
// fail the test through the automatic check of fixtures.ts.
for (const route of ROUTES) {
  test(`only a planted request is reported on ${route} (P-07)`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL });
    const outside = await interceptOutsideRequests(context, baseURL!);
    const page = await context.newPage();
    const tracker = page.waitForRequest(ANALYTICS_SCRIPT);
    await page.goto(route);
    await tracker;
    expect(() => outside.verify()).not.toThrow();

    // On the analytics host too: the script is allowed, not its whole host.
    const script = 'https://unexpected.example/widget.js';
    const image = new URL('/pixel.png', ANALYTICS_SCRIPT).href;
    const socket = 'wss://unexpected.example/live';
    await page.evaluate(
      ([scriptUrl, imageUrl, socketUrl]) => {
        document.head.append(Object.assign(document.createElement('script'), { src: scriptUrl }));
        document.body.append(Object.assign(document.createElement('img'), { src: imageUrl }));
        new WebSocket(socketUrl);
      },
      [script, image, socket] as const,
    );
    await expect.poll(() => [...outside.unexpected].sort()).toEqual([script, image, socket].sort());

    expect(() => outside.verify()).toThrow(script);
    expect(() => outside.verify()).toThrow(image);
    expect(() => outside.verify()).toThrow(socket);
    expect(outside.expected).toContain(ANALYTICS_SCRIPT);
    await context.close();
  });
}
