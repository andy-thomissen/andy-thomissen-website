# #28 FAQ en Contact

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/28
- Epic: paginas
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.4
- Status: wacht op telefoon, e-mail en KBO van Andy

## User story

Als bezoeker wil ik snel antwoord op mijn vragen en weten hoe ik Andy bereik, zodat ik zonder drempel contact opneem.

## Acceptatiecriteria

- [x] FAQ-pagina uit het CMS
- [ ] Contact met adres (Kiezelweg 216, 3620 Veldwezelt), telefoon, e-mail, werkgebied, KBO-nummer (adres en werkgebied staan er; telefoon, e-mail en KBO verschijnen zodra Andy ze invult)
- [x] Kaart als statische afbeelding of klik-om-te-laden (geen tracking vooraf)

## Scope

**Wel:**

- `/veelgestelde-vragen/` en `/en/faq/`: alle vragen uit Sanity als accordion, plus een CTA naar contact.
- `/contact/` en `/en/contact/`:
  - een blok met de aanvraagknop;
  - gegevens in een `<dl>`: adres (`<address>`), telefoon (`tel:`), e-mail (`mailto:`), werkgebied, bereikbaarheid en KBO, allemaal uit de bedrijfsgegevens in Sanity;
  - profielen (YouTube en sociale media, `rel="me"`);
  - de kaart.
- Helpers met tests (`src/lib/content/contact.ts`): `kaartEmbed`, `kaartLink` en `telefoonLink`.

**Niet:** het aanvraagformulier (#30, #31) en structured data `LocalBusiness` (#32).

## Keuzes

- **Kaart: klik-om-te-laden met OpenStreetMap,** alleen als de locatie in Sanity is ingevuld. We verzinnen geen coördinaten. Zonder locatie staat er alleen een link "Bekijk het adres op OpenStreetMap" (zoeken op adres). Vooraf gaat er geen enkel verzoek naar een kaartdienst (getest).
- **Ontbrekende gegevens worden weggelaten.** Bij telefoon en e-mail staat dan een eerlijke melding: "volgen binnenkort, gebruik voorlopig het aanvraagformulier". Het issue blijft open tot telefoon, e-mail en KBO zijn ingevuld.
- **Telefoonlinks** in internationaal formaat (`tel:+32…`), zodat ze ook werken voor bellers uit Nederland. "+32 (0)…" wordt correct omgezet. Een ongeldig nummer wordt als gewone tekst getoond, zonder link.
- **De kaart is een eigen component** (`KaartFacade.astro`), met een demo op de styleguide. Zo is het klikpad getest: vooraf geen verzoek, na de klik een iframe met sandbox. Zonder JavaScript blijft de knop verborgen.
