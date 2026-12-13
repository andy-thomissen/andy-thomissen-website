# #29 Regiopagina's

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/29
- Epic: paginas
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.4 en 5.7
- Status: in uitvoering

## User story

Als iemand uit de regio wil ik een pagina over mijn streek met lokaal werk, zodat ik zie dat Andy in mijn buurt werkt.

## Acceptatiecriteria

- [x] Regio-template gevoed uit het CMS
- [x] Alleen publiceren met unieke inhoud (lokale projecten, werkgebied)
- [x] Interne links naar diensten en projecten

## Scope

**Wel:**

- `/regio/<slug>/` en `/en/region/<slug>/`, met:
  - de eigen tekst van de regio;
  - de gemeenten;
  - de projecten in die regio;
  - links naar alle diensten;
  - een CTA.
- De regel in `src/lib/content/regio.ts` (getest): een regio krijgt in een taal alleen een pagina als ze daar een eigen tekst heeft, en minstens één project of gemeente. Een vertaling bestaat alleen naast een volledige Nederlandse versie; hreflang verwijst alleen naar talen die echt bestaan.

**Niet:**

- regio's verzinnen of voorbeeldregio's tonen;
- `areaServed` in de structured data (#32).

## Keuzes

- **Geen voorbeeldregio's:** een regiopagina zonder echte lokale inhoud is precies de doorgeefluik-pagina die het ontwerp verbiedt (sectie 5.7). Zolang Andy geen regio in Sanity zet, worden er dus geen regiopagina's gebouwd. Het voorstel uit de intake: "Lanaken en omgeving" en eventueel "Maastricht en omgeving".
- **Lokale inhoud wordt per taal beoordeeld:** een gekoppeld project telt alleen mee als het in die taal een pagina heeft (uit de review).
- **Nog geen e2e-dekking van de regiopagina zelf:** er is geen echte regio, en voorbeeldregio's zouden verzonnen inhoud zijn. De regel is unit-getest. Zodra de eerste regio bestaat, komen de regiopagina's in `tests/e2e/paginas.ts`; dat staat in de lanceringschecklist (#42).
- **Geen overzichtspagina van regio's:** de regiopagina's worden bereikbaar vanuit de inhoud (projecten en contact) zodra ze er zijn. Een lijst met plaatsnamen zou zelf een dunne pagina zijn.
