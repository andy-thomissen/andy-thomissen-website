# #15 Data ophalen en beelden: implementatieplan

**Doel:** getypeerde GROQ-queries, taalhulpen zonder stille fallback en een responsive beeldcomponent.

**Spec:** `docs/features/15-data-ophalen-en-beelden.md`

## Globale randvoorwaarden

- Geen React in de site. Alleen `@sanity/client`, `groq` en `@sanity/image-url` (geen UI-bibliotheken).
- Geen terugval van Engels op Nederlands, nergens.
- Alleen semantische tokens in CSS.
- Commitberichten eindigen op `(#15)`.

## Review-focus

1. Een EN-veld dat bestaat maar leeg of alleen spaties is, geldt als ontbrekend.
2. Een document zonder NL-slug wordt nergens gegenereerd (ook niet in het Nederlands).
3. Het origineel is smaller dan de kleinste srcset-breedte: dan is er één bron op de originele breedte, nooit opgeschaald.
4. Een afbeelding zonder hotspot of crop: geen fout, `object-position` 50% 50%.
5. Een afbeelding zonder asset (Andy verwijderde de foto): de component rendert niets in plaats van een kapotte `<img>`.

## Taak 1: youtubeId delen

- Verplaats `youtubeId` en de tests ervan naar `src/lib/youtube.ts` en `src/lib/youtube.test.ts`. `studio/lib/validatie.ts` exporteert hem opnieuw vanuit `../../src/lib/youtube`.
- Controle: `pnpm test`, `pnpm --filter studio test`, `pnpm --filter studio typecheck`.

## Taak 2: client, queries en TypeGen

- Dependencies (site): `@sanity/client`, `groq`, `@sanity/image-url`. Dev: `groq-js`.
- `src/lib/sanity/client.ts`: `projectId: 'vrq46s8m'`, `dataset: 'production'`, `apiVersion: '2026-12-01'`, `useCdn: false`, `perspective: 'published'`, geen token.
- `src/lib/sanity/queries.ts`: `defineQuery` voor `SITE_INSTELLINGEN_QUERY`, `DIENSTEN_QUERY`, `PROJECTEN_QUERY`, `VIDEOS_QUERY`, `FAQ_QUERY`, `REVIEWS_QUERY` (alleen met toestemming), `REGIOS_QUERY` en `PAGINAS_QUERY`, met een gedeeld afbeeldingsfragment.
- Studio: `sanity-typegen.json` (`path: ../src/lib/sanity/**/*.ts`, `schema: schema.json`, `generates: ../src/lib/sanity/sanity.types.ts`), script `typegen` = `sanity schema extract --enforce-required-fields && sanity typegen generate`. `schema.json` komt in `.gitignore`.
- CI: na `pnpm --filter studio typegen` volgt `git diff --exit-code src/lib/sanity/sanity.types.ts`.
- Test `queries.test.ts` met `groq-js` op voorbeelddata: referenties worden opgelost, reviews zonder toestemming vallen weg, en een EN-veld dat ontbreekt blijft `undefined` (geen NL-waarde).

## Taak 3: taalhulpen (`src/lib/sanity/taal.ts`)

- `inTaal(veld: { nl?: string | null; en?: string | null } | null | undefined, taal: Taal): string | undefined`: trimt en geeft `undefined` bij leeg.
- `slugIn(slug, taal): string | undefined` voor `slugNlEn`.
- `isVertaald(waarden: unknown[], taal): boolean`: elke waarde is een niet-lege string, of een niet-lege array (Portable Text), of een slug met `current`.
- `taalPaden<T>(docs: T[], opties: { basis: Record<Taal, string>; velden: (doc: T, taal: Taal) => unknown[]; slug: (doc: T) => SlugNlEn }): { params: { slug: string }; props: { doc: T; taal: Taal; alternatieven: Alternatieven } }[]` per taal, gefilterd op `isVertaald`. De `alternatieven` bevatten alleen bestaande talen.
- Tests: alle review-focuspunten 1 en 2, plus het geval "EN ontbreekt dus geen hreflang".

## Taak 4: beeld

- `src/lib/sanity/beeld.ts`:
  - `BREEDTES = [320, 480, 640, 800, 1024, 1280, 1600, 2048]`;
  - `breedtesVoor(origineel: number): number[]` (review-focuspunt 3);
  - `objectPositie(hotspot?): string`;
  - `beeldBronnen(beeld, { verhouding?: number }): { src: string; srcset: string; breedte: number; hoogte: number; positie: string; lqip?: string } | null` (`auto=format`, zie de keuzes in de spec) (review-focuspunt 5).
- `src/components/beeld/Beeld.astro`. Props: `beeld`, `alt`, `sizes`, `verhouding?`, `prioriteit?` en `class?`.
- Tests: unit voor `beeld.ts`, en een component-test met de Astro Container API op de HTML-uitvoer.

## Taak 5: afronden

- `INDEX.md`, het hoofdstuk TypeGen in `docs/handleidingen/sanity.md`, de volledige suite en de review.
