import { style } from '@vanilla-extract/css';

import { focusRing } from '../recipes/focus.css';
import { glowField } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

export const field = style({
  display: 'inline-flex',
  flexDirection: 'column',
  gap: vars.space['1.5'],
});

export const label = style({
  fontSize: vars.fontSize.sm,
  fontWeight: vars.fontWeight.medium,
  color: vars.color.text,
});

/** Wireframe hero `#email`: 44px tall, 12px corners, with the stronger field glow edge. */
export const input = style([
  focusRing,
  glowField,
  {
    boxSizing: 'border-box',
    minHeight: vars.space['11'],
    width: '100%',
    padding: `0 ${vars.space['4']}`,
    borderRadius: vars.radius.xl,
    color: vars.color.text,
    fontFamily: vars.fontFamily.body,
    fontSize: 'inherit',
    selectors: {
      '&::placeholder': { color: vars.color.textMuted, opacity: 1 },
    },
  },
]);
