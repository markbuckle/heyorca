import { vars } from '@heyorca/ui/tokens';
import { style } from '@vanilla-extract/css';

export const title = style({
  margin: 0,
  fontSize: vars.fontSize['3xl'],
  letterSpacing: vars.letterSpacing.tighter,
});

export const body = style({ margin: 0, color: vars.color.textMuted });
