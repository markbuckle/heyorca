import { vars } from '@heyorca/ui/tokens';
import { style } from '@vanilla-extract/css';

/** Landing page: its own radial glow behind transparent header and solid footer. */
export const page = style({
  minHeight: '100vh',
  background: vars.glow.page.landing,
  fontSize: vars.fontSize.lg,
});
