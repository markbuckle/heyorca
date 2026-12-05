import { style } from '@vanilla-extract/css';

import { glowSurface } from '../recipes/glow.css';
import { vars } from '../tokens/theme.css';

/** Wireframe floating `.gl` card on the hero preview. */
export const card = style([
  glowSurface,
  {
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    gap: vars.space['2.5'],
    width: vars.size.feedbackCard,
    maxWidth: '100%',
    margin: 0,
    padding: vars.space['4'],
    borderRadius: vars.radius['3xl'],
    textAlign: 'left',
  },
]);

export const meta = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['2'],
  fontSize: vars.fontSize.xs,
  color: vars.color.textMuted,
});

export const quote = style({ margin: 0 });

export const quoteText = style({ margin: 0, fontWeight: vars.fontWeight.semibold });

export const context = style({
  fontSize: vars.fontSize.sm,
  color: vars.color.textMuted,
});

/** Wireframe `.chip.ap`, aligned to the start. */
export const outcome = style({
  alignSelf: 'flex-start',
  display: 'flex',
  alignItems: 'center',
  gap: vars.space['1.5'],
  padding: `${vars.space['1.5']} ${vars.space['2']}`,
  borderRadius: vars.radius.md,
  fontSize: vars.fontSize.xs,
  lineHeight: vars.lineHeight.snug,
});

export const dot = style({
  flex: 'none',
  width: vars.space['2'],
  height: vars.space['2'],
  borderRadius: vars.radius.pill,
});
