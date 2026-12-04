import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';
import { media } from '../tokens/tokens';

/** Wireframe `<aside>`: solid chrome column; stacks above the content below ~900px. */
export const sidebar = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['4'],
  padding: `${vars.space['4']} ${vars.space['3']}`,
  background: vars.color.chrome,
  borderInlineEnd: `1px solid ${vars.color.border}`,
  '@media': {
    [media.stacked]: {
      borderInlineEnd: 0,
      borderBottom: `1px solid ${vars.color.border}`,
    },
  },
});

export const navList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space['0.5'],
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const trial = style({ marginTop: 'auto' });
