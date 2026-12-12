import { describe, it, expect } from 'vitest';
import { parseOklch, oklchNaarSrgb, contrast } from './kleur';

describe('parseOklch', () => {
  it('leest oklch(L C H) met L als getal of percentage', () => {
    expect(parseOklch('oklch(0.6 0.1 62)')).toEqual({ l: 0.6, c: 0.1, h: 62 });
    expect(parseOklch('oklch(60% 0.1 62deg)')).toEqual({ l: 0.6, c: 0.1, h: 62 });
  });
  it('weigert iets dat geen oklch is', () => {
    expect(() => parseOklch('#ffffff')).toThrow();
  });
});

describe('oklchNaarSrgb', () => {
  it('zet wit en zwart exact om', () => {
    expect(oklchNaarSrgb({ l: 1, c: 0, h: 0 }).map((v) => Math.round(v * 255))).toEqual([
      255, 255, 255,
    ]);
    expect(oklchNaarSrgb({ l: 0, c: 0, h: 0 }).map((v) => Math.round(v * 255))).toEqual([0, 0, 0]);
  });
});

describe('contrast (WCAG 2.x)', () => {
  it('wit op zwart is 21:1', () => {
    expect(contrast('oklch(1 0 0)', 'oklch(0 0 0)')).toBeCloseTo(21, 1);
  });
  it('is symmetrisch', () => {
    expect(contrast('oklch(0.4 0 0)', 'oklch(0.9 0 0)')).toBeCloseTo(
      contrast('oklch(0.9 0 0)', 'oklch(0.4 0 0)'),
      6,
    );
  });
  it('gelijke kleuren geven 1:1', () => {
    expect(contrast('oklch(0.6 0.1 62)', 'oklch(0.6 0.1 62)')).toBeCloseTo(1, 6);
  });
});
