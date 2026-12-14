export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

const listeners = new Set<() => void>();

function readPreference(): Theme | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    // Safari private mode rejects reads; fall back to the system preference.
    return null;
  }
}

function systemTheme(): Theme {
  return matchMedia(DARK_QUERY).matches ? 'dark' : 'light';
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
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Safari private mode rejects writes; the theme still applies for this visit.
  }
  apply(theme);
}

/** Runs before first paint (inlined in the document head) so there is no theme flash. */
/** Set on <html> by <PointerEffects> (mounted in the root layout) once the app has hydrated. */
export const HYDRATED_ATTR = 'data-hydrated';

export const themeBootScript = `(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var stored = null;
  try { stored = localStorage.getItem('${STORAGE_KEY}'); } catch (e) {}
  root.dataset.theme = stored === 'light' || stored === 'dark'
    ? stored
    : matchMedia('${DARK_QUERY}').matches ? 'dark' : 'light';
  // Failsafe: if the app has not hydrated in time, drop the js class so content
  // hidden for scroll reveals is shown anyway.
  setTimeout(function () {
    if (!root.hasAttribute('${HYDRATED_ATTR}')) root.classList.remove('js');
  }, 4000);
})();`;
