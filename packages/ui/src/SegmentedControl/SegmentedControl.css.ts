import { style } from '@vanilla-extract/css';

import { focusRing } from '../recipes/focus.css';
import { glowSunken } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Wireframe `.soft.gl` track around the `.seg` options. */
export const root = style([
  glowSunken,
  {
    display: 'inline-flex',
    gap: vars.space['0.5'],
    padding: vars.space['0.75'],
    borderRadius: vars.radius.lg,
  },
]);

/** Wireframe `.seg` / `.seg.on`. */
export const item = style([
  focusRing,
  {
    minHeight: vars.space['7.5'],
    padding: `0 ${vars.space['3.5']}`,
    border: 0,
    borderRadius: vars.radius.md,
    background: 'transparent',
    color: vars.color.textMuted,
    fontFamily: vars.fontFamily.body,
    fontSize: 'inherit',
    cursor: 'pointer',
    selectors: {
      '&:hover': { color: vars.color.text },
      '&[data-state="on"]': {
        background: vars.color.surface,
        color: vars.color.text,
        fontWeight: vars.fontWeight.semibold,
        boxShadow: `0 0 0 1px ${vars.color.border}`,
      },
    },
  },
]);
