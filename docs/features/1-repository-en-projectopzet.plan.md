# #1 Repository en projectopzet: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Een lege maar werkende Astro-site met TypeScript strict, pnpm, ESLint, Prettier, Vitest en Playwright, inclusief README, als fundament voor alle volgende stories.

**Architecture:** Astro in statische modus (geen adapter; die komt in #3). Eén placeholderpagina, één kleine helper (`pageTitle`) met unit-test, en één e2e-smoke-test tegen `astro preview`.

**Tech Stack:** Astro (actuele stabiele versie), TypeScript strict, pnpm, ESLint flat config (typescript-eslint, eslint-plugin-astro), Prettier (prettier-plugin-astro), Vitest, Playwright (alleen Chromium).

**Spec:** `docs/features/1-repository-en-projectopzet.md` (ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`)

## Global Constraints

- Werk op branch `feature/1-repository-en-projectopzet`. Commitberichten verwijzen naar `#1`.
- Commits op naam van Andy Thomissen (staat al in de lokale Git-config, niet aanpassen).
- GitHub-acties via `"/c/Program Files/GitHub CLI/gh.exe"`. Controleer eerst of `gh auth status` account `andy-thomissen` als actief toont.
- Geen globale Git- of npm-configuratie wijzigen.
- Geen verzonnen content. De placeholder toont alleen de werktitel "Andy Thomissen Schrijnwerk".
- `html lang="nl"`.
- Buiten scope: Cloudflare-adapter, CI, CLAUDE.md, i18n, Sanity, design tokens.
- Node: de lokaal geïnstalleerde versie (v26) in `.nvmrc`. Het veld `packageManager` in `package.json` legt de pnpm-versie vast (lokaal 12.x).

## Review Focus

1. **pnpm blokkeert build-scripts van dependencies** (esbuild, sharp). Zonder `onlyBuiltDependencies` faalt of degradeert de build. Verwachting: `pnpm install` op een schone checkout geeft geen waarschuwing over genegeerde build-scripts. Dit hoort bij Task 1.
2. **CRLF-regeleindes op Windows** laten `prettier --check` falen. Verwachting: `.gitattributes` met `* text=auto eol=lf` en Prettier `endOfLine: "lf"`, en `pnpm format:check` slaagt na een schone checkout. Dit hoort bij Task 2.
3. **De placeholder wordt geïndexeerd** voordat er echte content is. Verwachting: `<meta name="robots" content="noindex">`, vastgepind in de e2e-test. Dit hoort bij Task 4.
4. **Een poortconflict of een oude server** bij de e2e-test. Verwachting: Playwright start zelf `pnpm build && pnpm preview` op een vaste poort (4321), met `reuseExistingServer: !process.env.CI`. Dit hoort bij Task 4.
5. **Een ontbrekende Playwright-browser** na een verse clone. Verwachting: de README noemt `pnpm exec playwright install chromium`, en het script `test:e2e` geeft een duidelijke fout als die browser ontbreekt. Dit hoort bij Task 4 en 5.

---

### Task 1: Astro-scaffold met TypeScript strict

**Files:**

- Create: `package.json`, `pnpm-workspace.yaml` (alleen voor `onlyBuiltDependencies`), `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro`, `src/env.d.ts` (indien de template het levert), `.nvmrc`, `.editorconfig`, `.gitignore`, `.gitattributes`, `public/favicon.svg` (template-favicon mag)

**Interfaces:**

- Produces: scripts `dev`, `build`, `preview`, `check` (`astro check`)

- [ ] **Step 1: Scaffold** met `pnpm create astro@latest . --template minimal --typescript strict --no-install --no-git --skip-houston` (de map bevat al `docs/`; zo nodig in een tijdelijke map scaffolden en de bestanden verplaatsen).
- [ ] **Step 2: Config.** `tsconfig.json` extends `astro/tsconfigs/strict`. Zet `"packageManager": "pnpm@<lokale versie>"` en `"engines": { "node": ">=22" }`. `.nvmrc` bevat `26`. `.gitattributes` bevat `* text=auto eol=lf`. `.editorconfig`: utf-8, lf, 2 spaties, final newline. `.gitignore`: `node_modules`, `dist`, `.astro`, `test-results`, `playwright-report`, `.env*` (behalve `.env.example`).
- [ ] **Step 3: Placeholder.** Zet in `src/pages/index.astro` `<html lang="nl">`, `<meta name="robots" content="noindex">` en `<h1>Andy Thomissen Schrijnwerk</h1>` met de korte tekst "Website in opbouw." De `<title>` komt in Task 3 uit `pageTitle()`. Tot die tijd gebruik je de letterlijke tekst "Andy Thomissen Schrijnwerk".
- [ ] **Step 4: Install.** Draai `pnpm install`. Verwacht: geen melding "Ignored build scripts". Verschijnt die wel, zet de genoemde pakketten (onder andere `esbuild` en `sharp`) onder `onlyBuiltDependencies` in `pnpm-workspace.yaml` en draai de installatie opnieuw.
- [ ] **Step 5: Verifiëren.** Run `pnpm build && pnpm check`. Verwacht: build geslaagd, `dist/index.html` bestaat, astro check meldt 0 errors.
- [ ] **Step 6: Commit.** `git add -A && git commit -m "chore: Astro-scaffold met TypeScript strict (#1)"`

### Task 2: ESLint en Prettier

**Files:**

- Create: `eslint.config.js`, `.prettierrc.json`, `.prettierignore`
- Modify: `package.json` (scripts, devDependencies)

**Interfaces:**

- Produces: scripts `lint` (`eslint .`), `format` (`prettier --write .`), `format:check` (`prettier --check .`)

- [ ] **Step 1: Installeren.** `pnpm add -D eslint @eslint/js typescript-eslint eslint-plugin-astro prettier prettier-plugin-astro`
- [ ] **Step 2: Config.** De flat config combineert `@eslint/js` recommended, `typescript-eslint` recommended en `eslint-plugin-astro` recommended, en negeert `dist`, `.astro` en `node_modules`. Prettier krijgt `plugins: ["prettier-plugin-astro"]`, `endOfLine: "lf"`, `singleQuote: true` en `printWidth: 100`. `.prettierignore` bevat `dist`, `.astro`, `pnpm-lock.yaml`, `playwright-report` en `test-results`.
- [ ] **Step 3: Formatteren.** Run `pnpm format`, daarna `pnpm format:check && pnpm lint`. Verwacht: beide exit 0.
- [ ] **Step 4: Commit.** `git commit -am "chore: ESLint en Prettier (#1)"`. Voeg nieuwe bestanden toe met `git add`.

### Task 3: Vitest met de helper `pageTitle`

**Files:**

- Create: `vitest.config.ts` (via `getViteConfig` uit `astro/config`), `src/lib/site.ts`, `src/lib/site.test.ts`
- Modify: `src/pages/index.astro` (title via `pageTitle()`), `package.json` (script `test`: `vitest run`)

**Interfaces:**

- Produces: `export const SITE_NAME = 'Andy Thomissen Schrijnwerk'` en `export function pageTitle(title?: string): string` in `src/lib/site.ts`. Wordt later gebruikt door #11 en #12.

- [ ] **Step 1: Failing test.** Schrijf de tests in `src/lib/site.test.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { pageTitle, SITE_NAME } from './site';

describe('pageTitle', () => {
  it('geeft alleen de sitenaam zonder titel', () => {
    expect(pageTitle()).toBe('Andy Thomissen Schrijnwerk');
  });
  it('zet de paginatitel voor de sitenaam', () => {
    expect(pageTitle('Projecten')).toBe('Projecten | Andy Thomissen Schrijnwerk');
  });
  it('negeert lege of witruimte-titels', () => {
    expect(pageTitle('   ')).toBe(SITE_NAME);
  });
  it('trimt de titel', () => {
    expect(pageTitle('  Diensten ')).toBe('Diensten | Andy Thomissen Schrijnwerk');
  });
});
```

- [ ] **Step 2: Run** `pnpm add -D vitest`, dan `pnpm test`. Verwacht: FAIL, module `./site` niet gevonden.
- [ ] **Step 3: Implementeer** `SITE_NAME` en `pageTitle` in `src/lib/site.ts`. Gebruik ze in `index.astro` als `<title>{pageTitle()}</title>`.
- [ ] **Step 4: Run** `pnpm test && pnpm lint && pnpm check`. Verwacht: 4 tests PASS, lint en check zonder fouten.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "feat: pageTitle-helper met Vitest (#1)"`

### Task 4: Playwright-smoke-test

**Files:**

- Create: `playwright.config.ts`, `tests/e2e/smoke.spec.ts`
- Modify: `package.json` (script `test:e2e`: `playwright test`), `vitest.config.ts` (exclude `tests/e2e/**`)

**Interfaces:**

- Consumes: placeholderpagina uit Task 1 en 3
- Produces: e2e-opzet die #4 (CI) aanroept met `pnpm test:e2e`

- [ ] **Step 1: Installeren.** Run `pnpm add -D @playwright/test` en daarna `pnpm exec playwright install chromium`.
- [ ] **Step 2: Config.** Alleen het project `chromium`. `webServer: { command: 'pnpm build && pnpm preview --port 4321', url: 'http://localhost:4321', reuseExistingServer: !process.env.CI }`. `baseURL` is `http://localhost:4321`.
- [ ] **Step 3: Test.** Schrijf in `tests/e2e/smoke.spec.ts` de test `homepage laadt als placeholder`:
  - `page.goto('/')` geeft status 200;
  - `html` heeft attribuut `lang` met de waarde `nl`;
  - de heading van niveau 1 heeft de tekst `Andy Thomissen Schrijnwerk`;
  - de titel is `Andy Thomissen Schrijnwerk`;
  - `meta[name="robots"]` heeft content `noindex`;
  - er zijn geen console-errors.
- [ ] **Step 4: Run** `pnpm test:e2e`. Verwacht: 1 passed. Controleer daarna `pnpm test` opnieuw: Vitest pakt de e2e-spec niet op.
- [ ] **Step 5: Commit.** `git add -A && git commit -m "test: Playwright-smoke-test voor de placeholder (#1)"`

### Task 5: README, push en pull request

**Files:**

- Create: `README.md`
- Modify: `docs/features/1-repository-en-projectopzet.md` (acceptatiecriteria afvinken, status "klaar voor review")

- [ ] **Step 1: README** in het Nederlands, met de volgende onderdelen:
  - een korte projectomschrijving met een link naar het ontwerpdocument;
  - vereisten: Node (zie `.nvmrc`) en pnpm;
  - installeren: `pnpm install`, daarna `pnpm exec playwright install chromium`;
  - een tabel met alle scripts;
  - een sectie "Git en GitHub": commits staan lokaal op naam van Andy, de repo gebruikt een repo-lokale credential-helper via `gh auth git-credential`, controleer `gh auth status` (account `andy-thomissen`) en wissel met `gh auth switch`, en wijzig niets globaal;
  - de werkwijze per story in één alinea, met een verwijzing naar #2 voor de details.
- [ ] **Step 2: Volledige verificatie.** Run `pnpm install --frozen-lockfile && pnpm format:check && pnpm lint && pnpm check && pnpm test && pnpm build && pnpm test:e2e`. Verwacht: alles slaagt.
- [ ] **Step 3: Commit en push.** `git add -A && git commit -m "docs: README met setup en Git-werkwijze (#1)"`, daarna `git push -u origin feature/1-repository-en-projectopzet`.
- [ ] **Step 4: Pull request.** `gh pr create --base main --title "[F1] Repository en projectopzet" --body "..."`. De body bevat een samenvatting, de link naar `docs/features/1-repository-en-projectopzet.md`, de checklist met acceptatiecriteria en `Closes #1`. Niet mergen; dat doet de gebruiker na review.
