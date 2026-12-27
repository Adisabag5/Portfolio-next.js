import type { Locator, Page } from '@playwright/test';
import { expect, test } from './fixtures';

/*
 * What a visitor sees and what analytics records on each page, checked through the
 * real pages only. So these tests stay the same when components move or are split.
 */

const opacity = (target: Locator) => target.evaluate((el) => getComputedStyle(el).opacity);

/** Every tracked link in `scope`, in page order: its event and its properties by name. */
const trackedLinks = (scope: Locator) =>
  scope.locator('[data-umami-event]').evaluateAll((links) =>
    links.map((link) => ({
      event: link.getAttribute('data-umami-event'),
      properties: Object.fromEntries(
        [...link.attributes]
          .filter(({ name }) => name.startsWith('data-umami-event-'))
          .map(({ name, value }) => [name.slice('data-umami-event-'.length), value]),
      ),
    })),
  );

const shareImage = (page: Page) => page.locator('meta[property="og:image"]').first();

test.describe('titles and share previews', () => {
  for (const [path, title] of [
    ['/work', 'Work — Adi Sabag'],
    ['/projects', 'Projects — Adi Sabag'],
    ['/contact', 'Contact — Adi Sabag'],
    ['/projects/portfolio', 'This Portfolio — Adi Sabag'],
    ['/projects/movie-library', 'Movie Library — Adi Sabag'],
  ] as const) {
    test(`${path} is titled "${title}"`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(title);
    });
  }

  test('a project page shares its own cover and tagline', async ({ page }) => {
    await page.goto('/projects/beat-it');
    await expect(shareImage(page)).toHaveAttribute('content', /\/projects\/beat-it\.jpg$/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /^One drum machine, two clients/,
    );
  });

  test('the home page shares the portfolio picture', async ({ page }) => {
    await page.goto('/');
    await expect(shareImage(page)).toHaveAttribute('content', /\/projects\/portfolio\.jpg$/);
  });
});

test.describe('click names for analytics', () => {
  test('the check sees a renamed property, and ignores the order of attributes', async ({
    page,
  }) => {
    const expected = [
      { event: 'contact-click', properties: { channel: 'gmail', location: 'contact' } },
    ];
    const link = (attributes: string) =>
      page.setContent(`<main><a data-umami-event="contact-click" ${attributes}>Gmail</a></main>`);

    await link('data-umami-event-location="contact" data-umami-event-channel="gmail"');
    expect(await trackedLinks(page.getByRole('main'))).toEqual(expected);

    await link('data-umami-event-target="gmail" data-umami-event-location="contact"');
    expect(await trackedLinks(page.getByRole('main'))).not.toEqual(expected);
  });

  test('contact page', async ({ page }) => {
    await page.goto('/contact');
    expect(await trackedLinks(page.getByRole('main'))).toEqual([
      { event: 'contact-click', properties: { channel: 'linkedin', location: 'contact' } },
      { event: 'contact-click', properties: { channel: 'gmail', location: 'contact' } },
      { event: 'contact-click', properties: { channel: 'whatsapp', location: 'contact' } },
      { event: 'contact-click', properties: { channel: 'call', location: 'contact' } },
    ]);
  });

  test('About, on the home page', async ({ page }) => {
    await page.goto('/');
    expect(await trackedLinks(page.getByRole('main'))).toEqual([
      { event: 'contact-click', properties: { channel: 'phone', location: 'about' } },
      { event: 'contact-click', properties: { channel: 'mail', location: 'about' } },
      { event: 'contact-click', properties: { channel: 'linkedin', location: 'about' } },
    ]);
  });

  test('footer', async ({ page }) => {
    await page.goto('/');
    expect(await trackedLinks(page.getByRole('contentinfo'))).toEqual([
      { event: 'outbound-click', properties: { target: 'linkedin', location: 'footer' } },
      { event: 'outbound-click', properties: { target: 'github', location: 'footer' } },
    ]);
  });

  test('project links', async ({ page }) => {
    await page.goto('/projects/beat-it');
    expect(await trackedLinks(page.getByRole('main'))).toEqual([
      { event: 'project-link', properties: { project: 'beat-it', link: 'View source' } },
      { event: 'project-link', properties: { project: 'beat-it', link: 'Angular edition' } },
    ]);
  });
});

