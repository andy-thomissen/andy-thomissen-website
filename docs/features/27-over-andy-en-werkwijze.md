# #27 Over Andy en Werkwijze

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/27
- Epic: paginas
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.3 en 5.4
- Status: in uitvoering

## User story

Als bezoeker wil ik weten wie Andy is en hoe een opdracht verloopt, zodat ik vertrouwen krijg om iets aan te vragen.

## Acceptatiecriteria

- [ ] Pagina 'Over Andy' met echt verhaal en foto's (wacht op Andy; nu voorbeeldinhoud)
- [x] Pagina 'Werkwijze': van aanvraag tot oplevering/verzending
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
- **Geen stille terugval:** heeft de pagina geen Engelse tekst, dan zegt de Engelse pagina eerlijk dat ze nog niet vertaald is.
- **Vaste routes** in plaats van routes uit het webadres in Sanity: de menu- en voetlinks blijven zo altijd geldig.
