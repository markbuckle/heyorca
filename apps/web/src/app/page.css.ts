import { vars } from '@heyorca/tokens/theme.css';
import { style } from '@vanilla-extract/css';

export const main = style({
  maxWidth: '960px',
  margin: '0 auto',
  padding: `${vars.space['12']} ${vars.space['6']}`,
});

export const lead = style({
  color: vars.color.textMuted,
  marginBlockEnd: vars.space['6'],
});
