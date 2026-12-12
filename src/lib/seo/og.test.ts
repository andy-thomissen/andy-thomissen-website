import { describe, it, expect } from 'vitest';
import { ogPad, titelRegels } from './og';

describe('ogPad', () => {
  it('zet een paginapad om naar het pad van de OG-afbeelding', () => {
    expect(ogPad('/')).toBe('/og/index.png');
    expect(ogPad('/en/')).toBe('/og/en/index.png');
    expect(ogPad('/brand/iconen/')).toBe('/og/brand/iconen/index.png');
    expect(ogPad('/zonder-slash')).toBe('/og/zonder-slash/index.png');
  });
});

describe('titelRegels', () => {
  it('breekt op woorden', () => {
    expect(titelRegels('Massief eiken tafel op maat', 14, 3)).toEqual([
      'Massief eiken',
      'tafel op maat',
    ]);
  });
  it('kapt af met een ellips na het maximum aantal regels', () => {
    expect(titelRegels('een twee drie vier vijf zes zeven', 9, 2)).toEqual([
      'een twee',
      'drie vie…',
    ]);
  });
  it('breekt een te lang woord hard af', () => {
    expect(titelRegels('Zwaluwstaartverbinding', 10, 3)).toEqual([
      'Zwaluwstaa',
      'rtverbindi',
      'ng',
    ]);
  });
});
