# #39 Kanaal-kruisbestuiving

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/39
- Epic: youtube
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`
- Status: in uitvoering

## User story

Als Andy wil ik dat mijn YouTube-kanaal en mijn site elkaar versterken, zodat kijkers klant worden en andersom.

## Acceptatiecriteria

- [x] Checklist voor YouTube-beschrijvingen (link projectpagina, aanvraaglink): `docs/content/youtube.md`
- [x] Kanaal in `sameAs` (al gebouwd in #32, uit Bedrijfsgegevens)
- [x] Abonneer-CTA op relevante pagina's

## Scope

**Wel:**

- De pagina Video's had al een abonneerblok (#26).
- Nieuw: de link "Abonneer u op het YouTube-kanaal" onder de video op de home en op projectpagina's met een video.
- Alle abonneerlinks verschijnen alleen als het kanaal in de Studio staat, en dezelfde controle (`kanaalLink`, getest) laat alleen een youtube.com-adres toe.
- `docs/content/youtube.md`: een checklist voor de kanaalinfo en elke nieuwe video, met een sjabloon voor de beschrijving.
- E2e: zonder kanaal geen abonneerlinks en geen lege links.

**Niet:** de YouTube-beschrijvingen zelf schrijven. Die komen van Andy.

## Keuzes

- **Een tekstlink in plaats van een extra blok** onder elke video: rustiger, en de video blijft het belangrijkste.
- **Geen UTM-parameters** in de links vanaf YouTube: de cookieloze statistieken (#36) tonen youtube.com als verwijzer, en dat volstaat.
- **Niet e2e-getest met kanaal:** daarvoor zijn echte video's in Sanity nodig, en voorbeeldvideo's bestaan bewust niet (geen verzonnen content). De voorwaarde zelf is unit-getest. De weergave controleert men zodra Andy het kanaal en de eerste video invult.
