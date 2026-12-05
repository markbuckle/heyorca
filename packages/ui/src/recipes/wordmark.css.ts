import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

/**
 * The "HeyOrca" wordmark in the landing and dashboard headers. Bold with normal spacing so the
 * strokes stay crisp at 26px; the gradient "Orca" can't use subpixel (ClearType) smoothing, so it
 * needs the heavier weight most.
 */
export const wordmark = style({
  fontFamily: vars.fontFamily.display,
  fontSize: vars.fontSize.wordmark,
  lineHeight: 1,
  fontWeight: vars.fontWeight.bold,
  letterSpacing: 'normal',
});

/** "Orca": pink gradient clipped to the text. Forced-colours mode falls back to plain text. */
export const wordmarkAccent = style({
  background: vars.color.wordmarkAccent,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  color: 'transparent',
  '@media': {
    '(forced-colors: active)': { background: 'none', color: 'CanvasText' },
  },
});
