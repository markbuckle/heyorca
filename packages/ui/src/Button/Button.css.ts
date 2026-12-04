import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { focusRing } from '../recipes/focus.css';
import { glowHover, glowSurface, primaryAction } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/**
 * Wireframe `.btn` / `.btn.pri`. md = dashboard (36px), lg = landing (44px).
 * Secondary is a glow surface; primary is the pink gradient (light) / solid pink (dark) with ink text.
 */
export const button = recipe({
  base: [
    focusRing,
    {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: vars.space['2'],
      fontFamily: vars.fontFamily.body,
      fontSize: 'inherit',
      lineHeight: vars.lineHeight.snug,
      whiteSpace: 'nowrap',
      color: vars.color.text,
      cursor: 'pointer',
      textDecoration: 'none',
      selectors: {
        '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
      },
    },
  ],
  variants: {
    variant: {
      // Restate the ink label: the base `color` is emitted after primaryAction and would win.
      primary: [
        primaryAction,
        { color: vars.color.action.primary.fg, fontWeight: vars.fontWeight.semibold },
      ],
      secondary: [glowSurface, glowHover],
    },
    size: {
      md: {
        minHeight: vars.space['9'],
        paddingInline: vars.space['3.5'],
        borderRadius: vars.radius.lg,
      },
      lg: {
        minHeight: vars.space['11'],
        paddingInline: vars.space['4.5'],
        borderRadius: vars.radius.xl,
      },
    },
  },
  compoundVariants: [
    // Landing secondary buttons are medium weight; dashboard ones inherit regular.
    {
      variants: { variant: 'secondary', size: 'lg' },
      style: { fontWeight: vars.fontWeight.medium },
    },
  ],
  defaultVariants: {
    variant: 'secondary',
    size: 'md',
  },
});

export type ButtonVariants = NonNullable<RecipeVariants<typeof button>>;
