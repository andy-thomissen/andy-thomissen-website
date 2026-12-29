# #106 Vindbaarheid: titels, dienstteksten en vragen

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/106
- Epic: seo
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, secties 5.7 en 5.8
- Status: afgerond

## User story

Als bezoeker wil ik Atelier Thomissen vinden als ik zoek op schrijnwerker, meubelmaker of een verwante term, in Google of via een AI-assistent.

## Acceptatiecriteria

- [x] Paginatitels en beschrijvingen bevatten de zoektermen uit `docs/seo/contentplan.md` (NL en EN)
- [x] Elke dienst heeft een eigen, inhoudelijke tekst zonder verzonnen feiten
- [x] Veelgestelde vragen geven een direct antwoord dat een AI-assistent kan citeren
- [x] De gegevens voor zoekmachines beschrijven het bedrijf en het vakgebied

## Scope

**Wel:** titels, beschrijvingen, teksten van de vijf diensten, vier extra vragen, structured data.

**Niet:**

- de lancering: de site blijft op noindex tot er echte projecten en foto's zijn (#42, keuze van de gebruiker op 2026-12-29);
- telefoon, e-mail en ondernemingsnummer op de site (keuze van de gebruiker op 2026-12-29: nog niet);
- de bewaartermijn in de privacyverklaring (#35, wordt eerst nagelezen);
- buitenschrijnwerk en restauratie als dienst (Andy bevestigt eerst, #17);
- aanmelden bij Google en Bing (#41).

## Keuzes

- **De teksten blijven voorlopige inhoud** (`voorbeeld-` in de code) tot Andy ze heeft nagelezen en ze in Sanity staan. Tot dan komen ze niet in `llms.txt` en niet als dienst of FAQ in de structured data, en de lanceringspoort blijft dicht.
- **Zoektitel los van de zichtbare titel:** `seoTitel` is langer en bevat de zoekterm; de kop, het menu en het kruimelpad blijven kort.
- **"Schrijnwerker" en "meubelmaker" naast elkaar,** omdat men in Vlaanderen en Nederland anders zoekt.
- **Lengtes** (titel hooguit 60 tekens, beschrijving 70 tot 160) zijn een vuistregel en worden getest.
