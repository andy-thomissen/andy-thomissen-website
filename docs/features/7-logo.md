# #7 Logo

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/7
- Epic: merk
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 6 (Epic 0); merk: `docs/brand/merk.md`
- Status: afgerond (logo vervangen in #98)

## User story

Als Andy wil ik een sterk, modern logo met een ambachtelijke hint, zodat mijn bedrijf er vanaf dag één professioneel uitziet.

## Acceptatiecriteria

- [x] 3 concepten (plus een vierde combinatieconcept) als SVG op een moodpagina (`/brand/logo-concepten/`, noindex)
- [x] Na keuze (concept 4): definitief logo in varianten (horizontaal, gestapeld, beeldmerk los, monochroom licht/donker)
- [x] Favicon en app-icons, YouTube-profielfoto en -banner
- [x] Leesbaar op 16 px en groot (getoond per concept)
- [x] Advies vastgelegd: merkcheck (BOIP) vóór drukwerk/belettering (`docs/brand/logo.md`)

## Scope

**Wel:**

- beeldmerken als Astro-componenten in `src/components/brand/`;
- de conceptpagina;
- na keuze: de varianten als SVG/PNG-bestanden in `public/brand/` en de favicons.

**Niet:**

- definitieve kleuren en typografie voor de site (#8). Het woordmerk zelf is definitief: Fraunces en Inter, omgezet naar paden;
- brandguide (#10).

## Concepten

1. **Zwaluwstaartverbinding:** twee delen hout die in elkaar haken, eenkleurig of tweekleurig (antraciet en hout).
2. **Schaafkrul:** een plank die opkrult, als één lijn. Kan geanimeerd worden.
3. **AT-brandmerk:** een monogram in een brandijzerkader.
4. **AT-zwaluwstaart** (op verzoek van de gebruiker): de A als pen en de T als staart van een zwaluwstaartverbinding, met in elkaar grijpende schuine kanten. Tweekleurig of met kader als brandmerk.

## Keuzes

- **Beeldmerken als componenten met `currentColor`,** zodat ze in elke kleur en grootte werken en later bruikbaar zijn als zwevende iconen of animatie.
- **Een eerste versie van concept 1** (de A als zwaluwstaart-pen) is na visuele controle vervangen. De zwaluwstaart was daarin niet herkenbaar.
- **Keuze: concept 4 (AT-zwaluwstaart),** gekozen door de gebruiker op 2026-12-12.
- **Woordmerk** in Fraunces 500 met de ondertitel in Inter 500, met opentype.js omgezet naar paden. #8 bouwt de typografie hierop verder.
- **Alle logobestanden worden gegenereerd** met `pnpm brand:genereer`, zodat varianten altijd consistent zijn. De kleuren staan als hex in de bestanden, omdat librsvg (sharp) en oudere tools geen OKLCH kennen.
- **Het Apple-icoon is vierkant en volledig dekkend.** iOS maskeert zelf en kleurt transparante hoeken anders zwart.
- **Inter-kerning:** opentype.js volgt de GPOS-extensielookups van Inter niet, waardoor de ondertitel geen kerning krijgt. Met 0,2 em spatiëring in hoofdletters is het effect verwaarloosbaar. Dit is geaccepteerd.
