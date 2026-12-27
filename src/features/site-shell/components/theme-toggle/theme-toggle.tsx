'use client';

import { useSyncExternalStore } from 'react';
import { Icon } from '@/components/ui/icon/icon';
import { getTheme, setTheme, subscribeTheme } from '@/browser/theme';
import type { Theme } from '@/core/theme';
import styles from './theme-toggle.module.scss';

const serverTheme = (): Theme | null => null;

export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme | null>(subscribeTheme, getTheme, serverTheme);
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={styles['theme-toggle']}
      aria-pressed={theme === null ? undefined : isDark}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <Icon name={isDark ? 'sun' : 'moon'} size={17} />
    </button>
  );
}
