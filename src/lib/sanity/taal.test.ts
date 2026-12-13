import { describe, it, expect } from 'vitest';
import { inTaal, isVertaald, slugIn, taalPaden } from './taal';

const slug = (nl?: string, en?: string) => ({
  nl: nl ? { current: nl } : undefined,
  en: en ? { current: en } : undefined,
});

type Doc = {
  _id: string;
  titel: { nl?: string; en?: string } | null;
  slug: ReturnType<typeof slug> | null;
  tekst?: { nl?: unknown[]; en?: unknown[] };
};

const BLOK = { _type: 'block', children: [{ _type: 'span', text: 'Tekst' }] };

const vertaald: Doc = {
  _id: 'a',
  titel: { nl: 'Eiken tafel', en: 'Oak table' },
  slug: slug('eiken-tafel', 'oak-table'),
  tekst: { nl: [BLOK], en: [BLOK] },
};
const nlTekst = { nl: [BLOK] };
const alleenNl: Doc = { _id: 'b', titel: { nl: 'Kast' }, slug: slug('kast'), tekst: nlTekst };
const legeEn: Doc = {
  _id: 'c',
  titel: { nl: 'Trap', en: '   ' },
  slug: slug('trap', 'stairs'),
  tekst: { nl: [BLOK], en: [BLOK] },
};
const legeTekst: Doc = { ...vertaald, _id: 'd', tekst: { nl: [BLOK], en: [] } };
const zonderSlug: Doc = { _id: 'e', titel: { nl: 'Zonder' }, slug: slug() };

const OPTIES = {
  basis: { nl: '/projecten/', en: '/en/projects/' },
  slug: (d: Doc) => d.slug,
  vereist: (d: Doc) => [d.titel, d.tekst],
};

describe('inTaal', () => {
  it('geeft de tekst in de gevraagde taal', () => {
    expect(inTaal({ nl: 'Kast', en: 'Cabinet' }, 'en')).toBe('Cabinet');
  });
  it('valt niet terug op het Nederlands', () => {
    expect(inTaal({ nl: 'Kast' }, 'en')).toBeUndefined();
  });
  it('lege tekst of alleen spaties telt als ontbrekend', () => {
    expect(inTaal({ nl: 'Kast', en: '  ' }, 'en')).toBeUndefined();
    expect(inTaal({ nl: 'Kast', en: null }, 'en')).toBeUndefined();
  });
  it('kan met een ontbrekend veld om', () => {
    expect(inTaal(null, 'nl')).toBeUndefined();
    expect(inTaal(undefined, 'nl')).toBeUndefined();
  });
});

describe('slugIn', () => {
  it('geeft de slug in de gevraagde taal, zonder fallback', () => {
    expect(slugIn(slug('kast', 'cabinet'), 'en')).toBe('cabinet');
    expect(slugIn(slug('kast'), 'en')).toBeUndefined();
    expect(slugIn(null, 'nl')).toBeUndefined();
  });
});

describe('isVertaald', () => {
  it('waar als slug en alle vereiste velden in die taal gevuld zijn', () => {
    expect(isVertaald(vertaald, 'en', OPTIES)).toBe(true);
  });
  it('onwaar als een vereist veld ontbreekt, leeg is of een lege lijst is', () => {
    expect(isVertaald(alleenNl, 'en', OPTIES)).toBe(false);
    expect(isVertaald(legeEn, 'en', OPTIES)).toBe(false);
    expect(isVertaald(legeTekst, 'en', OPTIES)).toBe(false);
  });
  it('onwaar zonder slug in die taal', () => {
    expect(isVertaald(zonderSlug, 'nl', OPTIES)).toBe(false);
  });
});

describe('taalPaden', () => {
  const docs = [vertaald, alleenNl, legeEn, zonderSlug];

  it('NL: alle documenten met een NL-slug', () => {
    const paden = taalPaden(docs, 'nl', OPTIES);
    expect(paden.map((p) => p.params.slug)).toEqual(['eiken-tafel', 'kast', 'trap']);
  });

  it('EN: alleen volledig vertaalde documenten, met de Engelse slug', () => {
    const paden = taalPaden(docs, 'en', OPTIES);
    expect(paden.map((p) => p.params.slug)).toEqual(['oak-table']);
    expect(paden[0]!.props).toMatchObject({ taal: 'en', doc: vertaald });
  });

  it('alternatieven bevatten alleen talen die echt bestaan', () => {
    const [eiken, kast, trap] = taalPaden(docs, 'nl', OPTIES);
    expect(eiken!.props.alternatieven).toEqual({
      nl: '/projecten/eiken-tafel/',
      en: '/en/projects/oak-table/',
    });
    expect(kast!.props.alternatieven).toEqual({ nl: '/projecten/kast/' });
    expect(trap!.props.alternatieven).toEqual({ nl: '/projecten/trap/' });
  });
});

describe('taalPaden zonder Nederlandse inhoud', () => {
  it('slaat een document zonder verplichte NL-tekst ook in het Nederlands over', () => {
    const zonderTekst: Doc = { _id: 'f', titel: { nl: 'Bank' }, slug: slug('bank') };
    expect(taalPaden([zonderTekst], 'nl', OPTIES)).toEqual([]);
  });
});

describe('review: EN zonder Nederlands en lege Portable Text', () => {
  it('geen EN-pagina als de Nederlandse versie onvolledig is', () => {
    const alleenEn: Doc = {
      _id: 'g',
      titel: { en: 'Bench' },
      slug: slug('bank', 'bench'),
      tekst: { en: [BLOK] },
    };
    expect(taalPaden([alleenEn], 'en', OPTIES)).toEqual([]);
  });

  it('Portable Text met alleen lege blokken telt als ontbrekend', () => {
    const leegBlok = [{ _type: 'block', children: [{ _type: 'span', text: '  ' }] }];
    const vol = [{ _type: 'block', children: [{ _type: 'span', text: 'Tekst' }] }];
    const doc: Doc = { ...vertaald, tekst: { nl: vol, en: leegBlok } };
    expect(isVertaald(doc, 'en', OPTIES)).toBe(false);
    expect(isVertaald({ ...doc, tekst: { nl: vol, en: vol } }, 'en', OPTIES)).toBe(true);
  });
});
