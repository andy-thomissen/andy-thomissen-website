import { defineArrayMember, defineField, defineType } from 'sanity';
import { WrenchIcon } from '@sanity/icons/Wrench';
import { nlVerplicht } from '../../lib/validatie';

/** Iconen uit de iconset van de site (src/components/icoon/iconen.ts). */
export const ICOON_OPTIES = [
  'kast',
  'tafel',
  'trap',
  'schaaf',
  'zaag',
  'beitel',
  'zwaluwstaart',
  'pen-en-gat',
  'houtnerf',
  'winkelhaak',
];

export const dienst = defineType({
  name: 'dienst',
  title: 'Dienst',
  type: 'document',
  icon: WrenchIcon,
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
      name: 'kort',
      title: 'In het kort',
      description:
        'Twee à drie zinnen: wat u doet, voor wie, en waar. Dit lezen Google en AI-assistenten eerst.',
      type: 'langeTekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({
      name: 'omschrijving',
      title: 'Uitgebreide omschrijving',
      type: 'rijkeTekstNlEn',
    }),
    defineField({
      name: 'verzending',
      title: 'Kan verzonden worden',
      description:
        'Aanvinken bij meubels die ook naar klanten verder weg verzonden worden. De pagina vermeldt dan dat de transportkosten voor de klant zijn.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({ name: 'icoon', title: 'Icoon', type: 'string', options: { list: ICOON_OPTIES } }),
    defineField({ name: 'afbeelding', title: 'Afbeelding', type: 'afbeelding' }),
    defineField({
      name: 'projecten',
      title: 'Kenmerkende projecten',
      description: 'Een selectie projecten die deze dienst goed laten zien.',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
    }),
    defineField({
      name: 'faq',
      title: 'Veelgestelde vragen bij deze dienst',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'faqItem' }] })],
    }),
    defineField({
      name: 'volgorde',
      title: 'Volgorde in menu en overzicht',
      type: 'number',
      initialValue: 10,
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  orderings: [
    { title: 'Volgorde', name: 'volgorde', by: [{ field: 'volgorde', direction: 'asc' }] },
  ],
  preview: { select: { title: 'titel.nl', subtitle: 'titel.en', media: 'afbeelding' } },
});
