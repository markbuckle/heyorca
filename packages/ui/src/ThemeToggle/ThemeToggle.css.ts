import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { focusRing } from '../recipes/focus.css';
import { glowSunken, glowSurface } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Track: sunken on the dashboard (`.soft.gl`), plain glow on the landing page (`.gl`). */
export const root = recipe({
  base: {
    display: 'inline-flex',
    gap: vars.space['0.5'],
    padding: vars.space['0.75'],
    borderRadius: vars.radius.lg,
  },
  variants: {
    track: { sunken: glowSunken, surface: glowSurface },
  },
  defaultVariants: { track: 'sunken' },
});

/** Wireframe `.orca` / `.orca.on`: the selected orca sits on a glow surface. */
export const item = style([
  focusRing,
  {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: vars.space['10'],
    height: vars.space['7.5'],
    padding: 0,
    border: '1px solid transparent',
    borderRadius: vars.radius.md,
    background: 'transparent',
    cursor: 'pointer',
    selectors: {
      '&[data-state="on"]': {
        background: vars.glow.surface.fill,
        boxShadow: vars.glow.surface.shadow,
      },
    },
  },
]);
