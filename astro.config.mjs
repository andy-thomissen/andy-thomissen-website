// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import node from '@astrojs/node';
import seo from './integraties/seo.mjs';
import { SITE_URL } from './src/lib/site.ts';
import { LIMIETEN } from './src/lib/aanvraag/validatie.ts';

const HOST = new URL(SITE_URL).hostname;

// https://astro.build/config
// Pagina's zijn standaard statisch (prerendered). Alleen routes met
// `export const prerender = false` draaien on-demand op de Node-server (Hostinger).
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  i18n: {
    locales: ['nl', 'en'],
    defaultLocale: 'nl',
    routing: { prefixDefaultLocale: false },
  },
  // De server start met dist/server/entry.mjs. Grotere uploads dan het formulier toestaat
  // (plus ruimte voor de tekstvelden) breekt hij af.
  adapter: node({
    mode: 'standalone',
    bodySizeLimit: LIMIETEN.bijlagenTotaalBytes + 2 * 1024 * 1024,
  }),
  // Achter de proxy van Hostinger: vertrouw de doorgestuurde host en https alleen voor het
  // eigen domein. Nodig voor de controle op de herkomst van formulieren.
  security: { allowedDomains: [{ hostname: HOST }, { hostname: `www.${HOST}` }] },
  // Alle pakketten meebundelen: de server draait dan ook zonder node_modules.
  vite: {
    ssr: { noExternal: true },
    // Expliciete browserdoelen voor de CSS. Zonder doel voegt de verkleiner
    // `animation-timeline` samen in `animation`, wat browsers niet begrijpen: dan vallen
    // alle scroll-animaties stil (bewaakt door de e2e-tests).
    build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] },
  },
  integrations: [seo({ site: SITE_URL })],
  // Fonts worden zelf gehost vanuit npm-pakketten (geen Google Fonts, geen tracking).
  // Astro genereert passende fallbacks (size-adjust) tegen layoutverschuiving.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces-bron',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter-bron',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
