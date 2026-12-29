// Titels en beschrijvingen voor zoekmachines (#106, docs/seo/contentplan.md).
import { describe, it, expect } from 'vitest';
import { VOORBEELD } from '../content/voorbeeld-inhoud';
import { HOME } from '../i18n/home';
import { PAGINAS } from '../i18n/paginas';
import { CONTACT } from '../i18n/contact';
import { TALEN } from '../i18n/talen';
import { inTaal } from '../sanity/taal';
import { pageTitle } from '../site';

const paginas = TALEN.flatMap((taal) => [
  { naam: `home ${taal}`, titel: HOME[taal].titel, tekst: HOME[taal].beschrijving },
  ...[
    PAGINAS[taal].diensten,
    PAGINAS[taal].projecten,
    CONTACT[taal].faq,
    CONTACT[taal].contact,
  ].map((p) => ({ naam: `${p.titel} ${taal}`, titel: p.seoTitel, tekst: p.beschrijving })),
  ...[...VOORBEELD.diensten, ...VOORBEELD.paginas].map((d) => ({
    naam: `${d._id} ${taal}`,
    titel: inTaal(d.seo?.titel, taal) ?? '',
    tekst: inTaal(d.seo?.beschrijving, taal) ?? '',
  })),
]);

describe('titels en beschrijvingen', () => {
  it.each(paginas)('$naam past in een zoekresultaat', ({ titel, tekst }) => {
    expect(titel).toBeTruthy();
    // Vuistregel: langer kort Google vaak af.
    expect(pageTitle(titel).length).toBeLessThanOrEqual(60);
    expect(tekst.length).toBeGreaterThanOrEqual(70);
    expect(tekst.length).toBeLessThanOrEqual(160);
  });
  it('elke pagina heeft een eigen titel en beschrijving', () => {
    expect(new Set(paginas.map((p) => p.titel)).size).toBe(paginas.length);
    expect(new Set(paginas.map((p) => p.tekst)).size).toBe(paginas.length);
  });
  it('de home noemt beide beroepsnamen en de plaats', () => {
    expect(HOME.nl.titel).toMatch(/schrijnwerker/i);
    expect(HOME.nl.titel).toMatch(/meubelmaker/i);
    expect(HOME.nl.titel).toContain('Lanaken');
  });
});

describe('dienstteksten', () => {
  it.each(VOORBEELD.diensten.map((d) => ({ id: d._id, d })))(
    '$id heeft een eigen tekst',
    ({ d }) => {
      for (const taal of TALEN) {
        const tekst = (d.omschrijving?.[taal] ?? [])
          .flatMap((b) => (b.children ?? []).map((c) => c.text ?? ''))
          .join(' ');
        expect(tekst.split(/\s+/).length).toBeGreaterThan(70);
        expect(tekst).not.toMatch(/voorbeeldtekst|example text/i);
      }
    },
  );
});
