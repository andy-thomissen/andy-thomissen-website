import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'andy-thomissen-website',
    compatibilityDate: '2026-12-12',
    // Onbekende URL's krijgen de dichtstbijzijnde 404.html (NL of /en/) met status 404.
    assets: { notFoundHandling: '404-page' },
  },
});
