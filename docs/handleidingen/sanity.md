# Sanity (CMS)

- **Project:** "Atelier Thomissen", projectId `vrq46s8m`, dataset `production` (publiek leesbaar). Het project valt onder de organisatie "Atelier Thomissen" in het account van Andy (via GitHub-login).
- **Beheeromgeving (Studio):** https://atelier-thomissen.sanity.studio, in het Nederlands. Inloggen met hetzelfde account.
- **Projectbeheer:** https://www.sanity.io/manage/project/vrq46s8m (leden, API, webhooks).
- **Code:** de map `studio/` is een aparte pnpm-workspace. De website zelf bevat geen React; de Studio wel. Daar schrijven we alleen schema's en configuratie in TypeScript, geen eigen React-componenten.

## Commando's (vanuit de root)

| Commando                                  | Doel                                        |
| ----------------------------------------- | ------------------------------------------- |
| `pnpm --filter studio dev`                | Studio lokaal op http://localhost:3333      |
| `pnpm --filter studio build`              | Studio bouwen (controleert ook de schema's) |
| `pnpm --filter studio run deploy`         | Gehoste Studio bijwerken                    |
| `pnpm --filter studio lint` / `typecheck` | Kwaliteitscontroles                         |
| `pnpm --filter studio typegen`            | Types van de site-queries opnieuw maken     |

Voor deployen moet de Sanity CLI ingelogd zijn op het account van Andy: `pnpm --filter studio exec sanity login --provider github --no-open`, en de link daarna in de browser openen.

## Data in de site

- **Queries** staan in `src/lib/sanity/queries.ts` (met `defineQuery`). Na een wijziging aan een query of een schema draait u `pnpm --filter studio typegen`. Dat werkt `src/lib/sanity/sanity.types.ts` bij. CI faalt als dat bestand niet actueel is.
- **Vertaalde velden** leest u altijd via `inTaal`/`slugIn` uit `src/lib/sanity/taal.ts`, nooit met een eigen fallback. Detailpagina's gebruiken `taalPaden(docs, taal, opties)` in `getStaticPaths`: een document zonder volledige Engelse vertaling krijgt geen EN-pagina en geen hreflang naar het Engels.
- **Links** naar andere documenten maakt u met `padIn(doc, taal, opties)` en de lijst `VEREIST` uit `src/lib/sanity/vertaling.ts`. Geeft `padIn` niets terug, dan bestaat de pagina in die taal niet: toon dan geen link.
- **Beelden** toont u met `src/components/beeld/Beeld.astro` (`beeld`, `alt`, `sizes`, optioneel `verhouding` en `prioriteit` voor het hoofdbeeld). De alt-tekst komt uit `inTaal(beeld.alt, taal)`. Een lege alt (`''`) alleen voor puur decoratieve beelden: op een inhoudelijk beeld is dat een WCAG-fout.

## Gratis plan (gecontroleerd op 2026-12-12 via sanity.io/pricing)

| Onderdeel              | Limiet                               |
| ---------------------- | ------------------------------------ |
| Prijs                  | $0, plan "Free"                      |
| Gebruikers             | tot 20 (rollen: beheerder en kijker) |
| Datasets               | 2, alleen publiek                    |
| Documenten             | 10.000                               |
| API-CDN-verzoeken      | 1 miljoen per maand                  |
| API-verzoeken          | 250.000 per maand                    |
| Bestanden (assets)     | 100 GB                               |
| Bandbreedte            | 100 GB per maand                     |
| Wijzigingsgeschiedenis | 3 dagen                              |

**Kanttekeningen:**

- De prijspagina noemt geen beperking op commercieel gebruik. De gebruiksvoorwaarden zelf zijn niet gelezen. Controleer die opnieuw bij de lancering (#42).
- Wat er gebeurt bij overschrijding staat niet op de prijspagina, en extra afnemen kan niet op het gratis plan.
- Voor deze site (statisch gebouwd, data alleen bij het bouwen opgehaald) liggen de limieten ruim boven het verwachte gebruik. Dat is een inschatting.
- Afbeeldingen worden geleverd via de Sanity-CDN en tellen mee voor de bandbreedte.
