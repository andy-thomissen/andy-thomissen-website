import { describe, it, expect, expectTypeOf } from 'vitest';
import type { PROJECTEN_QUERY_RESULT } from './sanity.types';
import { beeldBronnen, breedtesVoor, grootsteBron, objectPositie, type BeeldInvoer } from './beeld';

const beeld = (extra: Partial<BeeldInvoer> = {}): BeeldInvoer => ({
  asset: {
    _id: 'image-abc123-1600x1200-jpg',
    metadata: { lqip: 'data:image/jpeg;base64,AAA', dimensions: { width: 1600, height: 1200 } },
  },
  hotspot: null,
  crop: null,
  ...extra,
});

const breedtesUit = (srcset: string) =>
  srcset.split(', ').map((deel) => Number(/ (\d+)w$/.exec(deel)?.[1]));

describe('breedtesVoor', () => {
  it('nooit breder dan het origineel, met het origineel als grootste', () => {
    expect(breedtesVoor(1000)).toEqual([320, 480, 640, 800, 1000]);
  });
  it('een klein origineel geeft één bron op de eigen breedte', () => {
    expect(breedtesVoor(200)).toEqual([200]);
  });
  it('hooguit 2048 pixels breed', () => {
    expect(breedtesVoor(6000).at(-1)).toBe(2048);
  });
});

describe('objectPositie', () => {
  it('midden zonder hotspot', () => {
    expect(objectPositie(null, null)).toBe('50% 50%');
  });
  it('op het focuspunt', () => {
    expect(objectPositie({ x: 0.3, y: 0.6 }, null)).toBe('30% 60%');
  });
  it('relatief aan de crop van Andy', () => {
    // Crop haalt links 20% weg: x 0.6 in het origineel is (0.6 - 0.2) / 0.8 = 50% in de crop.
    expect(objectPositie({ x: 0.6, y: 0.5 }, { left: 0.2, right: 0, top: 0, bottom: 0 })).toBe(
      '50% 50%',
    );
  });
});

describe('beeldBronnen', () => {
  it('geen asset of geen afmetingen: niets renderen', () => {
    expect(beeldBronnen(null)).toBeNull();
    expect(beeldBronnen({ asset: null })).toBeNull();
    expect(beeldBronnen({ asset: { _id: 'image-x-10x10-jpg', metadata: null } })).toBeNull();
  });

  it('srcset met auto=format (AVIF of WebP via de Sanity-CDN)', () => {
    const b = beeldBronnen(beeld())!;
    expect(breedtesUit(b.srcset)).toEqual([320, 480, 640, 800, 1024, 1280, 1600]);
    for (const deel of b.srcset.split(', ')) {
      expect(deel).toMatch(
        /^https:\/\/cdn\.sanity\.io\/images\/vrq46s8m\/production\/abc123-1600x1200\.jpg\?/,
      );
      expect(deel).toContain('auto=format');
    }
  });

  it('afmetingen volgen het origineel (voorkomt layoutverschuiving)', () => {
    expect(beeldBronnen(beeld())).toMatchObject({ breedte: 1600, hoogte: 1200 });
  });

  it('vaste verhouding: hoogte volgt, en Sanity snijdt bij rond het focuspunt', () => {
    const b = beeldBronnen(beeld({ hotspot: { x: 0.2, y: 0.5, width: 0.3, height: 0.3 } }), {
      verhouding: 16 / 9,
    })!;
    expect(b).toMatchObject({ breedte: 1600, hoogte: 900 });
    expect(b.src).toContain('h=');
    expect(b.src).toContain('rect=');
  });

  it('vaste verhouding hoger dan het origineel: breedte wordt beperkt door de hoogte', () => {
    const b = beeldBronnen(beeld(), { verhouding: 1 })!;
    expect(b).toMatchObject({ breedte: 1200, hoogte: 1200 });
    expect(Math.max(...breedtesUit(b.srcset))).toBe(1200);
  });

  it('crop van Andy verkleint de afmetingen', () => {
    const b = beeldBronnen(beeld({ crop: { left: 0.25, right: 0.25, top: 0, bottom: 0 } }))!;
    expect(b).toMatchObject({ breedte: 800, hoogte: 1200 });
  });

  it('geeft de LQIP en de positie mee', () => {
    const b = beeldBronnen(beeld({ hotspot: { x: 0.3, y: 0.6, width: 1, height: 1 } }))!;
    expect(b.lqip).toBe('data:image/jpeg;base64,AAA');
    expect(b.positie).toBe('30% 60%');
  });
});

describe('aansluiting op de queries', () => {
  it('foto’s uit de projectquery passen in de beeldcomponent (gecontroleerd door pnpm check)', () => {
    type Foto = PROJECTEN_QUERY_RESULT[number]['fotos'][number];
    expectTypeOf<Foto>().toExtend<BeeldInvoer>();
  });
});

describe('review: randgevallen', () => {
  it('rondt nooit naar boven af (geen halve pixel opschalen)', () => {
    expect(breedtesVoor(1000.7).at(-1)).toBe(1000);
  });
  it('geen bijna-dubbele breedtes vlak onder het origineel', () => {
    expect(breedtesVoor(1601)).toEqual([320, 480, 640, 800, 1024, 1280, 1601]);
  });
  it('een LQIP die geen base64-data-URL is, wordt genegeerd', () => {
    const b = beeldBronnen({
      ...beeld(),
      asset: {
        _id: 'image-abc123-1600x1200-jpg',
        metadata: { lqip: 'x"); background: red', dimensions: { width: 1600, height: 1200 } },
      },
    })!;
    expect(b.lqip).toBeUndefined();
  });
  it('een verhouding van 0 of negatief geldt als geen verhouding', () => {
    expect(beeldBronnen(beeld(), { verhouding: 0 })).toMatchObject({ breedte: 1600, hoogte: 1200 });
    expect(beeldBronnen(beeld(), { verhouding: -1 })).toMatchObject({
      breedte: 1600,
      hoogte: 1200,
    });
  });
  it('srcset-URL’s met rect= (komma’s) blijven één kandidaat per breedte', () => {
    const b = beeldBronnen(beeld({ hotspot: { x: 0.2, y: 0.5, width: 0.3, height: 0.3 } }), {
      verhouding: 16 / 9,
    })!;
    const kandidaten = b.srcset.split(/\s+\d+w(?:,\s*|$)/).filter(Boolean);
    expect(kandidaten).toHaveLength(breedtesVoor(1600).length);
    for (const url of kandidaten) expect(url).toMatch(/rect=\d+,\d+,\d+,\d+/);
  });
  it('beeld.ts heeft geen Sanity-client nodig', async () => {
    const bron = await import('./beeld.ts?raw');
    expect(bron.default).not.toContain("from './client'");
  });
});

describe('grootsteBron', () => {
  it('de laatste (breedste) URL uit de srcset, ook met komma’s in de URL', () => {
    const b = beeldBronnen(beeld({ hotspot: { x: 0.2, y: 0.5, width: 0.3, height: 0.3 } }), {
      verhouding: 16 / 9,
    })!;
    const url = grootsteBron(b);
    expect(url).toContain('w=1600');
    expect(url).toMatch(/rect=\d+,\d+,\d+,\d+/);
    expect(url).not.toMatch(/\s/);
  });
  it('één bron: die bron', () => {
    expect(
      grootsteBron({
        src: '/a.svg',
        srcset: '/a.svg 1600w',
        breedte: 1600,
        hoogte: 1200,
        positie: '50% 50%',
      }),
    ).toBe('/a.svg');
  });
});
