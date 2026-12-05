/**
 * Placeholder icons, copied from the wireframes' inline SVGs (design-reference/*.dc.html).
 * They are stand-ins for the custom Figma set (roadmap milestone 3): swap the shapes in
 * `iconShapes` and every usage updates. All icons are decorative (aria-hidden) by default
 * and draw with currentColor; give an icon a `title` only when it carries meaning on its own.
 */
import { type ReactNode, type SVGProps, useId } from 'react';

import * as styles from './icons.css';

type IconDef = { shapes: ReactNode; strokeWidth?: number };

const p = (d: string) => <path d={d} />;

export const iconShapes = {
  // Top bar
  sidebar: {
    shapes: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        {p('M9 4v16')}
      </>
    ),
  },
  sparkle: {
    shapes: (
      <>
        {p('M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z')}
        {p('M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z')}
      </>
    ),
  },
  dashboard: {
    shapes: (
      <>
        <rect x="3" y="3" width="8" height="10" rx="2" />
        <rect x="13" y="3" width="8" height="6" rx="2" />
        <rect x="13" y="11" width="8" height="10" rx="2" />
        <rect x="3" y="15" width="8" height="6" rx="2" />
      </>
    ),
  },
  bell: {
    shapes: (
      <>
        {p('M6 17V11a6 6 0 0 1 12 0v6l2 2H4z')}
        {p('M10 21h4')}
      </>
    ),
  },
  // Sidebar navigation
  home: { shapes: p('M4 11l8-7 8 7v9H4z') },
  calendar: { shapes: p('M4 6h16v14H4zM4 10h16M9 3v4M15 3v4') },
  inspo: {
    shapes: p(
      'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z',
    ),
  },
  notes: { shapes: p('M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h4') },
  library: { shapes: p('M4 5h5v15H4zM10 5h5v15h-5zM16 6l4 1-3 13-4-1z') },
  reports: { shapes: p('M4 20h16M7 16v-5M12 16V7M17 16v-8') },
  listening: { shapes: p('M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12') },
  inbox: { shapes: p('M4 5h16v11H9l-5 4z') },
  settings: {
    shapes: p(
      'M12 9a3 3 0 1 0 0 6a3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',
    ),
  },
  // Controls
  chevronDown: { shapes: p('M8 10l4 4 4-4') },
  chevronLeft: { shapes: p('M15 6l-6 6 6 6'), strokeWidth: 2 },
  chevronRight: { shapes: p('M9 6l6 6-6 6'), strokeWidth: 2 },
  chevronsLeft: { shapes: p('M12 6l-6 6 6 6M18 6l-6 6 6 6'), strokeWidth: 2 },
  plus: { shapes: p('M12 5v14M5 12h14'), strokeWidth: 2.2 },
  filter: { shapes: p('M4 6h16M7 12h10M10 18h4') },
  selectDates: {
    shapes: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        {p('M4 10h16M9 3v4M15 3v4')}
      </>
    ),
  },
  share: {
    shapes: (
      <>
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        {p('M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6')}
      </>
    ),
  },
  holiday: { shapes: p('M5 21V4h11l-2 4 2 4H5'), strokeWidth: 2 },
  // Post status
  scheduled: { shapes: p('M12 7v5l3 2M21 12a9 9 0 1 1-18 0a9 9 0 0 1 18 0'), strokeWidth: 2.2 },
  awaiting: {
    shapes: p('M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9'),
    strokeWidth: 2.2,
  },
  approved: { shapes: p('M5 12l5 5L20 7'), strokeWidth: 2.2 },
  revision: { shapes: p('M4 20h4L19 9l-4-4L4 16v4'), strokeWidth: 2.2 },
  draft: { shapes: p('M14 3H6v18h12V7zM14 3v4h4'), strokeWidth: 2.2 },
} satisfies Record<string, IconDef>;

export type IconName = keyof typeof iconShapes;
export const iconNames = Object.keys(iconShapes) as IconName[];

type SvgBaseProps = Omit<SVGProps<SVGSVGElement>, 'children' | 'ref'> & {
  /** Rendered width and height in px. */
  size?: number;
  /** Accessible name. Without it the icon is decorative and hidden from assistive tech. */
  title?: string;
};

export type IconProps = SvgBaseProps & {
  name: IconName;
  strokeWidth?: number;
};

function useA11y(title: string | undefined) {
  const id = useId();
  return title
    ? { role: 'img' as const, 'aria-labelledby': id, titleEl: <title id={id}>{title}</title> }
    : { 'aria-hidden': true as const, focusable: false as const, titleEl: null };
}

export function Icon({ name, size = 18, strokeWidth, title, className, ...props }: IconProps) {
  const def: IconDef = iconShapes[name];
  const { titleEl, ...a11y } = useA11y(title);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth ?? def.strokeWidth ?? 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={[styles.icon, className].filter(Boolean).join(' ')}
      {...a11y}
      {...props}
    >
      {titleEl}
      {def.shapes}
    </svg>
  );
}

/** Placeholder brand mark (our own drawing, not HeyOrca's logo): orca on a pink disc. */
export function LogoMark({ size = 34, title, className, ...props }: SvgBaseProps) {
  const { titleEl, ...a11y } = useA11y(title);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 34 34"
      className={[styles.icon, className].filter(Boolean).join(' ')}
      {...a11y}
      {...props}
    >
      {titleEl}
      <circle cx="17" cy="17" r="17" className={styles.logoDisc} />
      <path
        d="M5 19c0-5 6-8 12-7l3-4 1 5c4 1 6 3 8 5-3 1-4 2-5 3l3 3-5-2c-5 2-12 2-17-3z"
        className={styles.logoBody}
      />
      <circle cx="23" cy="15" r="1.2" className={styles.logoDisc} />
    </svg>
  );
}

const ORCA_BODY = 'M1 12C1 6 9 3 17 4l3-4 1 5c5 1 8 4 10 6-4 1-5 3-7 4l4 3-6-2C16 18 5 18 1 12z';

function Orca({ body, title, className, ...props }: SvgBaseProps & { body: string }) {
  const { titleEl, ...a11y } = useA11y(title);
  return (
    <svg
      width={30}
      height={20}
      viewBox="0 0 32 20"
      className={[styles.icon, className].filter(Boolean).join(' ')}
      {...a11y}
      {...props}
    >
      {titleEl}
      <path d={ORCA_BODY} className={body} />
      <ellipse cx="22.5" cy="8.5" rx="2.2" ry="1.2" className={styles.orcaWhite} />
      <path d="M4 13c6 3 13 3 18 2-6-1-12-1-18-2z" className={styles.orcaWhite} />
    </svg>
  );
}

/** Theme toggle glyph for light: pink-and-white orca. */
export function OrcaLightIcon(props: SvgBaseProps) {
  return <Orca body={styles.orcaPinkBody} {...props} />;
}

/** Theme toggle glyph for dark: black-and-white orca. */
export function OrcaDarkIcon(props: SvgBaseProps) {
  return <Orca body={styles.orcaInkBody} {...props} />;
}

/**
 * The theme toggle's orca with its body in currentColor (white markings stay white), for places
 * that colour it by state, like the Chat mode. Set `orcaOutline` to outline the body.
 */
export function OrcaIcon(props: SvgBaseProps) {
  return <Orca body={styles.orcaCurrentBody} {...props} />;
}
