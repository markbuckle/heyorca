import { style } from '@vanilla-extract/css';

import { focusRing } from '../recipes/focus.css';
import { glowSurface } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Wireframe landing `<header>`: transparent over the page glow, wraps on narrow screens. */
export const header = style({
  boxSizing: 'border-box',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space['6'],
  maxWidth: vars.size.content,
  margin: '0 auto',
  padding: `${vars.space['4.5']} ${vars.space['6']}`,
});

export const brand = style([
  focusRing,
  {
    display: 'flex',
    alignItems: 'center',
    gap: vars.space['2.5'],
    color: vars.color.text,
    textDecoration: 'none',
    borderRadius: vars.radius.md,
  },
]);

export const wordmark = style({
  fontFamily: vars.fontFamily.display,
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.semibold,
  letterSpacing: vars.letterSpacing.tight,
});

/** The glow pill around the primary links. */
export const nav = style([
  glowSurface,
  {
    margin: '0 auto',
    padding: vars.space['1'],
    borderRadius: vars.radius.xl,
  },
]);

export const navList = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space['1'],
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const navLink = style([
  focusRing,
  {
    display: 'block',
    padding: `${vars.space['2']} ${vars.space['3.5']}`,
    borderRadius: vars.radius.md,
    color: vars.color.text,
    textDecoration: 'none',
    selectors: {
      '&:hover': { color: vars.color.brandText },
    },
  },
]);

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space['2.5'],
});
