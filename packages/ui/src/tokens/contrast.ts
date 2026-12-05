/**
 * WCAG contrast helpers and the list of text/background pairs the components use.
 * The unit test (contrast.test.ts) checks every pair in both themes.
 * When a component puts text or a UI boundary on a new background, add the pair here.
 */
import { type ColorTokens, statusNames } from './tokens';

type Rgba = { r: number; g: number; b: number; a: number };

/** Parses #RGB, #RRGGBB and rgb()/rgba(). */
export function parseColor(input: string): Rgba {
  const value = input.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value);
  if (hex?.[1]) {
    const h = hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join('') : hex[1];
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
      a: 1,
    };
  }
  const fn = /^rgba?\(([^)]+)\)$/i.exec(value);
  if (fn?.[1]) {
    const [r = 0, g = 0, b = 0, a = 1] = fn[1].split(',').map((part) => parseFloat(part));
    return { r, g, b, a };
  }
  throw new Error(`Unsupported colour: ${input}`);
}

/** Every colour stop in a value: a plain colour returns itself, a gradient returns its stops. */
export function colorStops(value: string): string[] {
  return value.match(/#[0-9a-f]{3,6}\b|rgba?\([^)]+\)/gi) ?? [];
}

/** Paints a (possibly translucent) colour over an opaque base. */
export function composite(fg: string, base: string): Rgba {
  const top = parseColor(fg);
  const under = parseColor(base);
  const mix = (a: number, b: number) => a * top.a + b * (1 - top.a);
  return { r: mix(top.r, under.r), g: mix(top.g, under.g), b: mix(top.b, under.b), a: 1 };
}

function luminance({ r, g, b }: Rgba): number {
  const channel = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** Contrast ratio of `fg` painted on the opaque `bg`. */
export function contrastRatio(fg: string, bg: string): number {
  const a = luminance(composite(fg, bg));
  const b = luminance(parseColor(bg));
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export const AA_TEXT = 4.5;
export const AA_UI = 3;

export type ContrastPair = {
  /** Where the pair appears. */
  name: string;
  /** Foreground; a gradient (e.g. gradient text) is checked at every stop. */
  fg: (c: ColorTokens) => string;
  /** Background; a gradient is checked at every stop. */
  bg: (c: ColorTokens) => string;
  min: number;
};

const text = (name: string, fg: ContrastPair['fg'], bg: ContrastPair['bg']): ContrastPair => ({
  name,
  fg,
  bg,
  min: AA_TEXT,
});
const ui = (name: string, fg: ContrastPair['fg'], bg: ContrastPair['bg']): ContrastPair => ({
  name,
  fg,
  bg,
  min: AA_UI,
});

export const contrastPairs: ContrastPair[] = [
  // Gradient "Orca" in the wordmark: on the dashboard's solid top bar and the landing page.
  text(
    'wordmark accent on chrome',
    (c) => c.wordmarkAccent,
    (c) => c.chrome,
  ),
  text(
    'wordmark accent on page',
    (c) => c.wordmarkAccent,
    (c) => c.bg,
  ),
  // Body text on every base surface.
  text(
    'text on page',
    (c) => c.text,
    (c) => c.bg,
  ),
  text(
    'text on surface',
    (c) => c.text,
    (c) => c.surface,
  ),
  text(
    'text on sunken surface',
    (c) => c.text,
    (c) => c.surfaceSunken,
  ),
  text(
    'text on chrome',
    (c) => c.text,
    (c) => c.chrome,
  ),
  // Muted text: captions, footer links, weekday header, outside-month days, PRO badge.
  text(
    'muted on page',
    (c) => c.textMuted,
    (c) => c.bg,
  ),
  text(
    'muted on surface',
    (c) => c.textMuted,
    (c) => c.surface,
  ),
  text(
    'muted on sunken surface',
    (c) => c.textMuted,
    (c) => c.surfaceSunken,
  ),
  text(
    'muted on chrome',
    (c) => c.textMuted,
    (c) => c.chrome,
  ),
  text(
    'muted on today cell',
    (c) => c.textMuted,
    (c) => c.calendar.today,
  ),
  // Pink text: active nav item, New badge, account avatar, hero emphasis, link hover.
  text(
    'brand text on soft pink',
    (c) => c.brandText,
    (c) => c.brandSoft,
  ),
  text(
    'brand text on page',
    (c) => c.brandText,
    (c) => c.bg,
  ),
  text(
    'brand text on surface',
    (c) => c.brandText,
    (c) => c.surface,
  ),
  // Today's day number.
  text(
    'on-brand on brand',
    (c) => c.onBrand,
    (c) => c.brand,
  ),
  // Primary buttons: ink on the gradient (light) or solid pink (dark).
  text(
    'primary button label',
    (c) => c.action.primary.fg,
    (c) => c.action.primary.bg,
  ),
  // Workspace avatar: page colour on ink.
  text(
    'workspace initial',
    (c) => c.bg,
    (c) => c.text,
  ),
  // Status chips (legend, events, preview).
  ...statusNames.map((s) =>
    text(
      `${s} chip`,
      (c) => c.status[s].fg,
      (c) => c.status[s].bg,
    ),
  ),
  // Focus ring (brand pink) against everything it can sit on.
  ui(
    'focus ring on page',
    (c) => c.brand,
    (c) => c.bg,
  ),
  ui(
    'focus ring on surface',
    (c) => c.brand,
    (c) => c.surface,
  ),
  ui(
    'focus ring on sunken surface',
    (c) => c.brand,
    (c) => c.surfaceSunken,
  ),
  ui(
    'focus ring on chrome',
    (c) => c.brand,
    (c) => c.chrome,
  ),
  // Form field edge, outside (page) and inside (field fill).
  ...(['start', 'mid', 'end'] as const).flatMap((stop) => [
    ui(
      `field edge ${stop} on page`,
      (c) => c.fieldEdge[stop],
      (c) => c.bg,
    ),
    ui(
      `field edge ${stop} on field fill`,
      (c) => c.fieldEdge[stop],
      (c) => c.surface,
    ),
  ]),
];
