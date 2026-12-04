import { style } from '@vanilla-extract/css';

import { focusRing } from '../recipes/focus.css';
import { vars } from '../tokens/theme.css';

/** Wireframe landing `<footer>`: solid chrome so the glow stays in the background. */
export const footer = style({
  borderTop: `1px solid ${vars.color.border}`,
  background: vars.color.chrome,
});

const inner = style({
  boxSizing: 'border-box',
  maxWidth: vars.size.content,
  margin: '0 auto',
  display: 'flex',
  flexWrap: 'wrap',
});

export const top = style([
  inner,
  { gap: vars.space['10'], padding: `${vars.space['14']} ${vars.space['6']} ${vars.space['8']}` },
]);

export const brand = style({
  flex: `2 1 ${vars.size.footerBrand}`,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['3.5'],
});

export const wordmark = style({
  fontFamily: vars.fontFamily.display,
  fontSize: vars.fontSize['2xl'],
  fontWeight: vars.fontWeight.semibold,
});

export const tagline = style({
  maxWidth: vars.size.feedbackCard,
  margin: 0,
  color: vars.color.textMuted,
  lineHeight: vars.lineHeight.relaxed,
});

/** Link columns sit beside the brand block and wrap below it on narrow screens. */
export const nav = style({
  flex: `3 1 calc(3 * ${vars.size.footerColumn})`,
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space['10'],
});

export const column = style({
  flex: `1 1 ${vars.size.footerColumn}`,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2.5'],
});

export const columnTitle = style({
  margin: 0,
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.semibold,
});

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2.5'],
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const link = style([
  focusRing,
  {
    color: vars.color.textMuted,
    fontSize: vars.fontSize.md,
    textDecoration: 'none',
    borderRadius: vars.radius.xs,
    selectors: {
      '&:hover': { color: vars.color.brandText },
    },
  },
]);

export const bottom = style([
  inner,
  {
    justifyContent: 'space-between',
    gap: vars.space['3'],
    padding: `${vars.space['5']} ${vars.space['6']} ${vars.space['8']}`,
    borderTop: `1px solid ${vars.color.border}`,
    fontSize: vars.fontSize.sm,
    color: vars.color.textMuted,
  },
]);

export const disclaimer = style({ margin: 0 });

export const legal = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space['1'],
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const legalItem = style({ display: 'flex', gap: vars.space['1'] });

export const legalLink = style([link, { fontSize: 'inherit' }]);
