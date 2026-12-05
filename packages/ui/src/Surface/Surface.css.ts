import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { glowAccent, glowCard, glowSunken, glowSurface } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Wireframe `.gl`, `.card.gl`, `.soft.gl` and the sidebar's tinted `.soft.gl`. */
export const surface = recipe({
  base: { color: vars.color.text },
  variants: {
    glow: {
      surface: glowSurface,
      card: glowCard,
      sunken: glowSunken,
      accent: glowAccent,
      none: { background: vars.color.surface, border: `1px solid ${vars.color.border}` },
    },
    radius: {
      md: { borderRadius: vars.radius.md },
      lg: { borderRadius: vars.radius.lg },
      xl: { borderRadius: vars.radius.xl },
      '2xl': { borderRadius: vars.radius['2xl'] },
      '3xl': { borderRadius: vars.radius['3xl'] },
      '4xl': { borderRadius: vars.radius['4xl'] },
      pill: { borderRadius: vars.radius.pill },
    },
  },
  defaultVariants: { glow: 'surface', radius: '3xl' },
});

export type SurfaceVariants = NonNullable<RecipeVariants<typeof surface>>;
