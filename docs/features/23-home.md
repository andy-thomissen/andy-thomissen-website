# #23 Home

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/23
- Epic: paginas
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.4
- Status: in uitvoering

## User story

Als bezoeker wil ik op de homepage meteen zien wie Andy is, wat hij maakt en hoe ik iets aanvraag, zodat ik snel beslis om verder te kijken.

## Acceptatiecriteria

- [x] Hero met merk en bewegingslaag
- [x] Diensten, uitgelichte projecten, nieuwste video, werkwijze in het kort, reviews (alleen als die er zijn)
- [x] CTA 'Laat iets op maat maken'
- [x] NL en EN

## Scope

**Wel:** de homepage, plus het fundament dat alle paginastories delen.

- **Content-laag** (`src/lib/content/`):
  - `inhoud()` haalt alles één keer per build op uit Sanity.
  - Een leeg type valt terug op voorbeeldinhoud (`voorbeeld-inhoud.ts`).
  - Reviews en video's krijgen nooit voorbeeldinhoud.
  - Een fout bij het ophalen laat de build falen.
- **Routes per taal** (`routes.ts`): vaste pagina's en detailpaden. Die laatste bestaan alleen als het document in die taal volledig is.
- **Kaartdata** (`weergave.ts`): `dienstKaarten` en `projectKaarten`, met beelden uit Sanity of voorbeeldbeelden.
- **Kop met hoofdmenu:** Diensten, Projecten, Video's, Over Andy en Contact, plus de taalwisselaar en de aanvraagknop. Het menu werkt op smalle schermen met de popover-API, op brede staat het in de kop.
- **Melding "in opbouw"** onder de kop zolang er voorbeeldinhoud op de site staat (`VOOR_LANCERING` in `site.ts`). Alle pagina's staan standaard op noindex tot de lancering (#42).
- **Homepage** (`components/paginas/Home.astro`, NL en EN):
  - een hero met zwevende iconen en het merk;
  - diensten;
  - drie uitgelichte projecten;
  - de nieuwste video, als die er is;
  - de werkwijze in vier stappen;
  - reviews, alleen als die er zijn;
  - een CTA.
- Teksten in `src/lib/i18n/home.ts`. De placeholder-startpagina en het component `Placeholder` zijn weg.

**Niet:** de pagina's waarnaar gelinkt wordt, die komen in de volgende stories:

- diensten (#24);
- projecten (#25);
- video's (#26);
- Over Andy en Werkwijze (#27);
- contact (#28);
- aanvraag (#30).

## Keuzes

- **Voorbeeldinhoud in plaats van lege pagina's** (keuze van de gebruiker op 2026-12-13: "tijdelijke content, later vervangen"). De voorbeeldinhoud bevat geen verzonnen feiten (geen jaartallen, aantallen of reviews). Projecten heten "Voorbeeldproject: …" en de beelden dragen het label "Voorbeeldbeeld". Bovenaan elke pagina staat dat de site in opbouw is. Echte content uit Sanity vervangt het voorbeeld per type automatisch.
- **"Werkwijze" niet in het hoofdmenu:** op 1280 px was het menu te vol en brak "Over Andy" af. De werkwijze, de FAQ en het contact staan in de voet.
- **Geen onbevestigde beweringen** (uit de review):
  - De werkwijze op de home is neutraal geformuleerd: aanvraag, ontwerp, maken, levering. Die stappen moet Andy nog bevestigen (intake #17).
  - De melding "in opbouw" zegt eerlijk dat teksten, beelden en projecten voorlopig voorbeelden zijn.
  - Weggehaald: "werkplaats in Veldwezelt" (onbekend) en "naar Nederland" (de spec zegt alleen "verder weg"). Ook procesbeloftes uit de voorbeeld-FAQ zijn eruit.
  - De opleverdata van voorbeeldprojecten worden niet getoond en komen niet in de structured data (#25 en #32).
- **Build-guard:** zet iemand `VOOR_LANCERING` op `false` terwijl er nog voorbeeldinhoud is, dan faalt de build (`controleerLancering`).
- **Menu bij kantelen:** een open menu sluit vanzelf zodra de kop breed wordt (tablet van staand naar liggend). `aria-current` staat alleen op de exacte pagina; een sectie (bijvoorbeeld een detailpagina) krijgt alleen een visuele markering.
- **Reveal-bereik `entry 0` tot `entry 10rem`** (correctie op #21): met `entry 100%` bleef een sectie die hoger is dan het scherm halfdoorzichtig terwijl men de bovenkant al las. Axe vond dat op de iPad. Er is nu een test voor.
- **Hero-iconen** staan rechts en langs de randen, weg van de tekst. Op smalle schermen blijven er drie over, in de hoeken.
- **De body is een flex-kolom** (in plaats van een grid met drie rijen), omdat er nu meer elementen tussen kop en inhoud staan: de melding en het kruimelpad.
