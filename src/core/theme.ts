export type Theme = 'light' | 'dark';

/** localStorage key of the visitor's own choice. */
export const THEME_STORAGE_KEY = 'theme';
export const DARK_QUERY = '(prefers-color-scheme: dark)';

/** Set on <html> by <PointerEffects> (mounted in the root layout) once the app has hydrated. */
export const HYDRATED_ATTR = 'data-hydrated';

/** A stored value counts only if it is a theme; anything else means "follow the OS". */
export function parseTheme(value: string | null | undefined): Theme | null {
  return value === 'light' || value === 'dark' ? value : null;
}

/** The theme to show: the visitor's choice if there is one, else the OS setting. */
export function resolveTheme(stored: Theme | null, systemPrefersDark: boolean): Theme {
  return stored ?? (systemPrefersDark ? 'dark' : 'light');
}
