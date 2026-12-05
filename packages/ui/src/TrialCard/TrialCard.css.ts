import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2.5'],
  padding: vars.space['3.5'],
});

export const title = style({
  margin: 0,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.semibold,
});

export const body = style({
  margin: 0,
  fontSize: vars.fontSize.xs,
  lineHeight: vars.lineHeight.normal,
  color: vars.color.textMuted,
});
