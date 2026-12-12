// Veelgestelde vragen, reviews, regio's en vrije pagina's.
import { defineArrayMember, defineField, defineType } from 'sanity';
import { CommentIcon } from '@sanity/icons/Comment';
import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { HelpCircleIcon } from '@sanity/icons/HelpCircle';
import { PinIcon } from '@sanity/icons/Pin';
import { nlVerplicht } from '../../lib/validatie';

export const faqItem = defineType({
  name: 'faqItem',
  title: 'Veelgestelde vraag',
  type: 'document',
  icon: HelpCircleIcon,
  fields: [
    defineField({
      name: 'vraag',
      title: 'Vraag',
      type: 'tekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({
      name: 'antwoord',
      title: 'Antwoord',
      description:
        'Kort en feitelijk: begin met het antwoord zelf. Geen prijzen of beloftes die niet kloppen.',
      type: 'langeTekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({ name: 'volgorde', title: 'Volgorde', type: 'number', initialValue: 10 }),
  ],
  preview: { select: { title: 'vraag.nl', subtitle: 'antwoord.nl' } },
});

export const review = defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  icon: CommentIcon,
  description: 'Alleen echte reviews van klanten, met bron, datum en toestemming.',
  fields: [
    defineField({
      name: 'naam',
      title: 'Naam klant',
      description: 'Zoals de klant wil dat het op de site staat.',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'plaats', title: 'Plaats (optioneel)', type: 'string' }),
    defineField({
      name: 'tekst',
      title: 'Review',
      type: 'langeTekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({
      name: 'bron',
      title: 'Bron',
      type: 'string',
      options: {
        list: [
          { title: 'Google', value: 'google' },
          { title: 'Facebook', value: 'facebook' },
          { title: 'E-mail', value: 'email' },
          { title: 'Mondeling of schriftelijk aan Andy', value: 'direct' },
          { title: 'Anders', value: 'anders' },
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'bronUrl', title: 'Link naar de review (indien online)', type: 'url' }),
    defineField({
      name: 'datum',
      title: 'Datum van de review',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'score',
      title: 'Score (1–5, optioneel)',
      type: 'number',
      validation: (r) => r.min(1).max(5).integer(),
    }),
    defineField({
      name: 'project',
      title: 'Over project (optioneel)',
      type: 'reference',
      to: [{ type: 'project' }],
    }),
    defineField({
      name: 'toestemming',
      title: 'Klant gaf toestemming voor publicatie',
      type: 'boolean',
      initialValue: false,
      validation: (r) =>
        r.custom((waarde) => (waarde ? true : 'Publiceer alleen met toestemming van de klant.')),
    }),
  ],
  preview: { select: { title: 'naam', subtitle: 'tekst.nl' } },
});

export const regio = defineType({
  name: 'regio',
  title: 'Regio',
  type: 'document',
  icon: PinIcon,
  description: 'Alleen publiceren met eigen, unieke inhoud (lokale projecten, werkgebied).',
  fields: [
    defineField({
      name: 'titel',
      title: 'Titel',
      description: 'Bijvoorbeeld “Lanaken en omgeving”.',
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
      name: 'gemeenten',
      title: 'Gemeenten in dit werkgebied',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'intro',
      title: 'Tekst',
      type: 'rijkeTekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({
      name: 'projecten',
      title: 'Projecten in deze regio',
      type: 'array',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
    }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: { select: { title: 'titel.nl' } },
});

export const pagina = defineType({
  name: 'pagina',
  title: 'Pagina',
  type: 'document',
  icon: DocumentTextIcon,
  description: 'Vrije pagina’s zoals “Over Andy” en “Werkwijze”.',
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
    defineField({ name: 'kort', title: 'In het kort', type: 'langeTekstNlEn' }),
    defineField({
      name: 'inhoud',
      title: 'Inhoud',
      type: 'rijkeTekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({ name: 'afbeelding', title: 'Afbeelding', type: 'afbeelding' }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
  preview: { select: { title: 'titel.nl', media: 'afbeelding' } },
});
