import { describe, it, expect } from 'vitest';
import { blok, tokens } from './tokens';

const CSS = `
/* --commentaar: rood; */
:root { --a: oklch(1 0 0); --b: var(--a); --c: 1rem; }
.donker { --a: oklch(0 0 0); }
`;

describe('tokens', () => {
  it('lost var() op en negeert commentaar', () => {
    expect(tokens(CSS)).toEqual({ '--a': 'oklch(1 0 0)', '--b': 'oklch(1 0 0)', '--c': '1rem' });
  });
  it('volgt de browser: een :root-verwijzing erft de waarde van :root, ook in een thema', () => {
    // --b is op :root berekend als de lichte --a en wordt zo geërfd; .donker overschrijft --b niet.
    expect(tokens(CSS, '.donker')['--b']).toBe('oklch(1 0 0)');
    expect(tokens(CSS, '.donker')['--a']).toBe('oklch(0 0 0)');
  });
  it('lost verwijzingen in het thema zelf op tegen de themawaarden', () => {
    const css = CSS.replace(
      '.donker { --a: oklch(0 0 0); }',
      '.donker { --a: oklch(0 0 0); --d: var(--a); }',
    );
    expect(tokens(css, '.donker')['--d']).toBe('oklch(0 0 0)');
  });
  it('vindt :root ook als er eerder een :root in een @media staat', () => {
    const css = `@media (x) { :root { --a: oklch(0.5 0 0); } }
${CSS}`;
    expect(tokens(css)['--c']).toBe('1rem');
  });
  it('meldt een ontbrekend blok', () => {
    expect(() => blok(CSS, '.licht')).toThrow('Blok .licht ontbreekt');
  });
});
