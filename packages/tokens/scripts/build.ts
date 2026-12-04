/**
 * Builds the tokens with Style Dictionary:
 *   dist/css/light.css, dist/css/dark.css, dist/css/static.css  (CSS custom properties)
 *   dist/json/tokens.json                                        (for a future React Native theme)
 */
import { mkdir, writeFile } from 'node:fs/promises';

import StyleDictionary from 'style-dictionary';

import { color, cssPrefix, staticTokens, type ThemeName } from '../src/tokens';

type TokenTree = { [key: string]: TokenTree | { value: string } };

const toTree = (obj: Record<string, unknown>): TokenTree =>
  Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key,
      typeof value === 'string' ? { value } : toTree(value as Record<string, unknown>),
    ]),
  );

const cssPlatform = (destination: string, selector: string) => ({
  transformGroup: 'css',
  prefix: cssPrefix,
  buildPath: 'dist/css/',
  files: [{ destination, format: 'css/variables', options: { selector } }],
});

async function buildTheme(theme: ThemeName) {
  const selector =
    theme === 'light' ? ':root, :root[data-theme="light"]' : ':root[data-theme="dark"]';
  const sd = new StyleDictionary({
    tokens: toTree({ color: color[theme] }),
    platforms: { css: cssPlatform(`${theme}.css`, selector) },
    log: { verbosity: 'silent' },
  });
  await sd.buildAllPlatforms();
}

async function buildStatic() {
  const sd = new StyleDictionary({
    tokens: toTree(staticTokens),
    platforms: { css: cssPlatform('static.css', ':root') },
    log: { verbosity: 'silent' },
  });
  await sd.buildAllPlatforms();
}

async function buildJson() {
  // Plain resolved values, nested by theme, for React Native to consume.
  await mkdir('dist/json', { recursive: true });
  const json = { color, ...staticTokens };
  await writeFile('dist/json/tokens.json', `${JSON.stringify(json, null, 2)}\n`);
}

await Promise.all([buildTheme('light'), buildTheme('dark'), buildStatic(), buildJson()]);
console.log('tokens: built dist/css (light, dark, static) and dist/json/tokens.json');
