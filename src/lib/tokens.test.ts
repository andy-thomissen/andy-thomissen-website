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
  it('past thema-overrides toe, ook in verwijzingen', () => {
    expect(tokens(CSS, '.donker')['--b']).toBe('oklch(0 0 0)');
  });
  it('meldt een ontbrekend blok', () => {
    expect(() => blok(CSS, '.licht')).toThrow('Blok .licht ontbreekt');
  });
});
