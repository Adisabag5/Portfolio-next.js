import {
  DARK_QUERY,
  HYDRATED_ATTR,
  THEME_STORAGE_KEY,
  parseTheme,
  resolveTheme,
} from '@/core/theme';

/**
 * Runs before first paint (inlined in the document head by <SiteShellLayout>) so
 * there is no theme flash. This module only builds the text of the script, on the
 * server, so it belongs to the site shell and not to the client-only browser/
 * (P-05, P-08). The script picks the theme with the very same parseTheme / resolveTheme the
 * app uses: their source is inlined (they are pure and import nothing), so the
 * rules can't drift apart. Built once, when the static pages are rendered.
 */
export const themeBootScript = `(function () {
  var parseTheme = ${parseTheme.toString()};
  var resolveTheme = ${resolveTheme.toString()};
  var root = document.documentElement;
  root.classList.add('js');
  var stored = null;
  try { stored = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)}); } catch (e) {}
  root.dataset.theme = resolveTheme(parseTheme(stored), matchMedia(${JSON.stringify(DARK_QUERY)}).matches);
  // Failsafe: if the app has not hydrated in time, drop the js class so content
  // hidden for scroll reveals is shown anyway.
  setTimeout(function () {
    if (!root.hasAttribute(${JSON.stringify(HYDRATED_ATTR)})) root.classList.remove('js');
  }, 4000);
})();`;
