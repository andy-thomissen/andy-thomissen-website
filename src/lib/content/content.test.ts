import { describe, it, expect, vi } from 'vitest';
import { ROUTES, pagina, detailPad } from './routes';
import { inhoud as siteInhoud, laadInhoud, zonderVideos } from './inhoud';
import { beeldVan } from './weergave';
import { VOORBEELD } from './voorbeeld-inhoud';
import { VIDEOS_AAN } from '../site';
import { isVertaald } from '../sanity/taal';

// Gesimuleerde complete publicatie met een video en kanaal, zodat de VIDEOS_AAN-test
// ook na lancering de echte lanceringspoort doorloopt (#99, #42).
vi.mock('../sanity/client', () => ({
  sanity: {
    fetch: async (query: string) => {
      const { VOORBEELD } = await import('./voorbeeld-inhoud');
      if (query.startsWith('*[_type == "video"'))
        return [{ _id: 'v', titel: null, youtube: 'dQw4w9WgXcQ' }];
      if (query.includes('siteInstellingen'))
        return { bedrijfsnaam: 'X', youtubeKanaal: 'https://www.youtube.com/@x' };
      if (query.startsWith('*[_type == "dienst"')) return VOORBEELD.diensten;
      if (query.startsWith('*[_type == "project"')) return VOORBEELD.projecten;
      if (query.startsWith('*[_type == "faqItem"')) return VOORBEELD.faq;
      if (query.startsWith('*[_type == "pagina"')) return VOORBEELD.paginas;
      return [];
    },
  },
}));

