import { vars } from '@heyorca/ui/tokens';
import { style } from '@vanilla-extract/css';

/** Wireframe calendar toolbar: wraps on narrow screens. */
export const toolbar = style({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: vars.space['3'],
});

export const title = style({
  margin: `0 ${vars.space['2']} 0 0`,
  fontFamily: vars.fontFamily.display,
  fontSize: vars.fontSize['3xl'],
  fontWeight: vars.fontWeight.semibold,
  letterSpacing: vars.letterSpacing.tighter,
});

export const monthNav = style({ display: 'flex', gap: vars.space['1.5'] });

export const spacer = style({ flex: '1 1 auto' });
