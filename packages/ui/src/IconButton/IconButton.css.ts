import { recipe, type RecipeVariants } from '@vanilla-extract/recipes';

import { focusRing } from '../recipes/focus.css';
import { glowHover, glowSurface } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Wireframe `.ibtn`: 36px square glow button. Round + brand = the account avatar. */
export const iconButton = recipe({
  base: [
    focusRing,
    glowSurface,
    glowHover,
    {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flex: 'none',
      width: vars.space['9'],
      height: vars.space['9'],
      padding: 0,
      color: vars.color.text,
      fontFamily: vars.fontFamily.body,
      fontSize: 'inherit',
      cursor: 'pointer',
      selectors: {
        '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
      },
    },
  ],
  variants: {
    shape: {
      square: { borderRadius: vars.radius.lg },
      round: { borderRadius: vars.radius.pill },
    },
    size: {
      md: {},
      /** 30px: the collapse button on the sidebar edge. */
      sm: { width: vars.space['7.5'], height: vars.space['7.5'] },
    },
    tone: {
      default: {},
      brand: {
        background: vars.color.brandSoft,
        color: vars.color.brandText,
        fontWeight: vars.fontWeight.semibold,
      },
    },
  },
  defaultVariants: { shape: 'square', size: 'md', tone: 'default' },
});

export type IconButtonVariants = NonNullable<RecipeVariants<typeof iconButton>>;
