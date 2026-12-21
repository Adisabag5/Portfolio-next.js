import 'client-only';
import { DARK_QUERY, THEME_STORAGE_KEY, parseTheme, resolveTheme, type Theme } from '@/core/theme';

const listeners = new Set<() => void>();

function readPreference(): Theme | null {
  try {
    return parseTheme(localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    // Safari private mode rejects reads; fall back to the system preference.
    return null;
  }
}

function systemTheme(): Theme {
  return resolveTheme(null, matchMedia(DARK_QUERY).matches);
}

function apply(theme: Theme): void {
  const root = document.documentElement;
  root.dataset.theme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
  if (meta && bg) meta.setAttribute('content', bg);

  listeners.forEach((listener) => listener());
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);

  // Follow the OS live until the visitor picks a theme themselves.
  const query = matchMedia(DARK_QUERY);
  const onSystemChange = () => {
    if (readPreference() === null) apply(systemTheme());
  };
  query.addEventListener('change', onSystemChange);

  return () => {
    listeners.delete(listener);
    query.removeEventListener('change', onSystemChange);
  };
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Safari private mode rejects writes; the theme still applies for this visit.
  }
  apply(theme);
}
