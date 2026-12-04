import { styleVariants } from '@vanilla-extract/css';

import { vars } from '../tokens/theme.css';
import { statusNames } from '../tokens/tokens';

/** Status fill + text colour pairs (wireframe `.ev.sc`, `.ev.aw`, ...). */
export const statusTone = styleVariants(
  Object.fromEntries(
    statusNames.map((s) => [
      s,
      { background: vars.color.status[s].bg, color: vars.color.status[s].fg },
    ]),
  ) as Record<(typeof statusNames)[number], { background: string; color: string }>,
);
