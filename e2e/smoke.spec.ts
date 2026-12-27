import type { Page } from '@playwright/test';
import { ANALYTICS_SCRIPT, expect, test } from './fixtures';

/** Fails the test on any uncaught error or console error (e.g. a hydration mismatch). */
function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  return errors;
}

test('home page renders and links to work and contact', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/');

  await expect(page).toHaveTitle('Adi Sabag — Full Stack Developer');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Hi, it’s me\s+Adi/);
  await expect(page.getByRole('link', { name: 'View Work' })).toHaveAttribute('href', '/work');
  await expect(page.getByRole('heading', { name: 'Selected work' })).toBeVisible();

  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link', { name: 'Home', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  expect(errors).toEqual([]);
});

test('projects list opens a project page', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/projects');

  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Things I’ve built');
  const cards = page.getByRole('main').getByRole('link', { name: /Movie Library/ });
  await expect(cards).toHaveCount(1);

  await cards.click();
  await expect(page).toHaveURL('/projects/movie-library');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Movie Library');
  await expect(
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Projects' }),
  ).toHaveAttribute('aria-current', 'page');
  expect(errors).toEqual([]);
});

test('project detail shows its write-up and links to the next project', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/projects/beat-it');

  await expect(page).toHaveTitle('Beat It — Adi Sabag');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Beat It');
  await expect(page.getByRole('heading', { level: 2, name: 'Why build it twice' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'All projects' })).toHaveAttribute(
    'href',
    '/projects',
  );

  await page.getByRole('link', { name: /Next project/ }).click();
  await expect(page).toHaveURL('/projects/portfolio');
  expect(errors).toEqual([]);
});

test('an unknown address is a real 404 page', async ({ page }) => {
  const response = await page.goto('/projects/does-not-exist');

  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page went missing');
  await page.getByRole('link', { name: 'Back home' }).click();
  await expect(page).toHaveURL('/');
});

test('theme toggle switches theme and the choice survives a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();

  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('theme follows the OS until the visitor chooses', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('keyboard: skip link, then navigation moves focus to the new page', async ({ page }) => {
  await page.goto('/');

  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();

  const workLink = page.getByRole('navigation', { name: 'Main' }).getByRole('link', {
    name: 'Work',
  });
  await workLink.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/work');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Where I’ve shipped');
  await expect(page.locator('main')).toBeFocused();
});

test('analytics: the tracker is requested, but never reaches Umami (P-01)', async ({
  page,
  outside,
}) => {
  const errors = watchErrors(page);
  const tracker = page.waitForRequest(ANALYTICS_SCRIPT);
  await page.goto('/');
  await tracker;
  expect(outside.expected).toContain(ANALYTICS_SCRIPT);
  expect(outside.unexpected).toEqual([]);
  expect(errors).toEqual([]);
});

test('reduced motion: everything shows at once, with no delays and no tilt (P-03)', async ({
  page,
}) => {
  const errors = watchErrors(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  // The styles apply on the first frame, which can come after the page has loaded.
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );

  // Every animated block, including ones far below the fold that were never
  // scrolled into view, is fully shown with no delay.
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-stagger] > *')]
      .map((el) => getComputedStyle(el))
      .filter(
        (style) =>
          style.opacity !== '1' || style.animationDelay.split(', ').some((d) => d !== '0s'),
      )
      .map((style) => `${style.opacity} ${style.animationDelay}`),
  );
  expect(hidden).toEqual([]);

  // Hovering a tilting card leaves it flat.
  const card = page.locator('[data-tilt]').first();
  await card.scrollIntoViewIfNeeded();
  await card.hover({ position: { x: 20, y: 20 } });
  await page.mouse.move(40, 40);
  await card.hover({ position: { x: 30, y: 30 } });
  expect(await card.evaluate((el) => el.style.getPropertyValue('--rx'))).toBe('');
  expect(errors).toEqual([]);
});

test('with motion: a hovered card tilts (the reduced-motion test above means something)', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const card = page.locator('[data-tilt]').first();
  await card.scrollIntoViewIfNeeded();
  await card.hover({ position: { x: 20, y: 20 } });
  await card.hover({ position: { x: 30, y: 30 } });
  await expect.poll(() => card.evaluate((el) => el.style.getPropertyValue('--rx'))).not.toBe('');
});
