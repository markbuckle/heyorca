import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

export const icon = style({
  display: 'inline-block',
  flex: 'none',
  verticalAlign: 'middle',
});

// LogoMark: pink disc, white (light) or ink (dark) orca.
export const logoDisc = style({ fill: vars.color.brand });
export const logoBody = style({ fill: vars.color.onBrand });

// Theme toggle orcas: fixed colours in both themes.
export const orcaPinkBody = style({ fill: vars.illustration.orcaPink });
export const orcaInkBody = style({
  fill: vars.illustration.orcaInk,
  stroke: vars.illustration.orcaOutline,
  strokeWidth: 0.6,
});
export const orcaWhite = style({ fill: vars.illustration.orcaWhite });
