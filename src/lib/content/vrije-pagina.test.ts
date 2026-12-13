import { describe, it, expect } from 'vitest';
import { vrijePagina } from './vrije-pagina';
import { VOORBEELD } from './voorbeeld-inhoud';

const over = VOORBEELD.paginas[0]!;
const blok = (tekst: string) => [
  {
    _type: 'block' as const,
    _key: tekst,
    children: [{ _type: 'span' as const, _key: 's', text: tekst }],
  },
];

describe('vrijePagina', () => {
  it('met inhoud in de taal: tekst, geen melding, indexeerbaar', () => {
    const r = vrijePagina([over], 'overAndy', 'en');
    expect(r.html).toContain('<p>');
    expect(r.melding).toBe(false);
    expect(r.talenMetInhoud).toEqual(['nl', 'en']);
  });

  it('document zonder Engelse tekst: melding op EN, geen hreflang naar EN', () => {
    const alleenNl = {
      ...over,
      inhoud: { _type: 'rijkeTekstNlEn' as const, nl: blok('Alleen NL') },
    };
    const en = vrijePagina([alleenNl], 'overAndy', 'en');
    expect(en.html).toBe('');
    expect(en.melding).toBe(true);
    expect(en.talenMetInhoud).toEqual(['nl']);
    expect(vrijePagina([alleenNl], 'overAndy', 'nl').melding).toBe(false);
  });

  it('document ontbreekt: melding in beide talen (geen lege pagina zonder uitleg)', () => {
    const anders = {
      ...over,
      slug: { ...over.slug, nl: { _type: 'slug' as const, current: 'iets-anders' } },
    };
    for (const taal of ['nl', 'en'] as const) {
      const r = vrijePagina([anders], 'overAndy', taal);
      expect(r.melding).toBe(true);
      expect(r.talenMetInhoud).toEqual([]);
    }
  });

  it('werkwijze zonder eigen tekst: voorlopige stappen, gemarkeerd als voorlopig', () => {
    const r = vrijePagina([over], 'werkwijze', 'nl');
    expect(r.html).toBe('');
    expect(r.voorlopigeStappen).toBe(true);
    expect(r.melding).toBe(false);
  });

  it('een pagina zonder Nederlands webadres breekt de build niet', () => {
    const kapot = { ...over, slug: {} as typeof over.slug };
    expect(() => vrijePagina([kapot, over], 'overAndy', 'nl')).not.toThrow();
  });
});
