# #1 Repository en projectopzet

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/1
- Epic: fundament
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, secties 3 en 5.1
- Status: klaar voor review

## User story

Als ontwikkelaar wil ik een schone Astro-projectopzet in GitHub, zodat elke story op hetzelfde fundament bouwt.

## Acceptatiecriteria

- [x] Astro (actuele stabiele versie) met TypeScript strict en pnpm
- [x] ESLint, Prettier, Vitest en Playwright geïnstalleerd en met een voorbeeldtest werkend
- [x] `.gitignore`, `.editorconfig`, `.nvmrc` aanwezig
- [x] README met setup-instructies (installeren, dev-server, tests)
- [x] Lokale Git-config op naam van Andy en repo-lokale credential-helper gedocumenteerd

## Scope

**Wel:** een lege maar werkende Astro-site (één placeholderpagina), tooling en scripts (`dev`, `build`, `preview`, `check`, `lint`, `format`, `test`, `test:e2e`), één unit-test en één e2e-smoke-test.

**Niet (hoort bij andere issues):**

- Cloudflare-adapter en deploy (#3)
- CI-workflows (#4)
- CLAUDE.md en de featurewerkwijze (#2)
- i18n en layout (#11)
- Sanity (#13)
- Design tokens (#8)

## Keuzes

- **Node:** de versie die lokaal draait (v26), vastgelegd in `.nvmrc`. Het pnpm-veld `packageManager` legt pnpm vast.
- **Placeholderpagina:** neutraal en noindex, met alleen de werktitel. Geen verzonnen content.
- **Playwright:** alleen Chromium, om de installatie licht te houden.
