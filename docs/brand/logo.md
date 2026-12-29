# Logo: Atelier Thomissen

**Logo sinds 2026-12-29 (#98): de houtschaaf.** Een houtschaaf in een donkergroene cirkel met twee gouden ringen, uit het visitekaartje en het gevelbord van Andy. Het vervangt de AT-zwaluwstaart (#7).

- **Bron:** `scripts/brand/schaaf.png`, de vrijgezette schaaf (444 x 328 px, transparant). De cirkel, de ringen en de eenkleurige versie zijn vector en staan in `scripts/brand/merk-svg.mjs`.
- **Alles genereren:** `pnpm brand:genereer` (script: `scripts/brand/genereer-logo.mjs`). Alle bestanden komen in `public/`.
- **Groot drukwerk:** de schaaf zelf is een pixelbeeld. Voor een gevelbord of belettering is het originele ontwerpbestand in hoge resolutie nodig.

## Bestanden

| Bestand                                                                                                               | Gebruik                                                                        |
| --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `brand/logo/logo-horizontaal.svg`                                                                                     | Standaardlogo op lichte achtergrond (header, documenten)                       |
| `brand/logo/logo-horizontaal-licht.svg`                                                                               | Op donkere achtergrond (footer, video-overlays)                                |
| `brand/logo/logo-gestapeld.svg`                                                                                       | Vierkante of smalle plekken (social, drukwerk)                                 |
| `brand/logo/beeldmerk.svg`                                                                                            | Beeldmerk in kleur                                                             |
| `brand/logo/beeldmerk-1024.png`                                                                                       | Beeldmerk in kleur, transparant, voor programma's zonder SVG                   |
| `brand/logo/beeldmerk-132.webp`, `beeldmerk-640.webp`                                                                 | Voor de website zelf (kop en homepage)                                         |
| `brand/logo/beeldmerk-mono-donker.svg`                                                                                | Eén kleur, op licht (stempel, gravure, fax-proof)                              |
| `brand/logo/beeldmerk-mono-licht.svg`                                                                                 | Eén kleur, op donker                                                           |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`, `icon-maskable-512.png`, `site.webmanifest` | Browser- en app-iconen                                                         |
| `brand/youtube/profiel-800.png`                                                                                       | YouTube-profielfoto (wordt rond bijgesneden)                                   |
| `brand/youtube/banner-2560x1440.png`                                                                                  | YouTube-kanaalbanner. Merk en naam staan binnen de veilige zone van 1546 x 423 |

## Kleuren (voorlopig, definitief in #8)

| Naam            | OKLCH                  | Hex       |
| --------------- | ---------------------- | --------- |
| Antraciet       | `oklch(0.24 0.01 60)`  | `#231e1b` |
| Hout            | `oklch(0.6 0.1 62)`    | `#ab723c` |
| Groen (embleem) |                        | `#03200b` |
| Goud (ringen)   |                        | `#e29a10` |
| Crème           | `oklch(0.96 0.015 80)` | `#f7f1e7` |

## Typografie in het woordmerk

- **Naam:** Fraunces 500 (SIL Open Font License), omgezet naar paden.
- **Ondertitel:** Inter 500 in hoofdletters, spatiëring 0,2 em, omgezet naar paden.

## Regels

- **Vrije ruimte:** rond het logo minimaal een kwart van de cirkel vrijlaten.
- **Minimale grootte:** het beeldmerk niet kleiner dan 16 px. Het horizontale logo niet smaller dan 140 px.
- **Niet doen:**
  - het merk vervormen, draaien of de schaaf zonder de cirkel gebruiken;
  - andere kleuren dan hierboven;
  - extra schaduwen of effecten.
- **Merkcheck:** laat vóór drukwerk, belettering of een merkregistratie een merkcheck doen bij het BOIP (Benelux-Bureau voor de Intellectuele Eigendom). Het logo en de naam zijn niet juridisch getoetst.
