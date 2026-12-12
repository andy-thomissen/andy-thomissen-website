# #14 Content-schema's: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Goal:** Alle content-types van ontwerp 5.3 in Sanity, tweetalig per veld, gevalideerd en met previews.

**Architecture:** Objecttypes voor vertaalde velden, `afbeelding` en `seo`; documenttypes per contentsoort; de Studio-structuur in `studio/structuur.ts`. Getest door de schema's te compileren met `@sanity/schema` en de validatoren als pure functies.

**Spec:** `docs/features/14-content-schemas.md`

## Review Focus

1. Een document zonder NL-titel of zonder slug.
2. Een afbeelding zonder alt-tekst.
3. Een ongeldig KBO-nummer of een ongeldige YouTube-URL.
4. Een review zonder bron of datum.
5. Het schema compileert niet (een fout in een type of een referentie naar een niet-bestaand type).

### Task 1: Validators (TDD)

**Bestand:** `studio/lib/validatie.ts`.

- **Functies:**
  - `isKbo(tekst)`;
  - `youtubeId(urlOfId): string | null`;
  - `lengteWaarschuwing(max)`.
- **Tests** in `studio/lib/validatie.test.ts`.

### Task 2: Objecttypes en documenttypes

**Bestanden:**

- `studio/schemaTypes/objecten/*.ts`: `tekstNlEn`, `langeTekstNlEn`, `rijkeTekstNlEn`, `slugNlEn`, `afbeelding` en `seo`;
- `studio/schemaTypes/documenten/*.ts`: `dienst`, `project`, `video`, `faqItem`, `review`, `regio`, `pagina` en `siteInstellingen`.

### Task 3: Schematest

**Bestand:** `studio/schemaTypes/schema.test.ts`.

- **Het schema compileert** zonder fouten (`Schema.compile`, `_validation`).
- **Elk verwacht documenttype bestaat.**
- **Verplichte velden zijn gemarkeerd.**

### Task 4: Structuur en deploy

- `studio/structuur.ts` met een Nederlandse menuopbouw en de site-instellingen als singleton. Gekoppeld in `sanity.config.ts`.
- Na de merge: `pnpm --filter studio run deploy`, en het schema deployen.
