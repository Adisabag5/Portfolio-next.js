import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DARK_QUERY } from '@/core/theme';
import { stubMatchMedia } from '@/testing/match-media';

// P-02: when storage refuses (Safari private mode, blocked cookies), the
// visitor's choice is kept in memory for the visit, so the OS setting can't
// take it back.
describe('theme preference without storage', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
  });
  afterEach(() => vi.restoreAllMocks());

  it('keeps the chosen theme when the OS setting changes', async () => {
    const setSystem = stubMatchMedia({ [DARK_QUERY]: false });
    const { getTheme, setTheme, subscribeTheme } = await import('./theme');
    const stop = subscribeTheme(() => {});
    setTheme('dark');
    expect(getTheme()).toBe('dark');

    setSystem(DARK_QUERY, false);
    expect(getTheme()).toBe('dark');
    stop();
  });

  it('still follows the OS before any choice', async () => {
    const setSystem = stubMatchMedia({ [DARK_QUERY]: false });
    document.documentElement.dataset['theme'] = 'light';
    const { getTheme, subscribeTheme } = await import('./theme');
    const stop = subscribeTheme(() => {});
    setSystem(DARK_QUERY, true);
    expect(getTheme()).toBe('dark');
    stop();
  });
});
