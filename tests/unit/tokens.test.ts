import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contrast } from '../../src/lib/kleur';

const css = readFileSync(join(process.cwd(), 'src/styles/tokens.css'), 'utf-8');

/** Alle custom properties uit tokens.css, met var()-verwijzingen opgelost. */
function tokens(): Record<string, string> {
  const ruw: Record<string, string> = {};
  for (const m of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) ruw[m[1]] ??= m[2].trim();
  const los = (v: string, diepte = 0): string => {
    const m = /^var\((--[\w-]+)\)$/.exec(v);
    if (!m || diepte > 5) return v;
    if (!(m[1] in ruw)) throw new Error(`Onbekend token ${m[1]}`);
    return los(ruw[m[1]], diepte + 1);
  };
  return Object.fromEntries(Object.entries(ruw).map(([k, v]) => [k, los(v)]));
}

const t = tokens();

// [voorgrond, achtergrond, minimum]; 4.5 = normale tekst (AA), 3 = grote tekst en UI (AA).
const PAREN: [string, string, number][] = [
  ['--kleur-tekst', '--kleur-achtergrond', 4.5],
  ['--kleur-tekst-zacht', '--kleur-achtergrond', 4.5],
  ['--kleur-link', '--kleur-achtergrond', 4.5],
  ['--kleur-tekst', '--kleur-vlak', 4.5],
  ['--kleur-tekst-zacht', '--kleur-vlak', 4.5],
  ['--kleur-link', '--kleur-vlak', 4.5],
  ['--kleur-knop-tekst', '--kleur-knop', 4.5],
  ['--kleur-focus', '--kleur-achtergrond', 3],
  ['--kleur-rand-sterk', '--kleur-achtergrond', 3],
  ['--kleur-fout', '--kleur-achtergrond', 4.5],
  ['--kleur-succes', '--kleur-achtergrond', 4.5],
  ['--kleur-donker-tekst', '--kleur-donker-achtergrond', 4.5],
  ['--kleur-donker-tekst-zacht', '--kleur-donker-achtergrond', 4.5],
  ['--kleur-donker-accent', '--kleur-donker-achtergrond', 4.5],
  ['--kleur-donker-focus', '--kleur-donker-achtergrond', 3],
];

describe('design tokens: kleurcontrast (WCAG 2.2 AA)', () => {
  it.each(PAREN)('%s op %s haalt minimaal %s:1', (voor, achter, minimum) => {
    expect(t[voor], `${voor} ontbreekt`).toBeDefined();
    expect(t[achter], `${achter} ontbreekt`).toBeDefined();
    expect(contrast(t[voor], t[achter])).toBeGreaterThanOrEqual(minimum);
  });
});

describe('design tokens: volledigheid', () => {
  it.each([
    '--font-tekst',
    '--font-display',
    '--tekst-s',
    '--tekst-m',
    '--tekst-xl',
    '--tekst-4xl',
    '--ruimte-s',
    '--ruimte-m',
    '--ruimte-xl',
    '--radius-m',
    '--schaduw-m',
    '--duur-normaal',
    '--easing-uit',
    '--inhoud-breed',
    '--kantlijn',
  ])('%s bestaat', (naam) => {
    expect(t[naam], `${naam} ontbreekt`).toBeDefined();
  });

  it('vloeiende maten gebruiken clamp()', () => {
    for (const naam of ['--tekst-m', '--tekst-4xl', '--ruimte-m', '--kantlijn']) {
      expect(t[naam]).toMatch(/^clamp\(/);
    }
  });
});
