import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';

/** Wireframe hero `<form>`: field and two buttons, centred and wrapping. */
export const form = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: vars.space['2.5'],
});

export const field = style({ width: vars.size.emailField, maxWidth: '100%' });
