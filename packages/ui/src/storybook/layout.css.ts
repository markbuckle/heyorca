// Story-only layout helpers, so stories need no inline styles.
import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

export const row = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space['3'],
});

export const stack = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space['4'],
});

export const iconGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
  gap: vars.space['3'],
  width: 'min(720px, 90vw)',
  color: vars.color.text,
  fontSize: vars.fontSize.xs,
});

export const iconCell = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space['1.5'],
  padding: vars.space['3'],
});

export const pad = style({ padding: vars.space['4'] });

export const fieldWidth = style({ width: '280px' });

export const sidebarFrame = style({ display: 'grid', width: '264px', minHeight: '760px' });

export const wide = style({ width: 'min(1100px, 92vw)' });

export const narrow = style({ width: '200px' });

export const heading = style({
  margin: `0 0 ${vars.space['4']}`,
  fontFamily: vars.fontFamily.display,
  fontSize: vars.fontSize['3xl'],
});
