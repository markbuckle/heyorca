import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

/** Wireframe `.hol`. */
export const holiday = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['1.5'],
  padding: vars.space['0.5'],
  overflow: 'hidden',
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
  whiteSpace: 'nowrap',
});

export const name = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});
