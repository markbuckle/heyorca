import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

export const root = style({ display: 'inline-flex' });

/** Left half: the main action. */
export const main = style({
  borderStartEndRadius: 0,
  borderEndEndRadius: 0,
});

/** Right half: chevron that opens the menu, split by the `pkdiv` divider. */
export const trigger = style({
  borderStartStartRadius: 0,
  borderEndStartRadius: 0,
  borderInlineStartColor: vars.color.action.primary.divider,
  paddingInline: vars.space['2.5'],
});
