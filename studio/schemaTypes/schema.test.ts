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

  it.each(DOCUMENTEN)('%s is een document', (naam) => {
    expect(schema.get(naam)?.type?.name).toBe('document');
  });

  // [type, veld]: deze velden moeten een validatieregel hebben (verplicht of NL verplicht).
  it.each([
    ['dienst', 'titel'],
    ['dienst', 'slug'],
    ['dienst', 'kort'],
    ['project', 'titel'],
    ['project', 'slug'],
    ['project', 'samenvatting'],
    ['project', 'fotos'],
    ['project', 'diensten'],
    ['project', 'datum'],
    ['video', 'titel'],
    ['video', 'youtube'],
    ['video', 'uploaddatum'],
    ['faqItem', 'vraag'],
    ['faqItem', 'antwoord'],
    ['review', 'naam'],
    ['review', 'tekst'],
    ['review', 'bron'],
    ['review', 'datum'],
    ['review', 'toestemming'],
    ['regio', 'titel'],
    ['regio', 'slug'],
    ['pagina', 'titel'],
    ['pagina', 'slug'],
    ['afbeelding', 'alt'],
  ])('%s.%s heeft een validatieregel', (type, veld) => {
    const definitie = schemaTypes.find((t) => t.name === type) as
      { fields?: { name: string; validation?: unknown }[] } | undefined;
    const v = definitie?.fields?.find((f) => f.name === veld);
    expect(v, `${type}.${veld} ontbreekt`).toBeDefined();
    expect(typeof v?.validation, `${type}.${veld} zonder eigen validatie`).toBe('function');
  });

  it('dienst heeft kenmerkende projecten', () => {
    expect(velden('dienst')).toContain('projecten');
  });

  it('video en project zijn maar in één richting gekoppeld (project.video)', () => {
    expect(velden('project')).toContain('video');
    expect(velden('video')).not.toContain('project');
  });

  it('vertaalde velden heten Nederlands en Engels', () => {
    const titels = (schema.get('tekstNlEn')?.fields ?? []).map(
      (v: { type: { title: string } }) => v.type.title,
    );
    expect(titels).toEqual(['Nederlands', 'Engels']);
  });
});
