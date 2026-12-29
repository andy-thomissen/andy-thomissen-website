# #27 Over Andy en Werkwijze

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/27
- Epic: paginas
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.3 en 5.4
- Status: wacht op foto's van Andy en bevestiging van de werkwijze

## User story

Als bezoeker wil ik weten wie Andy is en hoe een opdracht verloopt, zodat ik vertrouwen krijg om iets aan te vragen.

## Acceptatiecriteria

- [ ] Pagina 'Over Andy' met echt verhaal en foto's (het verhaal staat er; de foto's komen nog)
- [ ] Pagina 'Werkwijze': van aanvraag tot oplevering/verzending (structuur klaar; de stappen moet Andy bevestigen)
- [x] NL en EN

## Scope

**Wel:**

- `/over-andy/` en `/en/about/`. De inhoud komt uit het Sanity-document "Pagina" met webadres `over-andy`: titel, "in het kort", foto en tekst.
- `/werkwijze/` en `/en/how-we-work/`. De inhoud komt uit een Pagina met webadres `werkwijze` als die bestaat. Anders verschijnen de neutrale stappen van de home: aanvraag, ontwerp, maken en levering. Altijd met de verzendregel (transportkosten voor de klant).
- Een gedeeld component `VrijePagina.astro`, met teksten in `src/lib/i18n/over.ts`.
- E2e-tests in `tests/e2e/over.spec.ts`.

**Niet:** vrije pagina's met een ander webadres. Daar is nog geen route voor; dat komt bij een eigen story als Andy er een maakt.

## Keuzes

- **Het echte verhaal en de foto's moeten van Andy komen** (intake #17). Tot dan toont de pagina voorbeeldinhoud, met de melding "in opbouw". Het issue blijft daarom open tot het echte verhaal er is.
- **Eén regel per taal** (`src/lib/content/vrije-pagina.ts`, getest): heeft het document geen tekst in een taal, of ontbreekt het document helemaal, dan krijgt Over Andy in die taal een eerlijke melding ("nog niet beschikbaar" of "binnenkort aangevuld"). Zo'n pagina is noindex, en hreflang verwijst alleen naar talen met echte inhoud. Er is nooit een stille terugval en nooit een lege pagina zonder uitleg.
- **Afwijking van de regel "geen pagina zonder vertaling"** (`sanity/taal.ts`): de route `/en/about/` bestaat altijd, omdat het menu ernaar linkt. Zonder Engelse tekst is ze noindex en niet in hreflang, dus voor zoekmachines bestaat ze niet.
- **Werkwijze zonder eigen tekst:** neutrale stappen, gemarkeerd als "voorlopige beschrijving". Andy moet ze nog bevestigen (#17). De verzendregel staat er dan één keer, in de stap "Levering".
- **Vaste routes** in plaats van routes uit het webadres in Sanity: de menu- en voetlinks blijven zo altijd geldig.
- **Het verhaal van Over Andy staat voorlopig in de code** (`voorbeeld-inhoud.ts`, 2026-12-29), op basis van gegevens van de gebruiker. Publiceert Andy een pagina `over-andy` in de Studio, dan gaat die voor; andere pagina's hebben er geen invloed op. De sfeerdetails zijn ingevuld: Andy leest de tekst na. Vóór de lancering moet de tekst daarheen.
- **De leeftijd** staat in de tekst als `{leeftijd}` (ook bruikbaar in de Studio, alleen in de hoofdtekst van Over Andy en Werkwijze) en wordt per bezoek ververst via `/leeftijd.json`. De repository is openbaar: de exacte geboortedatum staat daarom alleen als `GEBOORTEDATUM` op de server, met een afgeronde datum in de code als terugval.
