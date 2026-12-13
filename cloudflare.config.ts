import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'andy-thomissen-website',
    compatibilityDate: '2026-12-12',
    // Onbekende URL's krijgen de dichtstbijzijnde 404.html (NL of /en/) met status 404.
    assets: {
      notFoundHandling: '404-page',
      // Het aanvraagformulier (#30) draait on-demand: deze paden gaan eerst naar de
      // Worker. Al het andere komt rechtstreeks uit de statische bestanden.
      runWorkerFirst: ['/aanvraag/', '/aanvraag', '/en/request/', '/en/request'],
    },
  },
});
