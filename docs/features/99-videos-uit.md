# #99 Video's en YouTube uitzetten

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/99
- Epic: paginas
- Ontwerp: wijkt bewust af van `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md` (video's, #22, #26 en #39), op verzoek van de gebruiker (2026-12-29)
- Status: in uitvoering

## User story

Als Andy wil ik voorlopig geen video's en geen YouTube-kanaal op de website, zodat er geen leeg onderdeel staat.

## Acceptatiecriteria

- [x] Geen videopagina, menu-item, videoblok of kanaallink op de site (NL en EN)
- [x] Privacyverklaring noemt YouTube niet meer
- [x] Studio toont geen video's of YouTube-velden
- [x] Later weer aan te zetten
- [x] Lijst van wat Andy nog moet aanleveren bijgewerkt (`docs/content/intake.md`)

## Keuzes

- **Eén schakelaar** (`VIDEOS_AAN` in `src/lib/site.ts`). De componenten, teksten en schema's blijven bestaan. Zelfs als er in Sanity nog een video staat, komt die niet op de site (`zonderVideos`, getest).
- **De styleguide** (noindex) toont het videocomponent nog, zodat de tests het blijven bewaken.
- **De Studio** verandert pas voor Andy na een deploy van de Studio.

## Weer aanzetten

1. `VIDEOS_AAN = true` in `src/lib/site.ts`.
2. Zet terug uit de Git-geschiedenis van deze story: `src/pages/videos/index.astro`, `src/pages/en/videos/index.astro`, `tests/e2e/videos.spec.ts`, `tests/e2e/kanaal.spec.ts` en de paden in `tests/e2e/paginas.ts` en `lighthouserc.cjs`.
3. Zet YouTube (Google) terug in de privacyverklaring (`src/lib/i18n/juridisch.ts`).
4. Haal `hidden` weg in de Studio-schema's en zet Video's terug in `studio/structuur.ts`.
