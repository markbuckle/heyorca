import { media, vars } from '@heyorca/ui/tokens';
import { style } from '@vanilla-extract/css';

export const shell = style({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  background: vars.glow.page.app,
});

/** Sidebar beside the content; stacked above it below ~900px. */
export const body = style({
  flex: '1 1 auto',
  display: 'flex',
  alignItems: 'stretch',
  '@media': { [media.stacked]: { flexDirection: 'column' } },
});

export const sidebar = style({
  boxSizing: 'border-box',
  flex: `0 0 ${vars.size.sidebar}`,
  '@media': { [media.stacked]: { flexBasis: 'auto' } },
});

export const main = style({
  flex: '1 1 0',
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['4'],
  padding: `${vars.space['5']} ${vars.space['6']} ${vars.space['8']}`,
});
