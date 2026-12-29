import { defineArrayMember, defineField, defineType } from 'sanity';
import { ImagesIcon } from '@sanity/icons/Images';
import { nlVerplicht } from '../../lib/validatie';

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'titel',
      title: 'Titel',
      type: 'tekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({
      name: 'slug',
      title: 'Webadres',
      type: 'slugNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({
      name: 'samenvatting',
      title: 'In het kort',
      description: 'Wat, welk hout, welke verbinding, voor wie. Twee à drie zinnen.',
      type: 'langeTekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({ name: 'verhaal', title: 'Bouwverhaal', type: 'rijkeTekstNlEn' }),
    defineField({
      name: 'fotos',
      title: 'Foto’s',
      description: 'De eerste foto is de hoofdfoto.',
      type: 'array',
      of: [defineArrayMember({ type: 'afbeelding' })],
      options: { layout: 'grid' },
      validation: (r) => r.required().min(1).error('Voeg minstens één foto toe.'),
    }),
    defineField({
      name: 'diensten',
      title: 'Bij welke dienst(en) hoort dit project?',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'dienst' }] })],
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: 'materialen',
      title: 'Materialen',
      description: 'Bijvoorbeeld “Massief eiken” of “Notenhout, geolied”.',
      type: 'array',
      of: [defineArrayMember({ type: 'tekstNlEn' })],
    }),
    defineField({
      name: 'afmetingen',
      title: 'Afmetingen (optioneel)',
      type: 'string',
      description: 'Bijvoorbeeld “220 × 100 × 76 cm”.',
    }),
    defineField({
      name: 'plaats',
      title: 'Plaats (optioneel)',
      type: 'string',
      description: 'Alleen de gemeente, nooit het adres van de klant.',
    }),
    defineField({
      name: 'datum',
      title: 'Opgeleverd op',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'opAanvraag',
      title: 'Maatwerk op aanvraag',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'uitgelicht',
      title: 'Uitlichten op de startpagina',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'video',
      title: 'Bijbehorende video (optioneel)',
      type: 'reference',
      to: [{ type: 'video' }],
      hidden: true, // Video's staan voorlopig uit (#99).
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  orderings: [
    { title: 'Nieuwste eerst', name: 'datumAf', by: [{ field: 'datum', direction: 'desc' }] },
  ],
  preview: { select: { title: 'titel.nl', subtitle: 'plaats', media: 'fotos.0' } },
});
