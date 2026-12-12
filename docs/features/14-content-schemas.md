# #14 Content-schema's

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/14
- Epic: cms
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.3
- Status: in uitvoering

## User story

Als Andy wil ik diensten, projecten, video's, FAQ, reviews, regio's, pagina's en bedrijfsgegevens in NL en EN kunnen invullen, zodat de hele site uit het CMS komt.

## Acceptatiecriteria

- [ ] Schema's volgens ontwerp 5.3, met veld-niveau vertaling NL/EN
- [ ] Verplichte alt-teksten bij afbeeldingen
- [ ] Validatie (verplichte velden, lengte meta-teksten)
- [ ] Reviews alleen met bron en datum
- [ ] Site-instellingen met adres Kiezelweg 116, 3620 Veldwezelt, KBO-nummer, socials en YouTube
- [ ] Previews/thumbnails in de Studio

## Scope

**Wel:**

- schema's in `studio/schemaTypes/`;
- de Studio-structuur (menu) in het Nederlands, met site-instellingen als enkelvoudig document;
- schematests (Vitest) in de Studio-workspace;
- het adres als beginwaarde in de site-instellingen.

**Niet:**

- data ophalen op de site (#15);
- content invoeren (#17).

## Keuzes

- **Vertaling per veld.** Objecttypes `tekstNlEn`, `langeTekstNlEn`, `rijkeTekstNlEn` en `slugNlEn`, met de velden `nl` en `en` naast elkaar. NL is verplicht, EN optioneel. Een Engelse pagina verschijnt pas als de vertaling er is (#15).
- **Afbeeldingen** via het type `afbeelding`: een hotspot plus `alt` (een `tekstNlEn`, waarvan NL verplicht is).
- **SEO-velden** via het type `seo`: een titel van maximaal 60 tekens en een beschrijving van maximaal 160 tekens, per taal. Het zijn waarschuwingen, geen blokkades, zodat Andy niet vastloopt.
- **Reviews:** bron (bijvoorbeeld Google, e-mail of mondeling), datum en naam zijn verplicht. Dat sluit nep-reviews niet uit, maar dwingt herleidbaarheid af.
- **Site-instellingen** als singleton (geen "nieuw"/"verwijderen"). Het adres staat als beginwaarde ingevuld. Het KBO-nummer wordt gecontroleerd op het formaat `0123.456.789` (10 cijfers, begint met 0 of 1). Het wordt niet ingevuld, want het is nog onbekend.
- **Projecten** hebben een `opAanvraag`-vlag (maatwerk op verzoek), materialen, afmetingen, een optionele plaats, een datum, een of meer diensten en een optionele video. Video's hebben een YouTube-ID, met validatie op URL of ID.
- **Geen eigen React-componenten:** alleen schema-opties (icons via `@sanity/icons` mogen wel, dat zijn componenten van Sanity zelf).
