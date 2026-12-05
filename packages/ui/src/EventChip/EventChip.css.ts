import { style } from '@vanilla-extract/css';

import { focusRing } from '../recipes/focus.css';
import { vars } from '../tokens/theme.css';

/** Wireframe `button.ev`. */
export const chip = style([
  focusRing,
  {
    display: 'flex',
    alignItems: 'center',
    gap: vars.space['1.5'],
    width: '100%',
    minWidth: 0,
    padding: `${vars.space['1.25']} ${vars.space['1.75']}`,
    border: 0,
    borderRadius: vars.radius.md,
    fontFamily: vars.fontFamily.body,
    fontSize: vars.fontSize.xs,
    lineHeight: vars.lineHeight.snug,
    textAlign: 'left',
    cursor: 'pointer',
  },
]);

/** Wireframe `.net`: network code on a surface tag. */
export const network = style({
  flex: 'none',
  padding: `${vars.space['0.25']} ${vars.space['1']}`,
  borderRadius: vars.radius.xs,
  background: vars.color.surface,
  color: vars.color.text,
  fontSize: vars.fontSize['2xs'],
  fontWeight: vars.fontWeight.semibold,
});

export const title = style({
  minWidth: 0,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
