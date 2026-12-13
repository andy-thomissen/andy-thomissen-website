import { describe, it, expect } from 'vitest';
import { evaluate, parse } from 'groq-js';
import * as QUERIES from './queries';
import {
  DIENSTEN_QUERY,
  FAQ_QUERY,
  PAGINAS_QUERY,
  PROJECTEN_QUERY,
  REGIOS_QUERY,
  REVIEWS_QUERY,
  SITE_INSTELLINGEN_QUERY,
  VIDEOS_QUERY,
} from './queries';

const slug = (nl?: string, en?: string) => ({
  ...(nl ? { nl: { _type: 'slug', current: nl } } : {}),
  ...(en ? { en: { _type: 'slug', current: en } } : {}),
});

const foto = {
  _type: 'afbeelding',
  asset: { _type: 'reference', _ref: 'image-abc-1600x1200-jpg' },
  hotspot: { x: 0.3, y: 0.6, width: 0.5, height: 0.5 },
  alt: { nl: 'Eiken tafel', en: 'Oak table' },
};

const DATA = [
  {
    _id: 'image-abc-1600x1200-jpg',
    _type: 'sanity.imageAsset',
    url: 'https://cdn.sanity.io/images/vrq46s8m/production/abc-1600x1200.jpg',
    metadata: { lqip: 'data:image/jpeg;base64,AAA', dimensions: { width: 1600, height: 1200 } },
  },
  {
    _id: 'siteInstellingen',
    _type: 'siteInstellingen',
    bedrijfsnaam: 'Atelier Thomissen',
    adres: { straat: 'Kiezelweg 116', postcode: '3620', gemeente: 'Lanaken', land: 'België' },
  },
  {
    _id: 'd1',
    _type: 'dienst',
    titel: { nl: 'Maatmeubelen' },
    slug: slug('maatmeubelen'),
    volgorde: 2,
    projecten: [
      { _key: 'a', _type: 'reference', _ref: 'p1' },
      { _key: 'b', _type: 'reference', _ref: 'bestaat-niet' },
    ],
    faq: [{ _key: 'c', _type: 'reference', _ref: 'f1' }],
  },
  { _id: 'd2', _type: 'dienst', titel: { nl: 'Trappen' }, slug: slug('trappen'), volgorde: 1 },
  { _id: 'd3', _type: 'dienst', titel: { nl: 'Zonder slug' }, slug: {} },
  {
    _id: 'p1',
    _type: 'project',
    titel: { nl: 'Eiken tafel' },
    slug: slug('eiken-tafel'),
    datum: '2026-10-01',
    fotos: [{ _key: 'f', ...foto }],
    diensten: [{ _key: 'd', _type: 'reference', _ref: 'd1' }],
    video: { _type: 'reference', _ref: 'v1' },
  },
  {
    _id: 'p2',
    _type: 'project',
    titel: { nl: 'Kast', en: 'Cabinet' },
    slug: slug('kast', 'cabinet'),
    datum: '2026-11-01',
  },
  {
    _id: 'v1',
    _type: 'video',
    titel: { nl: 'Zo maak ik een tafel' },
    youtube: 'https://youtu.be/dQw4w9WgXcQ',
    uploaddatum: '2026-10-02',
  },
  { _id: 'f1', _type: 'faqItem', vraag: { nl: 'Verzendt u?' }, volgorde: 1 },
  { _id: 'r1', _type: 'review', naam: 'An', toestemming: true, datum: '2026-10-05' },
  { _id: 'r2', _type: 'review', naam: 'Bert', toestemming: false, datum: '2026-10-06' },
  { _id: 'g1', _type: 'regio', titel: { nl: 'Lanaken' }, slug: slug('lanaken') },
  {
    _id: 'pg1',
    _type: 'pagina',
    titel: { nl: 'Over Andy' },
    slug: slug('over-andy'),
    afbeelding: foto,
  },
];

async function voerUit<T = unknown>(query: string): Promise<T> {
  return (await (await evaluate(parse(query), { dataset: DATA })).get()) as T;
}

type Rij = Record<string, unknown> & { _id: string };

