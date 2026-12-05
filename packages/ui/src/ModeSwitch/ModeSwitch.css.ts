import { style } from '@vanilla-extract/css';

import { orcaOutline } from '../icons/icons.css';
import { focusRing } from '../recipes/focus.css';
import { glowSunken } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Same track as SegmentedControl's `root`. */
export const root = style([
  glowSunken,
  {
    display: 'inline-flex',
    gap: vars.space['0.5'],
    padding: vars.space['0.75'],
    borderRadius: vars.radius.lg,
  },
]);

/** Same look as SegmentedControl's `item`; the selected state comes from aria-current. */
export const item = style([
  focusRing,
  {
    display: 'inline-flex',
    alignItems: 'center',
    gap: vars.space['1.5'],
    minHeight: vars.space['7.5'],
    padding: `0 ${vars.space['3.5']}`,
    borderRadius: vars.radius.md,
    color: vars.color.textMuted,
    fontFamily: vars.fontFamily.body,
    textDecoration: 'none',
    selectors: {
      '&:hover': { color: vars.color.text },
      '&[aria-current="page"]': {
        background: vars.color.surface,
        color: vars.color.text,
        fontWeight: vars.fontWeight.semibold,
        boxShadow: `0 0 0 1px ${vars.color.border}`,
      },
    },
  },
]);

export const icon = style({
  selectors: { [`${item}[aria-current="page"] &`]: { color: vars.color.brand } },
});

/**
 * The theme toggle's orca: grey at rest, the black (outlined) orca on hover, the pink orca when
 * current. The current rule comes last so it wins while hovered.
 */
export const orca = style({
  color: vars.color.textMuted,
  selectors: {
    [`${item}:hover &`]: {
      color: vars.illustration.orcaInk,
      vars: { [orcaOutline]: vars.illustration.orcaOutline },
    },
    [`${item}[aria-current="page"] &`]: {
      color: vars.illustration.orcaPink,
      vars: { [orcaOutline]: 'none' },
    },
  },
});
