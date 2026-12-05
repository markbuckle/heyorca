import { style, styleVariants } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

/**
 * Glow recipes. Each one reads theme-dependent --ho-glow-* variables, so one class works in
 * both themes. Compose these into components; never write a one-off gradient or glow shadow.
 */

const glowBase = style({
  border: '1px solid transparent',
});

/** Buttons, icon buttons, nav pill, theme toggle selection, hero preview and feedback cards. */
export const glowSurface = style([
  glowBase,
  { background: vars.glow.surface.fill, boxShadow: vars.glow.surface.shadow },
]);

/** The calendar card: plain fill, ink-only border (no pink). */
export const glowCard = style([
  glowBase,
  { background: vars.glow.card.fill, boxShadow: vars.glow.card.shadow },
]);

/** Sunken groups: segmented control and theme toggle tracks on the dashboard. */
export const glowSunken = style([
  glowBase,
  { background: vars.glow.sunken.fill, boxShadow: vars.glow.sunken.shadow },
]);

/** Pink-tinted card: the sidebar trial card. */
export const glowAccent = style([
  glowBase,
  { background: vars.glow.accent.fill, boxShadow: vars.glow.accent.shadow },
]);

/** Form fields: a stronger edge that meets the 3:1 UI boundary rule. */
export const glowField = style([
  glowBase,
  { background: vars.glow.field.fill, boxShadow: vars.glow.field.shadow },
]);

/** Adds the pink hover bloom to an interactive glow surface. */
export const glowHover = style({
  transition: 'box-shadow 160ms ease',
  selectors: {
    '&:hover:not(:disabled)': { boxShadow: vars.glow.surface.shadowHover },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': { transition: 'none' },
  },
});

/** Primary action: gradient (light) or solid (dark) pink with ink text and a pink glow. */
export const primaryAction = style({
  border: '1px solid transparent',
  background: vars.color.action.primary.bg,
  color: vars.color.action.primary.fg,
  boxShadow: vars.glow.primary.shadow,
  transition: 'box-shadow 160ms ease',
  selectors: {
    '&:hover:not(:disabled)': { boxShadow: vars.glow.primary.shadowHover },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': { transition: 'none' },
  },
});

/** Large pink bloom under the landing page's product preview. */
export const heroShadow = style({
  boxShadow: vars.glow.hero.shadow,
});

/** Page backgrounds: soft radial gradients behind solid chrome. */
export const pageBackground = styleVariants({
  app: { background: vars.glow.page.app },
  landing: { background: vars.glow.page.landing },
});
