# Bedrijfsgegevens overal gelijk houden (checklist voor Andy)

Zoekmachines en AI-assistenten halen de gegevens van een bedrijf van verschillende plekken. Volgens gangbaar SEO- en GEO-advies helpt het als die overal hetzelfde zijn: dan is er geen twijfel welk bedrijf bedoeld wordt. Dit heet NAP: naam, adres en telefoon.

## Altijd exact zo schrijven

| Gegeven            | Schrijfwijze                                                              |
| ------------------ | ------------------------------------------------------------------------- |
| Naam               | Atelier Thomissen                                                         |
| Omschrijving       | Schrijnwerk & maatmeubelen                                                |
| Adres              | Kiezelweg 216, 3620 Veldwezelt (Lanaken), België                          |
| Telefoon           | nog in te vullen, steeds in dezelfde vorm (bijvoorbeeld +32 4xx xx xx xx) |
| E-mail             | nog in te vullen                                                          |
| Ondernemingsnummer | nog in te vullen (KBO), formaat 0123.456.789                              |
| Website            | atelierthomissen.be (na #40)                                              |

De website haalt deze gegevens uit de Studio (Bedrijfsgegevens). Verander ze daar, dan verandert de site mee bij de volgende publicatie: de voet, de contactpagina, het colofon, de structured data en `llms.txt`. Uitzondering: de voet op de formulierpagina gebruikt het adres dat in de code staat (`voorbeeld-inhoud.ts`); dat moet bij een verhuizing ook aangepast worden.

## Op deze plekken dezelfde gegevens gebruiken

- [ ] **Google Bedrijfsprofiel** (business.google.com): naam, adres, telefoon, website, een passende categorie uit de keuzelijst van Google (bijvoorbeeld "Schrijnwerker" of "Meubelmaker"), en openingstijden of "op afspraak". Voeg echte foto's van het werk toe. (Aanmelden: #41)
- [ ] **YouTube-kanaal:** de kanaalnaam, de link naar de website in "Over", en hetzelfde adres en dezelfde gemeente in de beschrijving.
- [ ] **Instagram en Facebook** (als die er zijn): dezelfde naam, de link naar de website en dezelfde plaats.
- [ ] **KBO (Kruispuntbank van Ondernemingen):** de naam en het adres van de vestiging zoals hierboven.
- [ ] **Bing Places** (bingplaces.com): het Google-profiel kan geïmporteerd worden. Bing is een belangrijke bron voor sommige AI-zoekfuncties. (#41)
- [ ] **Andere vermeldingen** (Gouden Gids, de gemeente, verenigingen): dezelfde schrijfwijze.

## Na een wijziging

1. Eerst de Studio (Bedrijfsgegevens) bijwerken en publiceren.
2. Daarna alle plekken hierboven nalopen.
3. Profielen die erbij komen (YouTube, Instagram, Google), ook in de Studio toevoegen bij "Andere profielen". Dan verwijst de site ernaar (`sameAs`) en weten zoekmachines dat ze bij hetzelfde bedrijf horen.
