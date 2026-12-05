import { style } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';
import { glowSurface } from './glow.css';

/**
 * Dropdown menus (Radix DropdownMenu). Not in the wireframes: styled as a glow surface so it
 * matches the buttons that open it.
 */
export const menuContent = style([
  glowSurface,
  {
    minWidth: '200px',
    padding: vars.space['1'],
    borderRadius: vars.radius.xl,
    color: vars.color.text,
    fontFamily: vars.fontFamily.body,
    fontSize: vars.fontSize.md,
    zIndex: 50,
  },
]);

export const menuItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['2'],
  minHeight: vars.space['9'],
  padding: `0 ${vars.space['2.5']}`,
  borderRadius: vars.radius.md,
  cursor: 'pointer',
  outline: 'none',
  userSelect: 'none',
  selectors: {
    '&[data-highlighted]': {
      background: vars.color.surfaceSunken,
      outline: `2px solid ${vars.color.brand}`,
      outlineOffset: '-2px',
    },
    '&[data-disabled]': { color: vars.color.textMuted, cursor: 'default' },
  },
});

export const menuSeparator = style({
  height: '1px',
  margin: `${vars.space['1']} 0`,
  background: vars.color.border,
});
