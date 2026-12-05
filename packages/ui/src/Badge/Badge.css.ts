import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { vars } from '../tokens/theme.css';

/** Wireframe `.pro` (sidebar) and the hero's "New" pill. */
export const badge = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    fontWeight: vars.fontWeight.semibold,
    lineHeight: vars.lineHeight.snug,
    whiteSpace: 'nowrap',
  },
  variants: {
    variant: {
      pro: {
        fontSize: vars.fontSize['2xs'],
        letterSpacing: vars.letterSpacing.wider,
        padding: `${vars.space['0.5']} ${vars.space['1.5']}`,
        borderRadius: vars.radius.sm,
        background: vars.color.surfaceSunken,
        color: vars.color.textMuted,
      },
      new: {
        fontSize: 'inherit',
        padding: `${vars.space['0.75']} ${vars.space['2.5']}`,
        borderRadius: vars.radius.pill,
        background: vars.color.brandSoft,
        color: vars.color.brandText,
      },
    },
  },
  defaultVariants: { variant: 'pro' },
});

export type BadgeVariants = NonNullable<RecipeVariants<typeof badge>>;
