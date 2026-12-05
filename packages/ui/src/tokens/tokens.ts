/**
 * Design tokens: the single source of truth for both themes.
 * The vanilla-extract theme (theme.css.ts) turns these into --ho-* CSS custom properties.
 * Values come from design-reference/Main.dc.html and Landing.dc.html (the `T` tables and the
 * `.lt` / `.dk` glow rules). Wireframe short names are noted in comments.
 */

export type ThemeName = 'light' | 'dark';

export type StatusName = 'scheduled' | 'awaiting' | 'approved' | 'revision' | 'draft';
export const statusNames: readonly StatusName[] = [
  'scheduled',
  'awaiting',
  'approved',
  'revision',
  'draft',
];

type Pair = { bg: string; fg: string };

export type ColorTokens = {
  bg: string; // bg: page
  surface: string; // sf
  surfaceSunken: string; // sf2
  border: string; // bd
  text: string; // tx
  textMuted: string; // mu
  chrome: string; // chrome: top bar, sidebar, footer (always solid)
  brand: string; // pk: accents, today number, focus ring
  onBrand: string; // onpk
  brandSoft: string; // pks
  brandText: string; // pkt
  warning: string; // the "Reconnect accounts" dot
  /** Pink gradient clipped to text: "Orca" in the wordmarks and the hero's accent word. */
  textGradient: string;
  action: { primary: { bg: string; fg: string; divider: string } }; // pkb, onpkb, pkdiv
  /** Form field edge: three gradient stops, strong enough for the 3:1 UI boundary rule. */
  fieldEdge: { start: string; mid: string; end: string };
  calendar: { today: string; gridLine: string }; // today (plain fallback), cell borders
  status: Record<StatusName, Pair>; // scb/sct, awb/awt, apb/apt, rvb/rvt, drb/drt
};

export const color: Record<ThemeName, ColorTokens> = {
  light: {
    bg: '#FAFAF9',
    surface: '#FFFFFF',
    surfaceSunken: '#F3F3F1',
    border: '#E7E6E3',
    text: '#0B0D10',
    textMuted: '#6B6B66',
    chrome: '#FFFFFF',
    brand: '#D61F69',
    onBrand: '#FFFFFF',
    brandSoft: '#FCE7F0',
    brandText: '#A3154F',
    warning: '#F59E0B',
    // Darker than the dark-theme stops so both ends keep 4.5:1 on white chrome.
    textGradient: 'linear-gradient(90deg, #D8204A, #C41C86)',
    action: {
      primary: {
        bg: 'linear-gradient(170deg, #FF7AB8 0%, #F24D9C 100%)',
        fg: '#0B0D10',
        divider: 'rgba(11, 13, 16, 0.25)',
      },
    },
    fieldEdge: {
      start: 'rgba(11, 13, 16, 0.6)',
      mid: 'rgba(11, 13, 16, 0.5)',
      end: '#D61F69',
    },
    calendar: { today: '#FDF4F8', gridLine: '#E7E6E3' },
    status: {
      scheduled: { bg: '#E0ECFF', fg: '#1E40AF' },
      awaiting: { bg: '#FEF3C7', fg: '#854D0E' },
      approved: { bg: '#E3F5E9', fg: '#166534' },
      revision: { bg: '#FDE8E1', fg: '#9A3412' },
      draft: { bg: '#EFEFEC', fg: '#4A4A46' },
    },
  },
  dark: {
    bg: '#0B0D10',
    surface: '#1C1C1B',
    surfaceSunken: '#262625',
    border: '#30302E',
    text: '#FAFAF9',
    textMuted: '#A3A39E',
    chrome: '#121315',
    brand: '#FF5CA8',
    onBrand: '#0B0D10',
    brandSoft: '#3A1426',
    brandText: '#FF8CC0',
    warning: '#F59E0B',
    textGradient: 'linear-gradient(90deg, #FF3D5A, #E8409A)',
    action: {
      primary: {
        bg: '#FF5CA8',
        fg: '#0B0D10',
        divider: 'rgba(11, 13, 16, 0.35)',
      },
    },
    fieldEdge: {
      start: 'rgba(255, 255, 255, 0.5)',
      mid: 'rgba(255, 255, 255, 0.4)',
      end: '#FF5CA8',
    },
    calendar: { today: '#241520', gridLine: 'rgba(255, 255, 255, 0.06)' },
    status: {
      scheduled: { bg: '#102341', fg: '#8DB6FF' },
      awaiting: { bg: '#3A2C0B', fg: '#F5C451' },
      approved: { bg: '#12301F', fg: '#7EE2A8' },
      revision: { bg: '#3B1A10', fg: '#FF9B7A' },
      draft: { bg: '#2A2A28', fg: '#C9C9C4' },
    },
  },
};

