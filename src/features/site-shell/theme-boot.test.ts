import { describe, expect, it, vi } from 'vitest';
import { DARK_QUERY, HYDRATED_ATTR } from '@/core/theme';
import { stubMatchMedia } from '@/testing/match-media';
import { themeBootScript } from './theme-boot';

describe('themeBootScript', () => {
  const root = document.documentElement;
  // The page inlines this string in <head>; the test runs the same string.
  // eslint-disable-next-line @typescript-eslint/no-implied-eval -- it is our own constant
  const boot = new Function(themeBootScript) as () => void;

  it('applies the stored theme and marks the page as running JS', () => {
    localStorage.setItem('theme', 'dark');
    boot();
    expect(root.dataset.theme).toBe('dark');
    expect(root.classList.contains('js')).toBe(true);
  });

  it('picks the OS theme when nothing is stored', () => {
    stubMatchMedia({ [DARK_QUERY]: false });
    boot();
    expect(root.dataset.theme).toBe('light');
  });

  it('runs even where storage refuses to be read', () => {
    stubMatchMedia({ [DARK_QUERY]: true });
    const spy = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    try {
      boot();
      expect(root.dataset.theme).toBe('dark');
    } finally {
      spy.mockRestore();
    }
  });

  it('follows the OS when nothing valid is stored', () => {
    stubMatchMedia({ [DARK_QUERY]: true });
    localStorage.setItem('theme', 'purple');
    boot();
    expect(root.dataset.theme).toBe('dark');
  });

  it('drops the js class if the app has not hydrated after 4 s, so content is never hidden', () => {
    vi.useFakeTimers();
    try {
      boot();
      vi.advanceTimersByTime(4000);
      expect(root.classList.contains('js')).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });

  it('keeps the js class once the app has hydrated', () => {
    vi.useFakeTimers();
    try {
      boot();
      root.setAttribute(HYDRATED_ATTR, '');
      vi.advanceTimersByTime(4000);
      expect(root.classList.contains('js')).toBe(true);
    } finally {
      root.removeAttribute(HYDRATED_ATTR);
      vi.useRealTimers();
    }
  });
});
