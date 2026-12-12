// @ts-check
import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import astro from 'eslint-plugin-astro';
import globals from 'globals';

export default defineConfig(
  {
    ignores: [
      'dist/',
      '.astro/',
      'node_modules/',
      'playwright-report/',
      'test-results/',
      '.superpowers/',
      '.cloudflare/',
      // De Studio heeft een eigen ESLint-configuratie (pnpm --filter studio lint).
      'studio/',
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    files: ['scripts/**/*.{js,mjs}', 'integraties/**/*.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
);