/**
 * Glow recipes: layered padding-box fills over a border-box gradient (the 1px "glow border"),
 * plus shadows. Components get them through the recipes in src/recipes/glow.css.ts.
 * Dark uses one fill for every glow surface (the wireframe's `.dk .gl` rule).
 */
export type GlowTokens = {
  surface: { fill: string; shadow: string; shadowHover: string };
  card: { fill: string; shadow: string };
  sunken: { fill: string; shadow: string };
  accent: { fill: string; shadow: string };
  field: { fill: string; shadow: string };
  primary: { shadow: string; shadowHover: string };
  hero: { shadow: string };
  today: { fill: string; ring: string; numberShadow: string };
  navActive: { ring: string };
  page: { app: string; landing: string };
};

const lightShadow = '0 1px 2px rgba(11, 13, 16, 0.04), 0 6px 20px -10px rgba(11, 13, 16, 0.12)';
const lightSurfaceFill =
  'radial-gradient(140% 120% at 0% 0%, rgba(214, 31, 105, 0.035), transparent 55%) padding-box, ' +
  'linear-gradient(180deg, #FFFFFF, #FCFCFB) padding-box, ' +
  'linear-gradient(150deg, rgba(11, 13, 16, 0.16), rgba(11, 13, 16, 0.05) 45%, rgba(214, 31, 105, 0.32)) border-box';

const darkSurfaceFill =
  'radial-gradient(140% 120% at 0% 0%, rgba(255, 255, 255, 0.07), transparent 55%) padding-box, ' +
  'linear-gradient(#1C1C1B, #1C1C1B) padding-box, ' +
  'linear-gradient(150deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.05) 45%, rgba(255, 92, 168, 0.3)) border-box';

const fieldFill = (surface: string, edge: ColorTokens['fieldEdge']) =>
  `linear-gradient(${surface}, ${surface}) padding-box, ` +
  `linear-gradient(150deg, ${edge.start}, ${edge.mid} 45%, ${edge.end}) border-box`;

