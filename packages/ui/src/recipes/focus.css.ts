import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

/** Visible keyboard focus: 2px brand-pink outline, offset 2px (wireframe `:focus-visible`). */
export const focusRing = style({
  selectors: {
    '&:focus-visible': {
      outline: `2px solid ${vars.color.brand}`,
      outlineOffset: '2px',
    },
  },
});
