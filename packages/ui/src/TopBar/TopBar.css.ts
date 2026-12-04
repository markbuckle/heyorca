import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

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

export const brand = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['2.5'],
  flex: '1 1 auto',
});

export const wordmark = style({
  fontFamily: vars.fontFamily.display,
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.semibold,
  letterSpacing: vars.letterSpacing.tight,
});

export const collapse = style({ marginLeft: vars.space['2'] });

export const actions = style({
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

export const sparkle = style({ color: vars.color.brand });
