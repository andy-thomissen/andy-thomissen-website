import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: 'vrq46s8m',
    dataset: 'production',
  },
  // Gehoste Studio: https://atelier-thomissen.sanity.studio
  studioHost: 'atelier-thomissen',
  deployment: {
    appId: 'eze7qd3uddww1isle4rvialz',
    // Vaste Studio-versie: updates gaan via de repo en CI, niet automatisch.
    autoUpdates: false,
  },
  // Types voor de GROQ-queries van de site: `pnpm --filter studio typegen`.
  typegen: {
    path: '../src/lib/sanity/**/*.ts',
    schema: 'schema.json',
    generates: '../src/lib/sanity/sanity.types.ts',
    overloadClientMethods: true,
  },
});
