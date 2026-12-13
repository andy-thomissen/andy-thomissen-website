import { describe, it, expect } from 'vitest';
import { regioPaden } from './regio';
import { VOORBEELD } from './voorbeeld-inhoud';
import type { Regio } from './inhoud';

const blok = (t: string) => [
  { _type: 'block' as const, _key: t, children: [{ _type: 'span' as const, _key: 's', text: t }] },
];
const slug = (nl: string, en: string) => ({
  _type: 'slugNlEn' as const,
  nl: { _type: 'slug' as const, current: nl },
  en: { _type: 'slug' as const, current: en },
});
const project = VOORBEELD.projecten[0]!;
const link = {
  _id: project._id,
  titel: project.titel,
  slug: project.slug,
  samenvatting: project.samenvatting,
  fotos: [],
};

const regio = (extra: Partial<Regio> = {}): Regio => ({
  _id: 'r1',
  titel: { _type: 'tekstNlEn', nl: 'Lanaken en omgeving', en: 'Lanaken area' },
  slug: slug('lanaken', 'lanaken'),
  gemeenten: ['Lanaken', 'Maasmechelen'],
  intro: {
    _type: 'rijkeTekstNlEn',
    nl: blok('Eigen tekst over de regio.'),
    en: blok('Own text about the area.'),
  },
  projecten: [link],
  seo: null,
  ...extra,
});

describe('regioPaden', () => {
  it('regio met eigen tekst en projecten: pagina in beide talen', () => {
    expect(regioPaden([regio()], 'nl').map((p) => p.params.slug)).toEqual(['lanaken']);
    expect(regioPaden([regio()], 'en')[0]!.props.alternatieven).toEqual({
      nl: '/regio/lanaken/',
      en: '/en/region/lanaken/',
    });
  });
  it('zonder eigen tekst geen pagina (geen doorgeefluik met alleen een plaatsnaam)', () => {
    expect(regioPaden([regio({ intro: null })], 'nl')).toEqual([]);
  });
  it('zonder projecten én zonder gemeenten geen pagina', () => {
    expect(regioPaden([regio({ projecten: [], gemeenten: [] })], 'nl')).toEqual([]);
    expect(regioPaden([regio({ projecten: [] })], 'nl')).toHaveLength(1);
  });
  it('geen Engelse tekst: alleen NL, en geen hreflang naar EN', () => {
    const r = regio({ intro: { _type: 'rijkeTekstNlEn', nl: blok('Alleen NL') } });
    expect(regioPaden([r], 'en')).toEqual([]);
    expect(regioPaden([r], 'nl')[0]!.props.alternatieven).toEqual({ nl: '/regio/lanaken/' });
  });

  it('gemeenten met alleen witruimte tellen niet', () => {
    expect(regioPaden([regio({ projecten: [], gemeenten: ['  ', ''] })], 'nl')).toEqual([]);
  });
  it('intro met alleen lege blokken telt als geen tekst', () => {
    const leeg = [
      {
        _type: 'block' as const,
        _key: 'x',
        children: [{ _type: 'span' as const, _key: 's', text: ' ' }],
      },
    ];
    expect(
      regioPaden([regio({ intro: { _type: 'rijkeTekstNlEn', nl: leeg, en: leeg } })], 'nl'),
    ).toEqual([]);
  });
  it('project dat in die taal geen pagina heeft telt niet als lokale inhoud (geen doorgeefluik)', () => {
    const nlProject = { ...link, titel: { _type: 'tekstNlEn' as const, nl: 'Alleen NL' } };
    const r = regio({ projecten: [nlProject], gemeenten: [] });
    expect(regioPaden([r], 'nl')).toHaveLength(1);
    expect(regioPaden([r], 'en')).toEqual([]);
    expect(regioPaden([r], 'nl')[0]!.props.alternatieven).toEqual({ nl: '/regio/lanaken/' });
  });
});
