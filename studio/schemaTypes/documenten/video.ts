import { defineField, defineType } from 'sanity';
import { PlayIcon } from '@sanity/icons/Play';
import { nlVerplicht, youtubeId } from '../../lib/validatie';

export const video = defineType({
  name: 'video',
  title: 'Video',
  type: 'document',
  icon: PlayIcon,
  fields: [
    defineField({
      name: 'titel',
      title: 'Titel',
      type: 'tekstNlEn',
      validation: (r) => r.custom(nlVerplicht),
    }),
    defineField({
      name: 'youtube',
      title: 'YouTube-link of video-ID',
      type: 'string',
      validation: (r) =>
        r
          .required()
          .custom((waarde) =>
            !waarde || youtubeId(waarde) ? true : 'Geen geldige YouTube-link of video-ID.',
          ),
    }),
    defineField({ name: 'beschrijving', title: 'Beschrijving', type: 'langeTekstNlEn' }),
    defineField({
      name: 'duurSeconden',
      title: 'Duur in seconden (optioneel)',
      type: 'number',
      validation: (r) => r.min(1).integer(),
    }),
    defineField({
      name: 'uploaddatum',
      title: 'Geplaatst op YouTube op',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'project',
      title: 'Bijbehorend project (optioneel)',
      type: 'reference',
      to: [{ type: 'project' }],
    }),
  ],
  preview: { select: { title: 'titel.nl', subtitle: 'uploaddatum' } },
});
