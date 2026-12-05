import { style } from '@vanilla-extract/css';

import { glowSurface, heroShadow } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Wireframe `.gl.hero-card`: glow surface with the large pink bloom. */
export const card = style([
  glowSurface,
  heroShadow,
  {
    boxSizing: 'border-box',
    width: '100%',
    margin: 0,
    padding: vars.space['4'],
    borderRadius: vars.radius['4xl'],
    textAlign: 'left',
  },
]);

export const header = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space['2.5'],
  padding: `${vars.space['1']} ${vars.space['1.5']} ${vars.space['3.5']}`,
});

export const title = style({
  margin: 0,
  fontFamily: vars.fontFamily.display,
  fontSize: vars.fontSize.xl,
  fontWeight: vars.fontWeight.semibold,
});

export const workspace = style({
  marginLeft: 'auto',
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
});

const list = style({ margin: 0, padding: 0, listStyle: 'none' });

export const week = style([
  list,
  {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
    gap: vars.space['2.5'],
    overflow: 'hidden',
  },
]);

export const day = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['2'],
  minWidth: 0,
  minHeight: vars.size.previewDay,
  padding: vars.space['2.5'],
  borderRadius: vars.radius.xl,
  background: vars.color.surfaceSunken,
});

export const dayLabel = style({
  margin: 0,
  fontSize: vars.fontSize.xs,
  fontWeight: vars.fontWeight.semibold,
  color: vars.color.textMuted,
});

export const posts = style([
  list,
  { display: 'flex', flexDirection: 'column', gap: vars.space['2'] },
]);

/** Wireframe landing `.chip`. */
export const post = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['1.5'],
  padding: `${vars.space['1.5']} ${vars.space['2']}`,
  borderRadius: vars.radius.md,
  fontSize: vars.fontSize.xs,
  lineHeight: vars.lineHeight.snug,
});

export const statusIcon = style({ flex: 'none' });

export const network = style({ flex: 'none', fontWeight: vars.fontWeight.semibold });

export const postTitle = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
