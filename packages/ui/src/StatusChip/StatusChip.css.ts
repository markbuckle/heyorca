import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

/** Wireframe legend pill: `.ev` with `padding: 4px 10px; border-radius: 999px`. */
export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space['1.5'],
  padding: `${vars.space['1']} ${vars.space['2.5']}`,
  borderRadius: vars.radius.pill,
  fontSize: vars.fontSize.xs,
  lineHeight: vars.lineHeight.snug,
  whiteSpace: 'nowrap',
});
