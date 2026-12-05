import { style } from '@vanilla-extract/css';

import { focusRing } from '../recipes/focus.css';
import { vars } from '../tokens/theme.css';

/** Wireframe `.nav` / `.nav.on`. */
export const item = style([
  focusRing,
  {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: vars.space['2.5'],
    width: '100%',
    minHeight: vars.space['9.5'],
    padding: `0 ${vars.space['2.5']}`,
    borderRadius: vars.radius.lg,
    color: vars.color.textMuted,
    textDecoration: 'none',
    selectors: {
      '&:hover': { background: vars.color.surfaceSunken, color: vars.color.text },
      '&[aria-current="page"]': {
        background: vars.color.brandSoft,
        color: vars.color.brandText,
        fontWeight: vars.fontWeight.semibold,
        boxShadow: vars.glow.navActive.ring,
      },
    },
  },
]);

export const badge = style({ marginLeft: 'auto' });
