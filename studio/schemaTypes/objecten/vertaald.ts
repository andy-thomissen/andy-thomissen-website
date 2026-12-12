// Vertaalde velden: Nederlands (verplicht via nlVerplicht waar nodig) en Engels naast elkaar.
import { defineField, defineType } from 'sanity';

const kolommen = { collapsible: false, columns: 2 };

export const tekstNlEn = defineType({
  name: 'tekstNlEn',
  title: 'Tekst (NL/EN)',
  type: 'object',
  options: kolommen,
  fields: [
    defineField({ name: 'nl', title: 'Nederlands', type: 'string' }),
    defineField({ name: 'en', title: 'English', type: 'string' }),
  ],
});

export const langeTekstNlEn = defineType({
  name: 'langeTekstNlEn',
  title: 'Lange tekst (NL/EN)',
  type: 'object',
  options: kolommen,
  fields: [
    defineField({ name: 'nl', title: 'Nederlands', type: 'text', rows: 4 }),
    defineField({ name: 'en', title: 'English', type: 'text', rows: 4 }),
  ],
});

const blokken = [
  {
    type: 'block',
    styles: [
      { title: 'Normaal', value: 'normal' },
      { title: 'Kop 2', value: 'h2' },
      { title: 'Kop 3', value: 'h3' },
      { title: 'Citaat', value: 'blockquote' },
    ],
  },
];

export const rijkeTekstNlEn = defineType({
  name: 'rijkeTekstNlEn',
  title: 'Opgemaakte tekst (NL/EN)',
  type: 'object',
  fields: [
    defineField({ name: 'nl', title: 'Nederlands', type: 'array', of: blokken }),
    defineField({ name: 'en', title: 'English', type: 'array', of: blokken }),
  ],
});

export const slugNlEn = defineType({
  name: 'slugNlEn',
  title: 'Webadres (NL/EN)',
  type: 'object',
  description:
    'Het laatste deel van de URL, bijvoorbeeld "eiken-tafel". Wordt gemaakt uit de titel.',
  options: kolommen,
  fields: [
    defineField({
      name: 'nl',
      title: 'Nederlands',
      type: 'slug',
      options: {
        source: (document) => (document as { titel?: { nl?: string } }).titel?.nl ?? '',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'en',
      title: 'English',
      type: 'slug',
      options: {
        source: (document) => (document as { titel?: { en?: string } }).titel?.en ?? '',
        maxLength: 96,
      },
    }),
  ],
});
