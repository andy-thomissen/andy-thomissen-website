// Configuratie van de beheeromgeving (Sanity Studio). Afspraak: alleen schema's en
// configuratie in TypeScript, geen eigen React-componenten (zie CLAUDE.md).
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { nlNLLocale } from '@sanity/locale-nl-nl';
import { schemaTypes } from './schemaTypes';
import { NIET_IN_NIEUW_MENU, SINGLETONS, structuur } from './structuur';

export default defineConfig({
  name: 'default',
  title: 'Atelier Thomissen',

  projectId: 'vrq46s8m',
  dataset: 'production',

  plugins: [structureTool({ structure: structuur }), visionTool(), nlNLLocale()],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Bedrijfsgegevens en video's (#99) niet in het globale "nieuw"-menu. Het sjabloon (met beginwaarden
    // zoals het adres) blijft bestaan voor het vaste document in het menu.
    newDocumentOptions: (opties, { creationContext }) =>
      creationContext.type === 'global'
        ? opties.filter(({ templateId }) => !NIET_IN_NIEUW_MENU.includes(templateId))
        : opties,
    // Enkelvoudige documenten: niet dupliceren of verwijderen.
    actions: (acties, { schemaType }) =>
      SINGLETONS.includes(schemaType)
        ? acties.filter(
            ({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action),
          )
        : acties,
  },
});
