import { describe, it, expect } from 'vitest';
import { lanceringsBlokkades } from './lancering';
import { SITE_URL, VOOR_LANCERING } from './site';
import { JURIDISCH } from './i18n/juridisch';

const klaar = {
  siteUrl: 'https://atelierthomissen.be',
  teksten: ['Een gewone zin.'],
  concept: '',
};

describe('lanceringspoort (#42)', () => {
  it('klaar: geen blokkades', () => {
    expect(lanceringsBlokkades(klaar)).toEqual([]);
  });
  it('tijdelijk adres', () => {
    expect(lanceringsBlokkades({ ...klaar, siteUrl: 'https://x.y.workers.dev' }).join()).toMatch(
      /workers\.dev/,
    );
  });
  it('placeholder tussen haken in een tekst', () => {
    expect(
      lanceringsBlokkades({ ...klaar, teksten: ['Na [termijn nog te bepalen].'] }).join(),
    ).toMatch(/termijn nog te bepalen/);
  });
  it('conceptmelding op de privacyverklaring', () => {
    expect(lanceringsBlokkades({ ...klaar, concept: 'Concept van ...' }).join()).toMatch(
      /concept/i,
    );
  });

  // De echte poort: zodra VOOR_LANCERING op false staat, faalt deze test tot alles klaar is.
  it.runIf(!VOOR_LANCERING)('de site is klaar voor de lancering', () => {
    const teksten = (['nl', 'en'] as const).flatMap((taal) =>
      [...JURIDISCH[taal].privacy.secties, ...JURIDISCH[taal].colofon.secties].flatMap((s) => [
        ...s.alineas,
        ...(s.lijst ?? []),
      ]),
    );
    const concept = JURIDISCH.nl.privacy.concept + JURIDISCH.en.privacy.concept;
    expect(lanceringsBlokkades({ siteUrl: SITE_URL, teksten, concept })).toEqual([]);
  });
});
