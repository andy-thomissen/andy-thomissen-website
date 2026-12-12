import { describe, it, expect } from 'vitest';
import { Schema } from '@sanity/schema';
import { groupProblems, validateSchema } from '@sanity/schema/_internal';
import { schemaTypes } from './index';

const schema = Schema.compile({ name: 'atelier-thomissen', types: schemaTypes });

type Probleem = { severity: string; message: string };
type Groep = { path: { name?: string }[]; problems: Probleem[] };

const DOCUMENTEN = [
  'dienst',
  'project',
  'video',
  'faqItem',
  'review',
  'regio',
  'pagina',
  'siteInstellingen',
];

/** Veldnamen van een type. */
const velden = (type: string): string[] =>
  (schema.get(type)?.fields ?? []).map((v: { name: string }) => v.name);

describe('schema', () => {
  it('valideert zonder fouten (officiële Sanity-schemavalidatie)', () => {
    const groepen = groupProblems(validateSchema(schemaTypes).getTypes()) as Groep[];
    const fouten = groepen.flatMap((g) =>
      g.problems
        .filter((p) => p.severity === 'error')
        .map((p) => `${g.path.map((s) => s.name).join('.')}: ${p.message}`),
    );
    expect(fouten).toEqual([]);
  });

  it.each(DOCUMENTEN)('bevat documenttype %s', (naam) => {
    expect(schema.get(naam)?.type?.name ?? schema.get(naam)?.jsonType).toBeTruthy();
  });

  it('vertaalde velden hebben nl en en', () => {
    for (const type of ['tekstNlEn', 'langeTekstNlEn', 'rijkeTekstNlEn', 'slugNlEn']) {
      expect(velden(type)).toEqual(['nl', 'en']);
    }
  });

  it('afbeeldingen hebben een alt-tekst', () => {
    expect(velden('afbeelding')).toContain('alt');
  });

  it('reviews hebben naam, bron en datum', () => {
    expect(velden('review')).toEqual(expect.arrayContaining(['naam', 'bron', 'datum', 'tekst']));
  });

  it('site-instellingen bevatten adres, KBO, socials en YouTube', () => {
    expect(velden('siteInstellingen')).toEqual(
      expect.arrayContaining(['bedrijfsnaam', 'adres', 'kbo', 'socials', 'youtubeKanaal']),
    );
  });

  it('projecten hebben titel, slug, foto’s, diensten en een optionele video', () => {
    expect(velden('project')).toEqual(
      expect.arrayContaining(['titel', 'slug', 'fotos', 'diensten', 'video', 'opAanvraag']),
    );
  });
});
