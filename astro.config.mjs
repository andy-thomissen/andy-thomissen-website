// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import taal404 from './integraties/taal-404.mjs';

// https://astro.build/config
// Pagina's zijn standaard statisch (prerendered). Alleen routes met
// `export const prerender = false` draaien on-demand op de Worker.
export default defineConfig({
  // Tijdelijk adres; wordt het eigen domein bij #40 (atelierthomissen.be).
  site: 'https://andy-thomissen-website.andy-thomissen.workers.dev',
  trailingSlash: 'always',
  i18n: {
    locales: ['nl', 'en'],
    defaultLocale: 'nl',
    routing: { prefixDefaultLocale: false },
  },
  adapter: cloudflare(),
  integrations: [taal404({ talen: ['en'] })],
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
