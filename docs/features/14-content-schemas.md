# #14 Content-schema's

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/14
- Epic: cms
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.3
- Status: in uitvoering

## User story

Als Andy wil ik diensten, projecten, video's, FAQ, reviews, regio's, pagina's en bedrijfsgegevens in NL en EN kunnen invullen, zodat de hele site uit het CMS komt.

## Acceptatiecriteria

- [x] Schema's volgens ontwerp 5.3, met veld-niveau vertaling NL/EN
- [x] Verplichte alt-teksten bij afbeeldingen
- [x] Validatie (verplichte velden, lengte meta-teksten)
- [x] Reviews alleen met bron en datum
- [x] Site-instellingen met adres Kiezelweg 116, 3620 Veldwezelt, KBO-nummer, socials en YouTube
- [x] Previews/thumbnails in de Studio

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
- **Reviews vragen ook om toestemming van de klant** (verplicht vinkje), naast naam, bron en datum.
- **KBO-validatie** controleert ook het modulo-97-controlegetal.
- **Schemavalidatie in de test** via de officiële `validateSchema` en `groupProblems`. Een eerdere versie las een intern veld dat niet bestond en slaagde daardoor zonder iets te controleren. Er is aangetoond dat de test een onbekend type afvangt.
- **`@sanity/icons` v4:** iconen worden per subpad geïmporteerd (`@sanity/icons/Wrench`).
- **Review verwerkt:**
  - **Bedrijfsgegevens** houden hun sjabloon, zodat het adres als beginwaarde verschijnt. Ze verdwijnen alleen uit het globale "nieuw"-menu.
  - **Een dienst heeft "kenmerkende projecten"** (ontwerp 5.3).
  - **Video en project zijn in één richting gekoppeld** (`project.video`), zodat er één bron van waarheid is.
  - **De validatieregels worden getest op de schemadefinities.** Een eerdere variant las het gecompileerde type, dat altijd een standaardregel heeft, en controleerde daardoor niets. Aangetoond met een verwijderde regel.
  - **"Engels" in plaats van "English"**, en een geldig KBO-voorbeeld in de helptekst.
- **Voor #15:** video's bewaren de invoer (een URL of ID). De site moet die normaliseren met dezelfde `youtubeId`-logica, die nu in `studio/lib/validatie.ts` staat.
