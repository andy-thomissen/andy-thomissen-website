// Configuratie van de beheeromgeving (Sanity Studio). Afspraak: alleen schema's en
// configuratie in TypeScript, geen eigen React-componenten (zie CLAUDE.md).
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { nlNLLocale } from '@sanity/locale-nl-nl';
import { schemaTypes } from './schemaTypes';

export default defineConfig({
  name: 'default',
  title: 'Atelier Thomissen',

  projectId: 'vrq46s8m',
  dataset: 'production',

  plugins: [structureTool(), visionTool(), nlNLLocale()],

  schema: {
    types: schemaTypes,
  },
});
