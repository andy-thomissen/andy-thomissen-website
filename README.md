# Atelier Thomissen: website

Website van Andy Thomissen, schrijnwerker in Veldwezelt (Lanaken, Belgisch Limburg). De site is gebouwd met **Astro** (statische HTML, sterk voor SEO en GEO). De content komt uit **Sanity** (CMS) en de site draait als Node.js-app bij **Hostinger** (`docs/handleidingen/hosting.md`).

Het volledige ontwerp staat in [`docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`](docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md). De backlog staat op het [GitHub-projectbord](https://github.com/users/andy-thomissen/projects/1).

## Vereisten

- Node.js: zie `.nvmrc` (minimaal de versie uit `engines` in `package.json`)
- pnpm: de versie uit het veld `packageManager` in `package.json`

## Installeren

```bash
pnpm install
pnpm exec playwright install chromium   # eenmalig, nodig voor de e2e-tests
```

## Scripts

| Script              | Wat het doet                                          |
| ------------------- | ----------------------------------------------------- |
| `pnpm dev`          | Ontwikkelserver op http://localhost:4321              |
| `pnpm build`        | Productiebuild naar `dist/`                           |
| `pnpm preview`      | De build lokaal bekijken                              |
| `pnpm check`        | Typecheck van Astro- en TypeScript-bestanden          |
| `pnpm lint`         | ESLint                                                |
| `pnpm format`       | Prettier, past bestanden aan                          |
| `pnpm format:check` | Prettier, alleen controleren                          |
| `pnpm test`         | Unit tests (Vitest)                                   |
| `pnpm test:e2e`     | End-to-end tests (Playwright; bouwt en start de site) |

## Git en GitHub

- Commits staan op naam van **Andy Thomissen** met zijn GitHub-noreply-adres. Dat is ingesteld in de **lokale** Git-config van deze repo (`git config --local user.name` / `user.email`).
- Deze repo logt bij GitHub in via de GitHub CLI, met een repo-lokale credential-helper:
  ```bash
  git config --local credential.https://github.com.helper ""
  git config --local --add credential.https://github.com.helper '!"/c/Program Files/GitHub CLI/gh.exe" auth git-credential'
  ```
  Daardoor pusht deze repo met het account dat in `gh` **actief** is. Controleer dat vóór elke push of GitHub-actie met `gh auth status`: het actieve account moet `andy-thomissen` zijn. Is dat niet zo, wissel dan met `gh auth switch`.
- Wijzig niets aan de **globale** Git-config. Op deze machine wordt ook een ander GitHub-account gebruikt.

## Werkwijze per user story

Elke story is een issue op het projectbord. Een story oppakken gaat zo:

1. Maak een branch `feature/<issue#>-<slug>`.
2. Leg de uitwerking vast in `docs/features/<issue#>-<slug>.md` en het plan in `docs/features/<issue#>-<slug>.plan.md`.
3. Laat elke commit verwijzen naar `#<issue#>`.
4. Open een pull request met `Closes #<issue#>`.

De volledige afspraken voor Claude Code komen in `CLAUDE.md` (issue #2).
