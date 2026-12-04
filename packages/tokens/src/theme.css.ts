import { createGlobalTheme, createGlobalThemeContract } from '@vanilla-extract/css';

import { color, cssPrefix, staticTokens, toKebab } from './tokens';

const varName = (_value: string | null, path: string[]) =>
  `${cssPrefix}-${path.map(toKebab).join('-')}`;

/** Theme-dependent colour contract: --ho-color-* (same names Style Dictionary emits). */
const colorVars = createGlobalThemeContract({ color: color.light }, varName);

/** Theme-independent contract: --ho-radius-*, --ho-space-*, --ho-font-size-*, ... */
const staticVars = createGlobalThemeContract(staticTokens, varName);

createGlobalTheme(':root', staticVars, staticTokens);
createGlobalTheme(':root, :root[data-theme="light"]', colorVars, { color: color.light });
createGlobalTheme(':root[data-theme="dark"]', colorVars, { color: color.dark });

/** Typed CSS variable references. Use these in .css.ts files; never hardcode values. */
export const vars = { ...colorVars, ...staticVars };
