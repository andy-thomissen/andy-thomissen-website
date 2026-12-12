import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contrast } from '../../src/lib/kleur';
import { tokens } from '../../src/lib/tokens';

const css = readFileSync(join(process.cwd(), 'src/styles/tokens.css'), 'utf-8');
const t = tokens(css);

// [voorgrond, achtergrond, minimum]; 4.5 = normale tekst (AA), 3 = grote tekst en UI (AA).
const PAREN: [string, string, number][] = [];
for (const vlak of ['--kleur-achtergrond', '--kleur-vlak', '--kleur-vlak-subtiel']) {
  PAREN.push(
    ['--kleur-tekst', vlak, 4.5],
    ['--kleur-tekst-zacht', vlak, 4.5],
    ['--kleur-link', vlak, 4.5],
    ['--kleur-accent', vlak, 4.5],
    ['--kleur-fout', vlak, 4.5],
    ['--kleur-succes', vlak, 4.5],
    ['--kleur-merk', vlak, 3],
    ['--kleur-focus', vlak, 3],
    ['--kleur-rand-sterk', vlak, 3],
    ['--kleur-knop', vlak, 3],
  );
}
PAREN.push(['--kleur-knop-tekst', '--kleur-knop', 4.5]);

describe.each([
  ['licht (:root)', undefined],
  ['donker (.donker)', '.donker'],
])('design tokens %s: kleurcontrast (WCAG 2.2 AA)', (_naam, thema) => {
  const k = tokens(css, thema);
  it.each(PAREN)('%s op %s haalt minimaal %s:1', (voor, achter, minimum) => {
    expect(k[voor], `${voor} ontbreekt`).toBeDefined();
    expect(k[achter], `${achter} ontbreekt`).toBeDefined();
    expect(contrast(k[voor], k[achter])).toBeGreaterThanOrEqual(minimum);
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
