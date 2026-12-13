import { describe, it, expect } from 'vitest';
import { JURIDISCH } from './juridisch';

const vorm = (secties: { alineas: string[]; lijst?: string[]; link?: unknown }[]) =>
  secties.map((s) => [s.alineas.length, s.lijst?.length ?? 0, Boolean(s.link)]);

describe('juridische teksten', () => {
  it('NL en EN hebben dezelfde opbouw', () => {
    expect(vorm(JURIDISCH.en.privacy.secties)).toEqual(vorm(JURIDISCH.nl.privacy.secties));
    expect(vorm(JURIDISCH.en.colofon.secties)).toEqual(vorm(JURIDISCH.nl.colofon.secties));
  });
  it('de verantwoordelijke krijgt het adres in de tekst zelf', () => {
    for (const taal of ['nl', 'en'] as const) {
      expect(JURIDISCH[taal].privacy.secties[0]!.alineas[0]).toContain('{adres}');
    }
  });
  it('alle AVG-rechten en de rechtsgronden staan erin (NL)', () => {
    const t = JSON.stringify(JURIDISCH.nl.privacy);
    for (const woord of [
      'in te zien',
      'verbeteren',
      'verwijderen',
      'beperken',
      'bezwaar',
      'over te laten dragen',
      'binnen een maand',
      '6, lid 1, b',
      '6, lid 1, f',
      'vrijwillig',
      'geautomatiseerde',
    ]) {
      expect(t).toContain(woord);
    }
  });
  it('NL in de u-vorm, nooit je/jij', () => {
    expect(JSON.stringify(JURIDISCH.nl)).not.toMatch(/\b(je|jij|jouw)\b/i);
  });
  it('geen statistieken genoemd zolang die er niet zijn (#36 voegt ze toe)', () => {
    expect(JSON.stringify(JURIDISCH)).not.toMatch(/statistiek|statistics|analytics/i);
  });
});