test.describe('project page', () => {
  test('shows the links, technologies, cover and highlights', async ({ page }) => {
    await page.goto('/projects/beat-it');
    const main = page.getByRole('main');

    const source = main.getByRole('link', { name: 'View source' });
    await expect(source).toHaveAttribute('target', '_blank');
    await expect(source).toHaveAttribute('rel', 'noopener');

    // Every technology shows its name; the ones with a logo show that too.
    const technologies = main.getByRole('list').first().getByRole('listitem');
    await expect(technologies).toHaveCount(10);
    await expect(technologies.filter({ hasText: 'Next.js' }).locator('img')).toHaveCount(1);
    await expect(technologies.filter({ hasText: 'Tone.js' }).locator('img')).toHaveCount(0);

    await expect(main.getByRole('img', { name: 'Beat It — screenshot' })).toBeAttached();
    await expect(main.getByRole('list').nth(1).getByRole('listitem')).toHaveCount(4);
  });

  test('its blocks share one centred column', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/projects/beat-it');

    const blocks = await page.locator('main article > *').evaluateAll((elements) =>
      elements.map((el) => {
        const { left, right, width } = el.getBoundingClientRect();
        const space = document.documentElement.clientWidth;
        return { width, centred: Math.abs(left - (space - right)) < 1 };
      }),
    );
    expect(blocks).toEqual(Array(4).fill({ width: 760, centred: true }));
  });
});

test.describe('animation', () => {
  test.beforeEach(async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  });

  test('a block fades in when it scrolls into view', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 500 });
    await page.goto('/projects/beat-it');
    const block = page
      .locator('[data-reveal]')
      .filter({ has: page.getByRole('heading', { name: 'Why build it twice' }) });

    await expect(page.locator('html')).toHaveAttribute('data-hydrated', '');
    expect(await opacity(block)).toBe('0');
    await block.scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 400);
    await expect.poll(() => opacity(block)).toBe('1');
  });

  for (const path of ['/', '/work', '/projects', '/projects/beat-it', '/contact']) {
    test(`${path}: items of a list appear one after another`, async ({ page }) => {
      await page.goto(path);
      const lists = await page.locator('[data-stagger]').evaluateAll((elements) =>
        elements.map((el) => ({
          items: el.children.length,
          delays: [...el.children].map((item) => parseFloat(getComputedStyle(item).animationDelay)),
        })),
      );
      expect(lists.length).toBeGreaterThan(0);
      for (const { items, delays } of lists) {
        expect(items).toBeGreaterThan(1);
        expect(delays).toEqual(delays.toSorted((a, b) => a - b));
        expect(new Set(delays).size).toBe(items);
      }
    });
  }

  test('scroll animations stay on after the 4-second failsafe', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-hydrated', '');
    await page.clock.fastForward(5000);
    await expect(page.locator('html')).toHaveClass(/(^| )js( |$)/);
  });

  test('the spotlight follows the cursor over the next-project link', async ({ page }) => {
    await page.goto('/projects/beat-it');
    const link = page.getByRole('link', { name: /Next project/ });
    await link.hover({ position: { x: 20, y: 20 } });
    await link.hover({ position: { x: 60, y: 30 } });
    // hover() measures from inside the 1px border, --mx from its outer edge.
    await expect.poll(() => link.evaluate((el) => el.style.getPropertyValue('--mx'))).toBe('61px');
  });
});

test.describe('styles that depend on their order', () => {
  test('the CV button keeps its own size', async ({ page }) => {
    const button = page.getByRole('link', { name: 'Download CV' });
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    await expect(button).toHaveCSS('padding', '10px 18px');
    await page.setViewportSize({ width: 600, height: 720 });
    await expect(button).toHaveCSS('padding', '9px');
  });

  test('the work figure fades, then hides, as the screen narrows', async ({ page }) => {
    await page.goto('/work');
    const figure = page.locator('main section > img');
    for (const [width, display, opacityValue] of [
      [1280, 'block', '0.94'],
      [1000, 'block', '0.4'],
      [800, 'none', '0.4'],
    ] as const) {
      await page.setViewportSize({ width, height: 800 });
      await expect(figure).toHaveCSS('opacity', opacityValue);
      expect(await figure.evaluate((el) => getComputedStyle(el).display)).toBe(display);
    }
  });

  test('the nav gets a background once the page scrolls', async ({ page }) => {
    await page.goto('/work');
    const nav = page.getByRole('navigation', { name: 'Main' });
    await expect(nav).toHaveCSS('box-shadow', 'none');
    await page.mouse.wheel(0, 300);
    await expect(nav).not.toHaveCSS('box-shadow', 'none');
  });
});
