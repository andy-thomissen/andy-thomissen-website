# YouTube en de website laten samenwerken (checklist voor Andy)

> Voorlopig niet van toepassing: video's en YouTube staan uit (#99).

Het kanaal en de website versterken elkaar: kijkers worden klant via de site, en bezoekers van de site worden abonnee. Dat lukt het best als ze consequent naar elkaar verwijzen.

## Eenmalig

- [ ] **Kanaal in de Studio:** vul bij **Bedrijfsgegevens** het veld voor het YouTube-kanaal in (de link naar het kanaal, bijvoorbeeld `https://www.youtube.com/@...`). Dan:
  - verschijnt op de pagina Video's een blok "Volg Atelier Thomissen op YouTube";
  - staat onder de video op de home en op projectpagina's de link "Abonneer u op het YouTube-kanaal";
  - weten Google en AI-assistenten dat het kanaal en de website bij hetzelfde bedrijf horen (`sameAs` in de structured data).
- [ ] **Kanaal-info op YouTube** (in YouTube Studio bij het aanpassen van het kanaal, onderdeel basisinfo; de menunamen kunnen verschillen):
  - naam: Atelier Thomissen;
  - beschrijving: wie u bent, wat u maakt en waar (Veldwezelt, Lanaken), met dezelfde schrijfwijze als op de site (zie [entiteit.md](entiteit.md));
  - links: de website, en de aanvraagpagina als "Iets op maat laten maken".

## Bij elke nieuwe video

- [ ] **Eerste regels van de beschrijving:** één zin over wat u maakt, en dan de link naar de projectpagina. Die regels ziet men zonder op "meer" te klikken.
- [ ] **Link naar het project:** `https://atelierthomissen.be/projecten/<webadres>/`.
- [ ] **Link naar de aanvraag:** "Zelf iets op maat laten maken? https://atelierthomissen.be/aanvraag/".
- [ ] **Plaats en hout noemen:** "eiken", "notenhout", "Lanaken". Dat helpt mensen die zo zoeken.
- [ ] **In de Studio:** maak de video aan en koppel hem aan het project (de uitleg staat in de Git-geschiedenis van `docs/handleiding-cms.md`). Dan staat de video op de projectpagina, met de link naar het kanaal eronder.
- [ ] **Vastgezette reactie** (optioneel): dezelfde link naar het project.

## Voorbeeld van een beschrijving

```text
[Eén zin over het project: wat, welk hout, waar gemaakt.]

Foto's en het verhaal van dit project: https://atelierthomissen.be/projecten/<webadres>/
Zelf iets op maat laten maken? https://atelierthomissen.be/aanvraag/

[de rest van de beschrijving]
```

Dit is een sjabloon: vervang de tekst tussen haken en het voorbeeld door het echte project.

## Meten

Zodra de statistieken van Cloudflare aanstaan (#36), zouden kijkers die via YouTube komen bij de verwijzende websites als "youtube.com" moeten verschijnen. Bezoek vanuit de YouTube-app komt soms zonder verwijzer binnen en telt dan als direct bezoek.
