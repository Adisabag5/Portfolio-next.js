import type { Page } from '@playwright/test';
import { expect, test } from './fixtures';

/**
 * Opens the exported page with the app's own scripts blocked, so only the inline boot
 * script can set the theme. Returns the theme at the moment <body> appeared: nothing can
 * be painted before that.
 */
async function themeBeforePaint(page: Page): Promise<string | undefined> {
  await page.route('**/_next/**/*.js', (route) => route.abort());
  await page.addInitScript(() => {
    new MutationObserver((_records, observer) => {
      if (!document.body) return;
      observer.disconnect();
      const root = document.documentElement;
      root.dataset['themeAtBody'] = root.dataset['theme'] ?? 'none';
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto('/');
  return page.evaluate(() => document.documentElement.dataset['themeAtBody']);
}

test('boot script: the saved theme wins over the OS, before the first paint (P-08)', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
  expect(await themeBeforePaint(page)).toBe('dark');
});

test('boot script: follows the OS when nothing is saved (P-08)', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  expect(await themeBeforePaint(page)).toBe('dark');
});

test('boot script: still works when storage is blocked (P-08)', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError');
      },
    });
  });
  expect(await themeBeforePaint(page)).toBe('dark');
});

test('boot script: shows all content if the app never starts (P-08)', async ({ page }) => {
  await themeBeforePaint(page);
  await expect(page.locator('html')).toHaveClass(/\bjs\b/);
  await expect(page.locator('html')).not.toHaveClass(/\bjs\b/, { timeout: 6000 });
  await expect(page.locator('[data-reveal]').last()).toHaveCSS('opacity', '1');
});
