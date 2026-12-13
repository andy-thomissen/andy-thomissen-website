# #34 Citeerbare content

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/34
- Epic: geo
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.8
- Status: in uitvoering

## User story

Als AI-assistent wil ik korte, feitelijke en consistente informatie vinden, zodat ik Atelier Thomissen correct kan citeren.

## Acceptatiecriteria

- [x] 'In het kort'-blokken op diensten en projecten (#24, #25)
- [ ] Feitelijke FAQ-antwoorden (de structuur staat; de echte antwoorden komen van Andy, #17)
- [x] Consistente NAP-gegevens overal
- [x] Checklist voor Andy: entiteitsgegevens gelijk houden (Google Bedrijfsprofiel, YouTube, socials, KBO)

## Scope

**Wel:**

- **NAP uit één bron:** de voet haalde het adres uit de code; nu komt het uit de bedrijfsgegevens in Sanity, net als de contactpagina, de structured data en `llms.txt`. Daarvoor is er één functie `adresRegel` (getest), met de landnaam in het Engels op de Engelse site. On-demand pagina's (het formulier) gebruiken het bekende adres, zodat ze niet van Sanity afhangen.
- E2e-test `nap.spec.ts`: voet, contactpagina en JSON-LD noemen hetzelfde adres en dezelfde naam.
- `docs/content/entiteit.md`: een checklist voor Andy om de gegevens overal gelijk te houden (Google Bedrijfsprofiel, YouTube, sociale media, KBO, Bing Places).

**Niet:** het schrijven van de FAQ-antwoorden zelf. Die komen van Andy (intake #17), met tips in de beschrijving van het veld in de Studio ("begin met het antwoord zelf").

## Keuzes

- **Aanleiding:** de adrescorrectie van 2026-12-13 (116 naar 216) moest op 14 plekken gebeuren. Met één bron gebeurt dat voortaan op één plek, in de Studio.
- **Het issue blijft open** tot de echte FAQ-antwoorden van Andy er zijn.
