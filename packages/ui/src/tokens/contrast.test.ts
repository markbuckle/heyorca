import { describe, expect, it } from 'vitest';

import { colorStops, contrastPairs, contrastRatio, parseColor } from './contrast';
import { color, type ThemeName } from './tokens';

const themes: ThemeName[] = ['light', 'dark'];

describe('contrast helpers', () => {
  it('parses hex and rgba colours', () => {
    expect(parseColor('#fff')).toEqual({ r: 255, g: 255, b: 255, a: 1 });
    expect(parseColor('rgba(11, 13, 16, 0.5)')).toEqual({ r: 11, g: 13, b: 16, a: 0.5 });
  });

  it('computes the known black/white ratio', () => {
    expect(contrastRatio('#000000', '#FFFFFF')).toBeCloseTo(21, 5);
  });

  it('reads every stop of a gradient', () => {
    expect(colorStops('linear-gradient(170deg, #FF7AB8 0%, #F24D9C 100%)')).toEqual([
      '#FF7AB8',
      '#F24D9C',
    ]);
  });
});

describe.each(themes)('WCAG AA contrast (%s theme)', (theme) => {
  const tokens = color[theme];

  it.each(contrastPairs.map((pair) => [pair.name, pair] as const))('%s', (_name, pair) => {
    const fgStops = colorStops(pair.fg(tokens));
    const bgStops = colorStops(pair.bg(tokens));
    expect(fgStops.length).toBeGreaterThan(0);
    expect(bgStops.length).toBeGreaterThan(0);

    for (const fg of fgStops) {
      for (const bg of bgStops) {
        const ratio = contrastRatio(fg, bg);
        expect(
          ratio,
          `${fg} on ${bg} is ${ratio.toFixed(2)}:1, needs ${pair.min}:1`,
        ).toBeGreaterThanOrEqual(pair.min);
      }
    }
  });
});
