# Iconset

Twintig eigen iconen in één lijnstijl: een raster van 24 × 24, lijn 1,5, ronde uiteinden, geen vulling, kleur `currentColor`. Overzicht: `/brand/iconen/` (noindex).

- **Bron:** `src/components/icoon/iconen.ts` (paden). Nederlandse namen staan in `src/components/icoon/namen.ts`.
- **Gebruik:** `<Icoon naam="schaaf" />` geeft een decoratief icoon (`aria-hidden`). `<Icoon naam="schaaf" label="Handschaaf" />` geeft een betekenisvol icoon (`role="img"` met naam).
- **Grootte:** de standaard is `1.5em`, zodat het icoon meeschaalt met de tekst. Geef met `grootte` een vaste maat mee als dat nodig is.
- **Kleur:** de iconen erven de tekstkleur. Gebruik `--kleur-merk` voor accenten. Op `.donker` wisselt dat automatisch.

| Groep              | Iconen                                                                |
| ------------------ | --------------------------------------------------------------------- |
| Gereedschap        | schaaf, beitel, zaag, hamer, boor, schroef, potlood, passer, lijmklem |
| Meten              | winkelhaak, duimstok, waterpas                                        |
| Hout en verbinding | zwaluwstaart, pen-en-gat, houtnerf, schaafkrul, jaarringen            |
| Werk (diensten)    | kast, tafel, trap                                                     |

Nieuwe iconen volgen dezelfde regels. De unittest (`src/components/icoon/iconen.test.ts`) controleert de naamgeving en de padsyntaxis. De e2e-test (`tests/e2e/iconen.spec.ts`) meet elk icoon in de browser (`getBBox`) en controleert dat het, inclusief lijndikte, binnen het raster van 24 × 24 valt.
