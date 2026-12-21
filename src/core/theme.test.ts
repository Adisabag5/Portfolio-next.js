import { describe, expect, it, vi } from 'vitest';
import { stubMatchMedia } from '@/testing/match-media';
import { DARK_QUERY, HYDRATED_ATTR, parseTheme, resolveTheme, themeBootScript } from './theme';

describe('parseTheme', () => {
  it('accepts only light and dark', () => {
    expect(parseTheme('light')).toBe('light');
    expect(parseTheme('dark')).toBe('dark');
    expect(parseTheme('Dark')).toBeNull();
    expect(parseTheme('')).toBeNull();
    expect(parseTheme(null)).toBeNull();
  });
});

describe('resolveTheme', () => {
  it('prefers the stored choice over the OS', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
  });

  it('follows the OS when nothing is stored', () => {
    expect(resolveTheme(null, true)).toBe('dark');
    expect(resolveTheme(null, false)).toBe('light');
  });
});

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