export const glow: Record<ThemeName, GlowTokens> = {
  light: {
    surface: {
      fill: lightSurfaceFill,
      shadow: lightShadow,
      shadowHover: '0 7px 18px -10px rgba(214, 31, 105, 0.31)',
    },
    card: {
      fill:
        'linear-gradient(#FFFFFF, #FFFFFF) padding-box, ' +
        'linear-gradient(150deg, rgba(11, 13, 16, 0.14), rgba(11, 13, 16, 0.06)) border-box',
      shadow: lightShadow,
    },
    sunken: {
      fill:
        'linear-gradient(#F3F3F1, #F3F3F1) padding-box, ' +
        'linear-gradient(150deg, rgba(11, 13, 16, 0.12), rgba(11, 13, 16, 0.04) 45%, rgba(214, 31, 105, 0.25)) border-box',
      shadow: 'none',
    },
    accent: {
      fill:
        'radial-gradient(140% 120% at 0% 0%, rgba(214, 31, 105, 0.08), transparent 60%) padding-box, ' +
        'linear-gradient(#FFFFFF, #FFFFFF) padding-box, ' +
        'linear-gradient(150deg, rgba(11, 13, 16, 0.14), rgba(11, 13, 16, 0.04) 45%, rgba(214, 31, 105, 0.35)) border-box',
      shadow: 'none',
    },
    field: { fill: fieldFill('#FFFFFF', color.light.fieldEdge), shadow: lightShadow },
    primary: {
      shadow:
        'inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 0 0 1px rgba(214, 31, 105, 0.18), 0 8px 24px -8px rgba(242, 77, 156, 0.6)',
      shadowHover:
        'inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 0 0 1px rgba(214, 31, 105, 0.22), 0 10px 28px -8px rgba(242, 77, 156, 0.75)',
    },
    hero: {
      shadow: '0 40px 80px -40px rgba(214, 31, 105, 0.35), 0 2px 6px rgba(11, 13, 16, 0.05)',
    },
    today: {
      fill: 'radial-gradient(120% 90% at 0% 0%, rgba(214, 31, 105, 0.09), transparent 70%)',
      ring: 'inset 0 0 0 1px rgba(214, 31, 105, 0.3)',
      numberShadow: '0 4px 14px -2px rgba(214, 31, 105, 0.55)',
    },
    navActive: { ring: 'inset 0 0 0 1px rgba(214, 31, 105, 0.18)' },
    page: {
      app:
        'radial-gradient(1200px 700px at 85% -15%, rgba(214, 31, 105, 0.14), transparent 62%), ' +
        'radial-gradient(900px 560px at 0% -10%, rgba(124, 108, 255, 0.08), transparent 60%), ' +
        'radial-gradient(1000px 600px at 5% 110%, rgba(214, 31, 105, 0.08), transparent 60%), #FAFAF9',
      landing:
        'radial-gradient(1200px 700px at 85% -10%, rgba(214, 31, 105, 0.14), transparent 62%), ' +
        'radial-gradient(900px 560px at 0% -5%, rgba(124, 108, 255, 0.08), transparent 60%), ' +
        'radial-gradient(1000px 600px at 5% 75%, rgba(214, 31, 105, 0.07), transparent 60%), #FAFAF9',
    },
  },
  dark: {
    surface: {
      fill: darkSurfaceFill,
      shadow: 'none',
      shadowHover: '0 7px 24px -10px rgba(255, 92, 168, 0.42)',
    },
    // Calendar card: white edge glow from the top left, pink from the top right, over a faint
    // white edge (the shared surface gradient puts the pink bottom right).
    card: {
      fill:
        'radial-gradient(140% 120% at 0% 0%, rgba(255, 255, 255, 0.07), transparent 55%) padding-box, ' +
        'linear-gradient(#1C1C1B, #1C1C1B) padding-box, ' +
        'radial-gradient(60% 90% at 0% 0%, rgba(255, 255, 255, 0.3), transparent) border-box, ' +
        'radial-gradient(60% 90% at 100% 0%, rgba(255, 92, 168, 0.3), transparent) border-box, ' +
        'linear-gradient(rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.05)) border-box',
      shadow: 'none',
    },
    sunken: { fill: darkSurfaceFill, shadow: 'none' },
    accent: { fill: darkSurfaceFill, shadow: 'none' },
    field: { fill: fieldFill('#1C1C1B', color.dark.fieldEdge), shadow: 'none' },
    primary: {
      shadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.18), 0 8px 30px -8px rgba(255, 92, 168, 0.65)',
      // The wireframe's generic `.dk .btn:hover` wins over `.dk .pri` here.
      shadowHover: '0 8px 28px -10px rgba(255, 92, 168, 0.55)',
    },
    hero: { shadow: '0 40px 100px -40px rgba(255, 92, 168, 0.45)' },
    today: {
      fill: 'radial-gradient(120% 90% at 0% 0%, rgba(255, 92, 168, 0.16), transparent 70%)',
      ring: 'inset 0 0 0 1px rgba(255, 92, 168, 0.45)',
      numberShadow: '0 0 18px rgba(255, 92, 168, 0.6)',
    },
    navActive: { ring: 'inset 0 0 0 1px rgba(255, 92, 168, 0.3)' },
    page: {
      app:
        'radial-gradient(900px 520px at 18% -12%, rgba(255, 92, 168, 0.1), transparent 60%), ' +
        'radial-gradient(800px 480px at 100% -10%, rgba(255, 255, 255, 0.05), transparent 60%), #0B0D10',
      landing:
        'radial-gradient(1100px 620px at 85% -10%, rgba(255, 92, 168, 0.14), transparent 62%), ' +
        'radial-gradient(900px 520px at 0% -5%, rgba(255, 255, 255, 0.05), transparent 60%), #0B0D10',
    },
  },
};

/** Everything that changes with the theme. */
export const themeTokens: Record<ThemeName, { color: ColorTokens; glow: GlowTokens }> = {
  light: { color: color.light, glow: glow.light },
  dark: { color: color.dark, glow: glow.dark },
};

