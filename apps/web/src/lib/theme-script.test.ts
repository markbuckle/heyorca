import { setTheme, THEME_STORAGE_KEY, themeScript } from './theme-script';

function runThemeScript() {
  new Function(themeScript)();
}

function mockColorScheme(dark: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({ matches: dark }) as unknown as typeof matchMedia;
}

describe('theme script', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
  });

  it('uses the stored preference first', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    mockColorScheme(false);
    runThemeScript();
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('falls back to prefers-color-scheme', () => {
    mockColorScheme(true);
    runThemeScript();
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('ignores invalid stored values', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'purple');
    mockColorScheme(false);
    runThemeScript();
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('setTheme applies and persists', () => {
    setTheme('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
