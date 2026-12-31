# Design tokens

Bron: `src/styles/tokens.css`. Globale basis en lagen: `src/styles/global.css`. Fonts en stijlen laden via `src/components/basis/Stijlen.astro`, op te nemen in elke `<head>`.

## Lagen (cascade layers)

`reset → tokens → basis → componenten → hulpmiddelen`. Componentstijlen staan altijd in `@layer componenten`. De volgorde wordt inline als eerste in `<head>` gedeclareerd door `Stijlen.astro`, omdat de minifier de declaratie uit de bundel haalt. Neem `<Stijlen />` daarom direct na de meta-tags op. `tests/e2e/css-lagen.spec.ts` bewaakt dit.

## Kleur

Gebruik in componenten **alleen semantische tokens** (`--kleur-*`), nooit het basispalet (`--palet-*`).

| Token                                                           | Gebruik                                                                                        |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `--kleur-achtergrond` / `--kleur-vlak` / `--kleur-vlak-subtiel` | Paginagrond (crème), kaarten (papier), zachte vlakken (zand)                                   |
| `--kleur-tekst` / `--kleur-tekst-zacht`                         | Hoofdtekst (antraciet) / secundaire tekst (grafiet)                                            |
| `--kleur-merk`                                                  | Houtkleur voor grafische elementen en grote tekst. **Niet voor kleine tekst** (contrast 3,7:1) |
| `--kleur-link`                                                  | Links (donker hout, 6,4:1)                                                                     |
| `--kleur-knop` / `--kleur-knop-tekst`                           | Primaire knop                                                                                  |
| `--kleur-accent` / `--kleur-focus`                              | Modern accent (bosgroen) en focusring                                                          |
| `--kleur-rand` / `--kleur-rand-sterk`                           | Decoratieve lijnen / UI-randen (≥ 3:1)                                                         |
| `--kleur-fout` / `--kleur-succes`                               | Formulierfeedback                                                                              |
| `--kleur-donker-*`                                              | Donkere secties. Zet de klasse `.donker` op een sectie, dan wisselen de semantische tokens mee |

**Woudgroen en goud:** donkere secties gebruiken het groen en goud uit het logo. Buiten een donkere sectie zijn dat `--kleur-diep` (vlak) en `--kleur-op-diep` (accent daarop). `--kleur-plank` is de houten rand met zwaluwstaarten, `--kleur-water` het water op de kaart.

**Donkere secties:** zet de klasse `.donker` op een sectie (gedefinieerd in `tokens.css`). Dan wisselen **alle** semantische tokens mee: vlakken, tekst, links, knoppen, accent, focus, randen en feedbackkleuren.

Alle tekst- en UI-combinaties worden voor licht én donker getest op WCAG 2.2 AA (`tests/unit/tokens.test.ts`, met `src/lib/kleur.ts`). Een nieuwe combinatie voeg je toe aan die test.

## Typografie

- **Display:** Fraunces (variabel, 100–900), voor koppen en het woordmerk.
- **Tekst:** Inter (variabel, 100–900), voor lopende tekst en UI.
- **Hosting:** zelf gehost via de Astro Fonts-API (`astro.config.mjs`), met preload en automatisch berekende fallback-fonts tegen layoutverschuiving.
- **Schaal:** `--tekst-xs` t/m `--tekst-5xl`, vloeiend tussen 360 px (verhouding 1,2) en 1280 px (verhouding 1,27).
- **Lettervorm:** koppen met `text-wrap: balance`, lopende tekst met `text-wrap: pretty`, maximaal 70 tekens per regel, en `hyphens: auto` voor lange Nederlandse woorden op kleine schermen.

## Ruimte, vorm, beweging en layout

- **Ruimte:** `--ruimte-3xs` t/m `--ruimte-3xl`, vloeiend.
- **Kantlijn:** `--kantlijn` (16–48 px).
- **Breedtes:** `--inhoud-smal` (42rem, lopende tekst), `--inhoud-breed` (76rem) en `--inhoud-vol` (90rem).
- **Vorm:** `--radius-s/m/l/rond`, `--schaduw-s/m/l` (warm getint).
- **Beweging:** `--duur-snel/normaal/traag` en `--easing-uit/in-uit/veer`. Bij `prefers-reduced-motion` worden de duren 0.
- **Aanraakdoelen:** `--doel-min` (44 px).

## Responsief

- Mobile-first bouwen. Componenten reageren op hun container (container queries), pagina-layouts op de viewport.
- Getest op desktop, Android (Pixel 7), iPhone 14 (WebKit) en iPad Mini (WebKit). Daarnaast een test die horizontaal scrollen controleert op 320, 768 en 1280 px (`tests/e2e/responsief.spec.ts`). Nieuwe pagina's voeg je toe aan `tests/e2e/paginas.ts`.
