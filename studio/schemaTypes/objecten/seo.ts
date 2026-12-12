import { defineField, defineType } from 'sanity';
import { lengtePerTaal } from '../../lib/validatie';

export const seo = defineType({
  name: 'seo',
  title: 'Zoekmachines (optioneel)',
  type: 'object',
  description: 'Laat leeg om de titel en het "in het kort" van de pagina te gebruiken.',
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'titel',
      title: 'Titel in Google (max. 60 tekens)',
      type: 'tekstNlEn',
      validation: (regel) => regel.custom(lengtePerTaal(60)).warning(),
    }),
    defineField({
      name: 'beschrijving',
      title: 'Beschrijving in Google (max. 160 tekens)',
      type: 'langeTekstNlEn',
      validation: (regel) => regel.custom(lengtePerTaal(160)).warning(),
    }),
  ],
});
