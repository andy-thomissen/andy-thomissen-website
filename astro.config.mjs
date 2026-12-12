// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
// Pagina's zijn standaard statisch (prerendered). Alleen routes met
// `export const prerender = false` draaien on-demand op de Worker.
export default defineConfig({
  adapter: cloudflare(),
});
