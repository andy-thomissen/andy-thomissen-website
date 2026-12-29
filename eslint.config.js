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
      '*.tmp.mjs',
      // Gegenereerd door Sanity TypeGen (pnpm --filter studio typegen).
      'src/lib/sanity/sanity.types.ts',
      // De Studio heeft een eigen ESLint-configuratie (pnpm --filter studio lint).
      'studio/',
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    files: ['astro.config.mjs', 'scripts/**/*.{js,mjs}', 'integraties/**/*.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
  {
    // Configuratie in CommonJS (lighthouserc.cjs): Node-globals en require().
    files: ['**/*.cjs'],
    languageOptions: { globals: globals.node, sourceType: 'commonjs' },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
);
