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

describe('titelRegels met gemeten breedte', () => {
  // Breed teken W telt 3, de rest 1: zo simuleren we proportionele letters.
  const meet = (tekst: string) => [...tekst].reduce((som, c) => som + (c === 'W' ? 3 : 1), 0);

  it('breekt op gemeten breedte, niet op aantal tekens', () => {
    expect(titelRegels('WWW aaa', 9, 3, meet)).toEqual(['WWW', 'aaa']);
  });
  it('elke regel past binnen de maximale breedte', () => {
    const regels = titelRegels('WAAAAW WAAAAW WWWWWWWWWW aa', 10, 5, meet);
    for (const regel of regels) expect(meet(regel)).toBeLessThanOrEqual(10);
  });
  it('kapt af zonder spatie voor de ellips', () => {
    expect(titelRegels('een twee drie vier vijf', 9, 1)).toEqual(['een twee…']);
  });
  it('lege titel geeft geen regels', () => {
    expect(titelRegels('   ', 10, 3)).toEqual([]);
  });
});