/** Sizes used in the wireframes. Keys are named by size, not by use. */
export const radius = {
  xs: '4px', // network tag
  sm: '6px', // PRO badge
  md: '8px', // event chips, segmented options, nav pill links
  lg: '10px', // dashboard buttons, nav items, segmented and theme groups
  xl: '12px', // landing buttons, preview day columns
  '2xl': '14px', // trial card
  '3xl': '16px', // calendar card, feedback card
  '4xl': '20px', // hero preview card
  pill: '9999px',
} as const;

/** 4px base scale. Keys are multiples of the base unit; half steps match the wireframes. */
export const space = {
  '0': '0px',
  '0.25': '1px',
  '0.5': '2px',
  '0.75': '3px',
  '1': '4px',
  '1.25': '5px',
  '1.5': '6px',
  '1.75': '7px',
  '2': '8px',
  '2.5': '10px',
  '3': '12px',
  '3.5': '14px',
  '4': '16px',
  '4.5': '18px',
  '5': '20px',
  '6': '24px',
  '6.5': '26px', // calendar day number
  '7.5': '30px',
  '8': '32px',
  '9': '36px',
  '9.5': '38px', // nav item
  '10': '40px',
  '11': '44px',
  '12': '48px',
  '13': '52px', // workspace switcher
  '14': '56px',
  '16': '64px',
  '18': '72px',
  '20': '80px',
  '24': '96px',
  '32': '128px', // calendar day cell min height
} as const;

/** Font families resolve to the CSS variables that next/font sets, with system fallbacks. */
export const fontFamily = {
  display: 'var(--font-display), ui-sans-serif, system-ui, sans-serif',
  body: 'var(--font-body), ui-sans-serif, system-ui, sans-serif',
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

/** The wireframes' type sizes (21px merged into 20px). */
export const fontSize = {
  '2xs': '10px', // PRO badge, network tag
  xs: '12px', // chips, captions, weekday header
  sm: '13px', // day numbers, small print
  md: '14px', // dashboard body
  lg: '15px', // landing body
  xl: '18px', // lede, preview heading
  '2xl': '20px', // footer brand
  wordmark: '26px', // landing and dashboard wordmark
  '3xl': '28px', // dashboard page title
  hero: 'clamp(40px, 6vw, 76px)',
} as const;

export const lineHeight = {
  hero: '1.02',
  tight: '1.1',
  snug: '1.25',
  normal: '1.45',
  relaxed: '1.55',
} as const;

export const letterSpacing = {
  tightest: '-0.035em', // hero heading
  tighter: '-0.02em', // page title
  tight: '-0.01em', // wordmark
  wide: '0.02em', // weekday header
  wider: '0.04em', // PRO badge
} as const;

/**
 * Fixed illustration colours: the orca theme-toggle icons look the same in both themes
 * (pink-and-white = light, black-and-white = dark).
 */
export const illustration = {
  orcaPink: '#D61F69',
  orcaWhite: '#FFFFFF',
  orcaInk: '#0B0D10',
  orcaOutline: '#FAFAF9',
} as const;

/** Layout widths from the wireframes. Keys are named by use. */
export const size = {
  sidebar: '248px', // dashboard sidebar (wireframe flex: 1 1 248px; it barely grows)
  content: '1200px', // header, hero and footer content width
  preview: '1040px', // hero product preview
  heading: '900px', // hero heading measure
  lede: '620px', // hero lede measure
  feedbackCard: '300px',
  emailField: '280px',
  previewDay: '240px', // preview day column min height
  footerBrand: '260px', // footer brand block flex basis
  footerColumn: '150px', // footer link column flex basis
} as const;

export const staticTokens = {
  illustration,
  radius,
  size,
  space,
  fontFamily,
  fontWeight,
  fontSize,
  lineHeight,
  letterSpacing,
};
export type StaticTokens = typeof staticTokens;

/**
 * Media queries (CSS variables can't be used in media conditions, so these are plain strings).
 * `stacked`: below ~900px the dashboard sidebar stacks above the content.
 */
export const media = {
  stacked: 'screen and (max-width: 899px)',
} as const;

/** Prefix for every generated CSS custom property, e.g. --ho-color-bg. */
export const cssPrefix = 'ho';

/**
 * Token key to a CSS-variable-safe segment: camelCase to kebab-case and "." to "_",
 * e.g. surfaceSunken -> surface-sunken, 0.5 -> 0_5.
 */
export const toKebab = (key: string): string =>
  key
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([a-zA-Z])([0-9])/g, '$1-$2')
    .replace(/\./g, '_')
    .toLowerCase();
