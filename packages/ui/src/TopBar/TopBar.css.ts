import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';
import { media } from '../tokens/tokens';

/** Wireframe dashboard `<header>`: solid chrome bar. */
export const bar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space['3'],
  padding: `${vars.space['2.5']} ${vars.space['5']}`,
  background: vars.color.chrome,
  borderBottom: `1px solid ${vars.color.border}`,
});

/**
 * Sized so the mode switch after it starts at the main content's left edge: sidebar width plus
 * the content's padding, less the bar's padding and gap. Natural width once the sidebar stacks.
 */
export const brand = style({
  boxSizing: 'border-box',
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['2.5'],
  flex: `0 0 calc(${vars.size.sidebar} + ${vars.space['6']} - ${vars.space['5']} - ${vars.space['3']})`,
  '@media': { [media.stacked]: { flexBasis: 'auto' } },
});

/**
 * Bold with normal spacing so the strokes stay crisp at 26px; the gradient "Orca" can't use
 * subpixel (ClearType) smoothing, so it needs the heavier weight most.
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

export const actions = style({
  marginLeft: 'auto',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space['2'],
});

export const warningDot = style({
  width: vars.space['2'],
  height: vars.space['2'],
  borderRadius: vars.radius.pill,
  background: vars.color.warning,
});
