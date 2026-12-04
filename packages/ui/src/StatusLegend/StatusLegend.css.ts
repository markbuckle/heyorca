import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

export const root = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space['2'],
});

export const caption = style({
  marginRight: vars.space['1'],
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
});

export const list = style({
  display: 'contents',
  listStyle: 'none',
  margin: 0,
  padding: 0,
});

export const item = style({ display: 'inline-flex' });
