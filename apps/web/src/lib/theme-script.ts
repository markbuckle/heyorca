export const THEME_STORAGE_KEY = 'heyorca-theme';

/**
 * Runs inline in <head> before first paint: stored preference, else prefers-color-scheme.
 * Kept tiny and dependency-free; it is serialised into the HTML as a string.
 */
export const themeScript = `(function(){try{var k='${THEME_STORAGE_KEY}';var t=localStorage.getItem(k);if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;

export type Theme = 'light' | 'dark';

/** Switch theme at runtime and persist it (for the future theme toggle). */
export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable (private mode): theme still applies for this page view.
  }
}