describe('queries', () => {
  it('site-instellingen: het vaste document', async () => {
    const r = await voerUit<Rij>(SITE_INSTELLINGEN_QUERY);
    expect(r.bedrijfsnaam).toBe('Atelier Thomissen');
  });

  it('diensten: op volgorde, alleen met NL-slug', async () => {
    const r = await voerUit<Rij[]>(DIENSTEN_QUERY);
    expect(r.map((d) => d._id)).toEqual(['d2', 'd1']);
  });

  it('diensten: verwijzingen naar ontbrekende projecten vallen weg', async () => {
    const [, d1] = await voerUit<Rij[]>(DIENSTEN_QUERY);
    expect(d1!.projecten).toMatchObject([
      { _id: 'p1', titel: { nl: 'Eiken tafel' }, slug: slug('eiken-tafel') },
    ]);
    expect((d1!.faq as Rij[])[0]!.vraag).toEqual({ nl: 'Verzendt u?' });
  });

  it('projecten: nieuwste eerst, met diensten, video en foto', async () => {
    const r = await voerUit<Rij[]>(PROJECTEN_QUERY);
    expect(r.map((p) => p._id)).toEqual(['p2', 'p1']);
    const p1 = r[1]!;
    expect(p1.diensten).toMatchObject([
      { _id: 'd1', titel: { nl: 'Maatmeubelen' }, slug: slug('maatmeubelen') },
    ]);
    expect((p1.video as Rij).youtube).toBe('https://youtu.be/dQw4w9WgXcQ');
    const [f] = p1.fotos as Rij[];
    expect(f).toMatchObject({
      asset: {
        _id: 'image-abc-1600x1200-jpg',
        metadata: { lqip: 'data:image/jpeg;base64,AAA', dimensions: { width: 1600, height: 1200 } },
      },
      hotspot: foto.hotspot,
      alt: foto.alt,
    });
  });

  it('geen stille fallback: een ontbrekend Engels veld blijft leeg', async () => {
    const [, p1] = await voerUit<Rij[]>(PROJECTEN_QUERY);
    expect(p1!.titel).toEqual({ nl: 'Eiken tafel' });
    expect(p1!.slug).toEqual(slug('eiken-tafel'));
  });

  it('video’s: met het project dat ernaar verwijst', async () => {
    const [v] = await voerUit<Rij[]>(VIDEOS_QUERY);
    expect(v!.project).toMatchObject({
      _id: 'p1',
      titel: { nl: 'Eiken tafel' },
      slug: slug('eiken-tafel'),
    });
  });

  it('veelgestelde vragen', async () => {
    expect((await voerUit<Rij[]>(FAQ_QUERY)).map((f) => f._id)).toEqual(['f1']);
  });

  it('reviews: alleen met toestemming', async () => {
    expect((await voerUit<Rij[]>(REVIEWS_QUERY)).map((r) => r._id)).toEqual(['r1']);
  });

  it('regio’s en pagina’s', async () => {
    expect((await voerUit<Rij[]>(REGIOS_QUERY)).map((r) => r._id)).toEqual(['g1']);
    const [pg] = await voerUit<Rij[]>(PAGINAS_QUERY);
    expect((pg!.afbeelding as Rij).alt).toEqual(foto.alt);
  });

  it('geen enkele query valt terug op een andere taal (geen coalesce)', () => {
    for (const query of Object.values(QUERIES)) expect(query).not.toContain('coalesce(');
  });

  it('een gevulde Engelse vertaling komt ongewijzigd terug naast het Nederlands', async () => {
    const [p2] = await voerUit<Rij[]>(PROJECTEN_QUERY);
    expect(p2!.titel).toEqual({ nl: 'Kast', en: 'Cabinet' });
  });

  it('links naar projecten bevatten de velden om de vertaling te beoordelen', async () => {
    const [, d1] = await voerUit<Rij[]>(DIENSTEN_QUERY);
    const [link] = d1!.projecten as Rij[];
    expect(link).toMatchObject({ samenvatting: null, fotos: [{ alt: foto.alt }] });
  });

  it('diensten zonder volgorde komen achteraan', async () => {
    const extra = [
      ...DATA,
      { _id: 'd0', _type: 'dienst', titel: { nl: 'Zonder volgorde' }, slug: slug('x') },
    ];
    const r = (await (await evaluate(parse(DIENSTEN_QUERY), { dataset: extra })).get()) as Rij[];
    expect(r.at(-1)!._id).toBe('d0');
  });
});
