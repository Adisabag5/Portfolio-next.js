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

/** Runs before first paint (inlined in the document head) so there is no theme flash. */
export const themeBootScript = `(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var stored = null;
  try { stored = localStorage.getItem('${THEME_STORAGE_KEY}'); } catch (e) {}
  root.dataset.theme = stored === 'light' || stored === 'dark'
    ? stored
    : matchMedia('${DARK_QUERY}').matches ? 'dark' : 'light';
  // Failsafe: if the app has not hydrated in time, drop the js class so content
  // hidden for scroll reveals is shown anyway.
  setTimeout(function () {
    if (!root.hasAttribute('${HYDRATED_ATTR}')) root.classList.remove('js');
  }, 4000);
})();`;
