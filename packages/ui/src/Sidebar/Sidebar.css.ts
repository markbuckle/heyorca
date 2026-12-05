import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';
import { media } from '../tokens/tokens';

/** Wireframe `<aside>`: solid chrome column; stacks above the content below ~900px. */
export const sidebar = style({
  position: 'relative',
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

/**
 * Round collapse button centred on the sidebar's right border, level with the Home item.
 * Hidden when the sidebar stacks above the content, where there is no side edge.
 */
export const collapse = style({
  position: 'absolute',
  zIndex: 1,
  // Sidebar top padding + half the gap between the nav item (38px) and the button (30px).
  top: `calc(${vars.space['4']} + (${vars.space['9.5']} - ${vars.space['7.5']}) / 2)`,
  // Half the button width past the edge, plus half the 1px border, centres it on the line.
  right: `calc(${vars.space['7.5']} / -2 - ${vars.space['0.25']} / 2)`,
  '@media': {
    [media.stacked]: { display: 'none' },
  },
});
