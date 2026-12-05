import { createGlobalTheme, createGlobalThemeContract } from '@vanilla-extract/css';

import { cssPrefix, staticTokens, themeTokens, toKebab } from './tokens';

const varName = (_value: string | null, path: string[]) =>
  `${cssPrefix}-${path.map(toKebab).join('-')}`;

/** Theme-dependent contract: --ho-color-* and --ho-glow-*. */
const themeVars = createGlobalThemeContract(themeTokens.light, varName);

/** Theme-independent contract: --ho-radius-*, --ho-space-*, --ho-font-size-*, ... */
const staticVars = createGlobalThemeContract(staticTokens, varName);

createGlobalTheme(':root', staticVars, staticTokens);
createGlobalTheme(':root, :root[data-theme="light"]', themeVars, themeTokens.light);
createGlobalTheme(':root[data-theme="dark"]', themeVars, themeTokens.dark);

/** Typed CSS variable references. Use these in .css.ts files; never hardcode values. */
export const vars = { ...themeVars, ...staticVars };
