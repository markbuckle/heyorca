import { vars } from '@heyorca/tokens/theme.css';
import { globalStyle, style } from '@vanilla-extract/css';

export const shell = style({
  display: 'grid',
  gridTemplateColumns: '240px 1fr',
  gridTemplateRows: 'auto 1fr',
  gridTemplateAreas: '"sidebar topbar" "sidebar content"',
  minHeight: '100vh',
});

export const sidebar = style({
  gridArea: 'sidebar',
  padding: vars.space['4'],
  backgroundColor: vars.color.surface,
  borderInlineEnd: `1px solid ${vars.color.border}`,
});

globalStyle(`${sidebar} a`, { color: vars.color.text });

export const navList = style({
  listStyle: 'none',
  margin: `${vars.space['6']} 0 0`,
  padding: 0,
});

export const topBar = style({
  gridArea: 'topbar',
  padding: vars.space['4'],
  borderBlockEnd: `1px solid ${vars.color.border}`,
  color: vars.color.textMuted,
});

export const content = style({
  gridArea: 'content',
  padding: vars.space['6'],
});
