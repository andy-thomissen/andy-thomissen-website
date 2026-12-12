import { defineField, defineType } from 'sanity';
import { nlVerplicht } from '../../lib/validatie';

export const afbeelding = defineType({
  name: 'afbeelding',
  title: 'Afbeelding',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Beschrijving voor wie de foto niet ziet (alt-tekst)',
      description:
        'Beschrijf wat er te zien is, bijvoorbeeld "Eiken eettafel met zwaluwstaartverbindingen in de werkplaats".',
      type: 'tekstNlEn',
      validation: (regel) => regel.custom(nlVerplicht),
    }),
    defineField({ name: 'bijschrift', title: 'Bijschrift (optioneel)', type: 'tekstNlEn' }),
  ],
});
