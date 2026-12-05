import { globalStyle, style } from '@vanilla-extract/css';

import { focusRing } from '../recipes/focus.css';
import { glowSurface } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';
import { media } from '../tokens/tokens';

/** Wireframe `<section id="top">`. */
export const hero = style({
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space['6'],
  maxWidth: vars.size.content,
  margin: '0 auto',
  padding: `${vars.space['18']} ${vars.space['6']} ${vars.space['24']}`,
  textAlign: 'center',
});

/** The "New" announcement pill link. */
export const announcement = style([
  glowSurface,
  focusRing,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: vars.space['2.5'],
    padding: `${vars.space['1.5']} ${vars.space['3.5']} ${vars.space['1.5']} ${vars.space['1.5']}`,
    borderRadius: vars.radius.pill,
    color: vars.color.text,
    fontSize: vars.fontSize.sm,
    textDecoration: 'none',
    selectors: {
      '&:hover': { color: vars.color.brandText },
    },
  },
]);

export const title = style({
  maxWidth: vars.size.heading,
  margin: 0,
  fontFamily: vars.fontFamily.display,
  fontSize: vars.fontSize.hero,
  fontWeight: vars.fontWeight.semibold,
  lineHeight: vars.lineHeight.hero,
  letterSpacing: vars.letterSpacing.tightest,
});

/**
 * The accent word: italic, with the same pink gradient as the wordmark's "Orca". The gradient only
 * paints inside the box, so the right padding keeps the italic overhang (the "y" tail) visible and
 * the matching negative margin keeps the word spacing unchanged.
 */
globalStyle(`${title} em`, {
  fontStyle: 'italic',
  paddingRight: '0.1em',
  marginRight: '-0.1em',
  background: vars.color.textGradient,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  color: 'transparent',
  '@media': {
    '(forced-colors: active)': { background: 'none', color: 'CanvasText' },
  },
});

export const lede = style({
  maxWidth: vars.size.lede,
  margin: 0,
  fontSize: vars.fontSize.xl,
  lineHeight: vars.lineHeight.relaxed,
  color: vars.color.textMuted,
});

export const capture = style({ marginTop: vars.space['2'] });

export const note = style({
  margin: 0,
  fontSize: vars.fontSize.sm,
  color: vars.color.textMuted,
});

/** Holds the product preview; the feedback card floats over its bottom-right corner. */
export const showcase = style({
  position: 'relative',
  width: '100%',
  maxWidth: vars.size.preview,
  marginTop: vars.space['10'],
  '@media': {
    [media.stacked]: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: vars.space['4'],
    },
  },
});

export const feedback = style({
  position: 'absolute',
  right: `calc(-1 * ${vars.space['6']})`,
  bottom: `calc(-1 * ${vars.space['9']})`,
  '@media': {
    [media.stacked]: { position: 'static' },
  },
});
