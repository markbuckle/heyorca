import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

export const caption = style({
  padding: `0 ${vars.space['2.5']} ${vars.space['1.5']}`,
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
});

/** Workspace button: a full-width `.btn`, left-aligned, with 12px above and below the content. */
export const trigger = style({
  width: '100%',
  minHeight: vars.space['13'],
  justifyContent: 'flex-start',
  paddingInline: vars.space['2.5'],
  paddingBlock: vars.space['3'],
});

export const avatar = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: 'none',
  width: vars.space['8'],
  height: vars.space['8'],
  borderRadius: vars.radius.md,
  background: vars.color.text,
  color: vars.color.bg,
  fontWeight: vars.fontWeight.semibold,
});

export const text = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  lineHeight: vars.lineHeight.snug,
});

export const name = style({ fontWeight: vars.fontWeight.semibold });

export const plan = style({ fontSize: vars.fontSize.xs, color: vars.color.textMuted });

export const chevron = style({ marginLeft: 'auto' });

export const check = style({ marginLeft: 'auto', color: vars.color.brandText });
