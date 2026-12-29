import { defineArrayMember, defineField, defineType } from 'sanity';
import { CogIcon } from '@sanity/icons/Cog';
import { isKbo } from '../../lib/validatie';

/** Enkelvoudig document met de bedrijfsgegevens (NAP) voor de hele site. */
export const siteInstellingen = defineType({
  name: 'siteInstellingen',
  title: 'Bedrijfsgegevens',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'bedrijfsnaam',
      title: 'Bedrijfsnaam',
      type: 'string',
      initialValue: 'Atelier Thomissen',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'ondertitel', title: 'Ondertitel', type: 'tekstNlEn' }),
    defineField({
      name: 'adres',
      title: 'Adres',
      type: 'object',
      options: { columns: 2 },
      fields: [
        defineField({
          name: 'straat',
          title: 'Straat en nummer',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'postcode',
          title: 'Postcode',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({ name: 'deelgemeente', title: 'Deelgemeente', type: 'string' }),
        defineField({
          name: 'gemeente',
          title: 'Gemeente',
          type: 'string',
          validation: (r) => r.required(),
        }),
        defineField({
          name: 'land',
          title: 'Land',
          type: 'string',
          validation: (r) => r.required(),
        }),
      ],
      initialValue: {
        straat: 'Kiezelweg 216',
        postcode: '3620',
        deelgemeente: 'Veldwezelt',
        gemeente: 'Lanaken',
        land: 'België',
      },
    }),
    defineField({ name: 'geo', title: 'Locatie op de kaart (optioneel)', type: 'geopoint' }),
    defineField({ name: 'telefoon', title: 'Telefoon', type: 'string' }),
    defineField({
      name: 'email',
      title: 'E-mailadres',
      type: 'string',
      validation: (r) => r.email(),
    }),
    defineField({
      name: 'kbo',
      title: 'Ondernemingsnummer (KBO)',
      description: 'Nog in te vullen; verplicht vóór de lancering. Formaat: 0123.456.749',
      type: 'string',
      validation: (r) =>
        r.custom((waarde) => (!waarde || isKbo(waarde) ? true : 'Geen geldig ondernemingsnummer.')),
    }),
    defineField({
      name: 'werkgebied',
      title: 'Werkgebied',
      description:
        'Bijvoorbeeld “Lanaken, Maasmechelen, Bilzen en Maastricht; meubels verzenden we verder”.',
      type: 'langeTekstNlEn',
    }),
    defineField({
      name: 'openingstijden',
      title: 'Bereikbaarheid / openingstijden (optioneel)',
      type: 'langeTekstNlEn',
    }),
    // Video's en het kanaal staan voorlopig uit (#99).
    defineField({ name: 'youtubeKanaal', title: 'YouTube-kanaal', type: 'url', hidden: true }),
    defineField({
      name: 'socials',
      title: 'Andere profielen (Instagram, Facebook, Google Bedrijfsprofiel …)',
      type: 'array',
      of: [defineArrayMember({ type: 'url' })],
    }),
  ],
  preview: { prepare: () => ({ title: 'Bedrijfsgegevens' }) },
});
