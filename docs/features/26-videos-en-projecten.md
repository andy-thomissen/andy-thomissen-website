# #26 Video's en projecten koppelen

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/26
- Epic: youtube
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.6
- Status: in uitvoering

## User story

Als bezoeker wil ik de video's van Andy op de site zien, en vanuit een video naar het project (en terug), zodat ik het maakproces en het resultaat samen zie.

## Acceptatiecriteria

- [x] Video-overzichtspagina
- [x] Koppeling video ↔ project in beide richtingen
- [x] Abonneer-CTA naar het kanaal

## Scope

**Wel:**

- `/videos/` en `/en/videos/`. Per video:
  - de facade (#22), met de foto van het gekoppelde project als poster;
  - titel en beschrijving;
  - een link naar het project.
- De koppeling in beide richtingen:
  - van video naar project via de link op deze pagina, en via het veld `project.video` in Sanity (de query zoekt het project dat naar de video verwijst);
  - van project naar video: de projectpagina toont de video (#25).
- Een abonneer-CTA naar het YouTube-kanaal uit de bedrijfsgegevens.
- Helper `videoItems` met unit-tests, en e2e-tests.

## Keuzes

- **Geen voorbeeldvideo's:** een verzonnen YouTube-link zou naar andermans video wijzen. Zolang er geen video's zijn, toont de pagina "Binnenkort verschijnen hier de eerste video's".
- **De abonneer-CTA verschijnt pas als het kanaal is ingevuld** bij de bedrijfsgegevens in Sanity. Zo is er geen dode of geraden link.
- **Het menu-item "Video's" blijft staan**, ook als de pagina nog leeg is: het YouTube-kanaal is een belangrijk onderdeel van het merk.
