import { style } from '@vanilla-extract/css';

import { glowCard } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Wireframe `.card.gl`: scrolls horizontally on narrow screens. */
export const card = style([
  glowCard,
  {
    // Positioned so the grid's visually hidden (absolute) text is clipped by this scroller
    // instead of widening the page on small screens.
    position: 'relative',
    borderRadius: vars.radius['3xl'],
    overflowX: 'auto',
  },
]);

export const grid = style({ minWidth: '760px' });

export const row = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
});

export const headerRow = style([row, { borderBottom: `1px solid ${vars.color.border}` }]);

export const columnHeader = style({
  padding: `${vars.space['2.5']} ${vars.space['3']}`,
  fontSize: vars.fontSize.xs,
  fontWeight: vars.fontWeight.semibold,
  color: vars.color.textMuted,
  letterSpacing: vars.letterSpacing.wide,
});

/** Wireframe `.cell`. */
export const cell = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['1'],
  minWidth: 0,
  minHeight: vars.space['32'],
  padding: vars.space['2'],
  borderRight: `1px solid ${vars.color.calendar.gridLine}`,
  borderBottom: `1px solid ${vars.color.calendar.gridLine}`,
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.brand}`,
      outlineOffset: '-2px',
    },
  },
});

/** Wireframe `.cell.today`: pink radial fill and inset ring. */
export const today = style({
  background: vars.glow.today.fill,
  boxShadow: vars.glow.today.ring,
});

/** Wireframe `.num`. */
export const dayNumber = style({
  alignSelf: 'flex-end',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: vars.space['6.5'],
  height: vars.space['6.5'],
  borderRadius: vars.radius.pill,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
});

/** Outside the month: plain muted text (no opacity, so it keeps 4.5:1). */
export const dayNumberOutside = style({ color: vars.color.textMuted });

export const dayNumberToday = style({
  background: vars.color.brand,
  color: vars.color.onBrand,
  fontWeight: vars.fontWeight.semibold,
  boxShadow: vars.glow.today.numberShadow,
});
