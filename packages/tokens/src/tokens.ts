/**
 * Design tokens: the single source of truth for both themes.
 * Style Dictionary (scripts/build.ts) and the vanilla-extract theme (theme.css.ts) both read from here.
 * Seed values: to be refined when the wireframes are converted.
 */

export const colorRoles = [
  'bg',
  'surface',
  'surfaceSunken',
  'border',
  'text',
  'textMuted',
  'brand',
  'onBrand',
  'brandSoft',
  'brandText',
] as const;

export type ColorRole = (typeof colorRoles)[number];
export type ColorTokens = Record<ColorRole, string>;
export type ThemeName = 'light' | 'dark';

export const color: Record<ThemeName, ColorTokens> = {
  light: {
    bg: '#FAFAF9',
    surface: '#FFFFFF',
    surfaceSunken: '#F3F3F1',
    border: '#E7E6E3',
    text: '#0B0D10',
    textMuted: '#6B6B66',
    brand: '#D61F69',
    onBrand: '#FFFFFF',
    brandSoft: '#FCE7F0',
    brandText: '#A3154F',
  },
  dark: {
    bg: '#0B0D10',
    surface: '#1C1C1B',
    surfaceSunken: '#262625',
    border: '#30302E',
    text: '#FAFAF9',
    textMuted: '#A3A39E',
    brand: '#FF5CA8',
    onBrand: '#0B0D10',
    brandSoft: '#3A1426',
    brandText: '#FF8CC0',
  },
};

export const radius = {
  sm: '8px',
  md: '10px',
  lg: '12px',
  xl: '16px',
  '2xl': '20px',
  pill: '9999px',
} as const;

/** 4px base scale. Keys are multiples of the base unit. */
export const space = {
  '0': '0px',
  '1': '4px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '20px',
  '6': '24px',
  '8': '32px',
  '10': '40px',
  '12': '48px',
  '16': '64px',
  '20': '80px',
  '24': '96px',
} as const;

/** Font families resolve to the CSS variables that next/font sets, with system fallbacks. */
export const fontFamily = {
  display: 'var(--font-display), ui-sans-serif, system-ui, sans-serif',
  body: 'var(--font-body), ui-sans-serif, system-ui, sans-serif',
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const fontSize = {
  xs: '12px',
  sm: '14px',
  md: '16px',
  lg: '18px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '30px',
  '4xl': '36px',
  '5xl': '48px',
  '6xl': '60px',
} as const;

export const lineHeight = {
  tight: '1.1',
  snug: '1.25',
  normal: '1.5',
  relaxed: '1.65',
} as const;

export const staticTokens = { radius, space, fontFamily, fontWeight, fontSize, lineHeight };
export type StaticTokens = typeof staticTokens;

/** Prefix for every generated CSS custom property, e.g. --ho-color-bg. */
export const cssPrefix = 'ho';

/** camelCase or numeric key to kebab-case, matching Style Dictionary's name/kebab transform. */
export const toKebab = (key: string): string =>
  key
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([a-zA-Z])([0-9])/g, '$1-$2')
    .toLowerCase();