describe('routes', () => {
  it('vaste pagina’s per taal', () => {
    expect(pagina('diensten', 'nl')).toBe('/diensten/');
    expect(pagina('diensten', 'en')).toBe('/en/services/');
    expect(pagina('home', 'en')).toBe('/en/');
    expect(pagina('aanvraag', 'nl')).toBe('/aanvraag/');
  });
  it('alle routes beginnen en eindigen met een slash en EN begint met /en/', () => {
    for (const r of Object.values(ROUTES)) {
      expect(r.nl).toMatch(/^\/.*\/$|^\/$/);
      expect(r.en).toMatch(/^\/en\//);
    }
  });
  it('detailpad alleen als het document in die taal bestaat', () => {
    const dienst = VOORBEELD.diensten[0]!;
    expect(detailPad('diensten', dienst, 'nl')).toBe(`/diensten/${dienst.slug.nl.current}/`);
    const zonderEn = { ...dienst, titel: { ...dienst.titel, en: undefined } };
    expect(detailPad('diensten', zonderEn, 'en')).toBeUndefined();
  });
});

describe('laadInhoud', () => {
  it('gebruikt Sanity-content als die er is, voorbeeldinhoud per leeg type', async () => {
    const echteDienst = { ...VOORBEELD.diensten[0]!, _id: 'echt' };
    const inhoud = await laadInhoud(async (query) =>
      query.includes('"dienst"') ? [echteDienst] : query.includes('siteInstellingen') ? null : [],
    );
    expect(inhoud.diensten.map((d) => d._id)).toEqual(['echt']);
    expect(inhoud.projecten).toBe(VOORBEELD.projecten);
    expect(inhoud.voorbeeld).toContain('projecten');
    expect(inhoud.voorbeeld).not.toContain('diensten');
  });
  it('reviews en video’s krijgen nooit voorbeeldinhoud (niets verzinnen)', async () => {
    const inhoud = await laadInhoud(async () => []);
    expect(inhoud.reviews).toEqual([]);
    expect(inhoud.videos).toEqual([]);
  });
  it('inhoud() volgt de schakelaar VIDEOS_AAN', async () => {
    const site = await siteInhoud();
    expect(site.voorbeeld).toEqual([]);
    expect(site.videos).toHaveLength(VIDEOS_AAN ? 1 : 0);
    expect(Boolean(site.instellingen.youtubeKanaal)).toBe(VIDEOS_AAN);
  });
  it('zonderVideos: geen video of kanaal, ook niet als Sanity ze nog heeft', async () => {
    const video = { _id: 'v', titel: null, youtube: 'dQw4w9WgXcQ' } as never;
    const basis = await laadInhoud(async () => []);
    const uit = zonderVideos({
      ...basis,
      videos: [video],
      instellingen: { ...VOORBEELD.instellingen, youtubeKanaal: 'https://www.youtube.com/@x' },
      projecten: [{ ...VOORBEELD.projecten[0]!, video }],
    });
    expect(uit.videos).toEqual([]);
    expect(uit.instellingen.youtubeKanaal).toBeNull();
    expect(uit.projecten.map((p) => p.video)).toEqual([null]);
  });
  it('Over Andy blijft staan naast andere pagina’s, tot er een eigen pagina is', async () => {
    const over = VOORBEELD.paginas[0]!;
    const metSlug = (id: string, current: string) => ({
      ...over,
      _id: id,
      slug: { ...over.slug, nl: { _type: 'slug' as const, current } },
    });
    const laad = (paginas: unknown[]) =>
      laadInhoud(async (q) => (q.includes('_type == "pagina"') ? paginas : []));
    const naast = await laad([metSlug('w', 'werkwijze')]);
    expect(naast.paginas.map((p) => p._id)).toEqual(['w', over._id]);
    expect(naast.voorbeeld).toContain('paginas');
    const eigen = await laad([metSlug('echt', 'over-andy')]);
    expect(eigen.paginas.map((p) => p._id)).toEqual(['echt']);
    expect(eigen.voorbeeld).not.toContain('paginas');
  });
  it('bedrijfsgegevens: uit Sanity, anders het bekende adres', async () => {
    const leeg = await laadInhoud(async () => []);
    expect(leeg.instellingen.adres?.straat).toBe('Kiezelweg 216');
    const echt = await laadInhoud(async (q) =>
      q.includes('siteInstellingen') ? { bedrijfsnaam: 'X', adres: null } : [],
    );
    expect(echt.instellingen.bedrijfsnaam).toBe('X');
  });
  it('een fout bij ophalen breekt de build (geen stille lege site)', async () => {
    await expect(
      laadInhoud(async () => {
        throw new Error('netwerk');
      }),
    ).rejects.toThrow('netwerk');
  });
});

describe('voorbeeldinhoud', () => {
  it('is volledig vertaald (NL en EN) zodat beide talen bestaan', () => {
    for (const d of VOORBEELD.diensten)
      expect(
        isVertaald(d, 'en', {
          basis: { nl: '/', en: '/en/' },
          slug: (x) => x.slug,
          vereist: (x) => [x.titel, x.kort],
        }),
      ).toBe(true);
    for (const p of VOORBEELD.projecten) expect(p.titel?.en).toBeTruthy();
  });
  it('is herkenbaar als voorbeeld', () => {
    for (const p of VOORBEELD.projecten) expect(p._id).toMatch(/^voorbeeld-/);
    for (const d of VOORBEELD.diensten) expect(d._id).toMatch(/^voorbeeld-/);
  });
});

describe('beeldVan', () => {
  it('voorbeeldbeeld of niets', () => {
    expect(beeldVan(VOORBEELD.projecten[0]!.fotos[0])?.src).toMatch(/^\/voorbeeld\/.+\.svg$/);
    expect(beeldVan(null)).toBeNull();
    expect(beeldVan({ asset: null, hotspot: null, crop: null })).toBeNull();
  });
});

import { dienstKaarten, projectKaarten } from './weergave';

describe('kaarten', () => {
  it('dienstkaarten in de taal, met link naar de detailpagina', () => {
    const [k] = dienstKaarten(VOORBEELD.diensten, 'en');
    expect(k).toMatchObject({
      href: '/en/services/bespoke-furniture/',
      titel: 'Bespoke furniture',
      icoon: 'tafel',
    });
  });
  it('documenten zonder vertaling vallen weg (geen dode links)', () => {
    const zonderEn = {
      ...VOORBEELD.diensten[0]!,
      kort: { _type: 'langeTekstNlEn' as const, nl: 'Alleen NL' },
    };
    expect(dienstKaarten([zonderEn], 'en')).toEqual([]);
    expect(dienstKaarten([zonderEn], 'nl')).toHaveLength(1);
  });
  it('projectkaarten met hoofdfoto en alt in de taal', () => {
    const [k] = projectKaarten(VOORBEELD.projecten, 'nl');
    expect(k!.href).toBe('/projecten/voorbeeld-eettafel/');
    expect(k!.bronnen?.src).toBe('/voorbeeld/tafel.svg');
    expect(k!.alt).toBe('Voorbeeldbeeld van een eettafel');
  });
});

import { faqItems, projectenVoorDienst } from './weergave';

describe('dienstdetail', () => {
  it('projecten bij een dienst: kenmerkende eerst, dan projecten die naar de dienst verwijzen, zonder dubbels', () => {
    const dienst = {
      ...VOORBEELD.diensten[0]!,
      projecten: [
        {
          _id: 'voorbeeld-project-dressoir',
          titel: null,
          slug: null,
          samenvatting: null,
          fotos: [],
        },
      ],
    };
    const ids = projectenVoorDienst(dienst, VOORBEELD.projecten).map((p) => p._id);
    expect(ids).toEqual(['voorbeeld-project-dressoir', 'voorbeeld-project-tafel']);
  });
  it('faq-items alleen als vraag en antwoord in de taal bestaan', () => {
    const items = faqItems(
      [
        ...VOORBEELD.faq,
        {
          _id: 'x',
          vraag: { _type: 'tekstNlEn', nl: 'Alleen NL?' },
          antwoord: { _type: 'langeTekstNlEn', nl: 'Ja.' },
        },
      ],
      'en',
    );
    expect(items).toHaveLength(VOORBEELD.faq.length);
    expect(items[0]).toEqual({
      vraag: 'How much does a bespoke piece cost?',
      antwoord: expect.stringContaining('discuss'),
    });
  });
});

import { controleerLancering } from './inhoud';

describe('controleerLancering', () => {
  it('voor de lancering mag voorbeeldinhoud', () => {
    expect(() => controleerLancering({ voorbeeld: ['projecten'] }, true)).not.toThrow();
  });
  it('na de lancering faalt de build bij voorbeeldinhoud', () => {
    expect(() => controleerLancering({ voorbeeld: ['projecten'] }, false)).toThrow(
      /voorbeeldinhoud/,
    );
    expect(() => controleerLancering({ voorbeeld: [] }, false)).not.toThrow();
  });
});

import { filterPaden, gerelateerdeProjecten, isVoorbeeld, projectGalerij } from './weergave';

describe('projecten', () => {
  it('filterpagina’s per dienst met projecten, in de taal, met alternatieven', () => {
    const paden = filterPaden(VOORBEELD.diensten, VOORBEELD.projecten, 'en');
    expect(paden.map((p) => p.params.dienst)).toEqual([
      'bespoke-furniture',
      'cabinets-and-built-ins',
      'staircases',
    ]);
    expect(paden[0]!.props.alternatieven).toEqual({
      nl: '/projecten/dienst/meubels-op-maat/',
      en: '/en/projects/service/bespoke-furniture/',
    });
    expect(paden[0]!.props.projectIds).toEqual([
      'voorbeeld-project-tafel',
      'voorbeeld-project-dressoir',
    ]);
  });
  it('gerelateerd: zelfde dienst eerst, zonder zichzelf, hooguit drie', () => {
    const [tafel] = VOORBEELD.projecten;
    const ids = gerelateerdeProjecten(tafel!, VOORBEELD.projecten, 'nl').map((p) => p._id);
    expect(ids[0]).toBe('voorbeeld-project-dressoir');
    expect(ids).not.toContain(tafel!._id);
    expect(ids.length).toBeLessThanOrEqual(3);
  });
  it('voorbeeldinhoud herkennen', () => {
    expect(isVoorbeeld(VOORBEELD.projecten[0]!)).toBe(true);
    expect(isVoorbeeld({ _id: 'abc' })).toBe(false);
  });
  it('galerij met alt en bijschrift in de taal', () => {
    const items = projectGalerij(VOORBEELD.projecten[0]!, 'en');
    expect(items).toHaveLength(3);
    expect(items[0]).toMatchObject({
      alt: 'Example image of a dining table',
      bronnen: { src: '/voorbeeld/tafel.svg' },
    });
  });
});

describe('gerelateerde projecten per taal', () => {
  it('eerst op taal filteren, dan pas inkorten (altijd drie als er genoeg zijn)', () => {
    const [tafel, kast, dressoir, trap] = VOORBEELD.projecten;
    const alleenNl = {
      ...dressoir!,
      _id: 'nl-only',
      titel: { _type: 'tekstNlEn' as const, nl: 'Alleen NL' },
    };
    const extra = { ...trap!, _id: 'extra' };
    const lijst = [tafel!, alleenNl, kast!, trap!, extra];
    const en = gerelateerdeProjecten(tafel!, lijst, 'en').map((p) => p._id);
    expect(en).not.toContain('nl-only');
    expect(en).toHaveLength(3);
  });
  it('filterpagina in één taal: alleen die taal in de alternatieven', () => {
    const dienst = VOORBEELD.diensten[3]!;
    const project = {
      ...VOORBEELD.projecten[3]!,
      titel: { _type: 'tekstNlEn' as const, nl: 'Alleen NL' },
    };
    const [pad] = filterPaden([dienst], [project], 'nl');
    expect(Object.keys(pad!.props.alternatieven)).toEqual(['nl']);
    expect(filterPaden([dienst], [project], 'en')).toEqual([]);
  });
});

import { kanaalLink, videoItems } from './weergave';

describe('video’s', () => {
  const video = {
    _id: 'v1',
    titel: { _type: 'tekstNlEn' as const, nl: 'Zo maak ik een tafel', en: 'How I make a table' },
    youtube: 'https://youtu.be/dQw4w9WgXcQ',
    beschrijving: null,
    duurSeconden: null,
    uploaddatum: '2026-10-02',
    project: { ...VOORBEELD.projecten[0]!, fotos: [{ alt: null }] },
  };
  it('met titel in de taal, link naar het project en de projectfoto als poster', () => {
    const [v] = videoItems([video], VOORBEELD.projecten, 'en');
    expect(v).toMatchObject({
      titel: 'How I make a table',
      projectHref: '/en/projects/example-dining-table/',
      projectTitel: 'Example project: dining table',
    });
    expect(v!.poster?.src).toBe('/voorbeeld/tafel.svg');
  });
  it('video zonder titel in de taal valt weg; zonder project geen link', () => {
    expect(
      videoItems([{ ...video, titel: { _type: 'tekstNlEn', nl: 'Alleen NL' } }], [], 'en'),
    ).toEqual([]);
    const [v] = videoItems([{ ...video, project: null }], [], 'nl');
    expect(v!.projectHref).toBeUndefined();
    expect(v!.poster).toBeNull();
  });
});

describe('video’s: randgevallen', () => {
  const basis = {
    _id: 'v2',
    titel: { _type: 'tekstNlEn' as const, nl: 'Video', en: 'Video' },
    youtube: 'dQw4w9WgXcQ',
    beschrijving: null,
    duurSeconden: null,
    uploaddatum: '2026-10-02',
    project: null,
  };
  it('ongeldige YouTube-link: geen kaart', () => {
    expect(videoItems([{ ...basis, youtube: 'geen-video' }], [], 'nl')).toEqual([]);
  });
  it('project dat niet (meer) bestaat: geen link en geen poster', () => {
    const link = { ...VOORBEELD.projecten[0]!, _id: 'weg', fotos: [{ alt: null }] };
    const [v] = videoItems([{ ...basis, project: link }], VOORBEELD.projecten, 'nl');
    expect(v!.projectHref).toBeUndefined();
    expect(v!.poster).toBeNull();
  });
  it('project alleen in het Nederlands: in het Engels geen link en geen projecttitel', () => {
    const nl = {
      ...VOORBEELD.projecten[0]!,
      titel: { _type: 'tekstNlEn' as const, nl: 'Alleen NL' },
    };
    const [v] = videoItems([{ ...basis, project: { ...nl, fotos: [{ alt: null }] } }], [nl], 'en');
    expect(v!.projectHref).toBeUndefined();
    expect(v!.projectTitel).toBeUndefined();
  });
});

describe('kanaalLink', () => {
  it('alleen YouTube-adressen', () => {
    expect(kanaalLink('https://www.youtube.com/@kanaal')).toBe('https://www.youtube.com/@kanaal');
    expect(kanaalLink('https://example.com/kanaal')).toBeUndefined();
    expect(kanaalLink('geen url')).toBeUndefined();
    expect(kanaalLink(null)).toBeUndefined();
  });
});
