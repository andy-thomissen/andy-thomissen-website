# #8 Kleur, typografie en design tokens

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/8
- Epic: merk
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.2; merk: `docs/brand/merk.md`, `docs/brand/logo.md`
- Status: in uitvoering

## User story

Als ontwikkelaar wil ik vastgelegde design tokens, zodat de hele site consistent is en het merk makkelijk aan te passen blijft.

## Acceptatiecriteria

- [x] Kleurpalet in OKLCH (houttinten + modern contrastaccent), getest op WCAG AA-contrast
- [x] Display- en tekstfont, zelf gehost, met weblicentie; fluid type scale met `clamp()`
- [x] Spacing, radii, schaduwen en motion-tokens (duur, easing)
- [x] CSS custom properties in `src/styles/tokens.css` met documentatie
- [x] Extra (verzoek van de gebruiker): weergave op mobiel, tablet en desktop geborgd in tests en regels

## Scope

**Wel:**

- `tokens.css`, `global.css` (lagen, reset, basistypografie) en `Stijlen.astro`;
- fonts via de Astro Fonts-API;
- `src/lib/kleur.ts` en de contrasttests;
- Playwright-projecten voor desktop, Android, iPhone en iPad, plus de overflowtest;
- de placeholder opgemaakt met de tokens;
- `docs/design/tokens.md`.

**Niet:**

- componenten (#18);
- basislayout en i18n (#11);
- bewegingslaag (#19–#21);
- iconset (#9).

## Keuzes

- **Fonts:** Fraunces (display) en Inter (tekst), beide OFL en variabel. Alleen de gewichtsas en de Latijnse subset (37 KB en 48 KB), zelf gehost via de Astro Fonts-API met preload en automatische fallback-metrics.
- **Kleur:** semantische tokens bovenop een basispalet. Hout (`--kleur-merk`) haalt 3,7:1 op crème en is dus niet bruikbaar voor kleine tekst. Links gebruiken donker hout (6,4:1). Het moderne accent is bosgroen, ook voor de focusring.
- **Geen donkere modus voor de hele site.** Wel donkere secties via de klasse `.donker`, omdat dark mode niet gevraagd is en scope toevoegt.
- **Typeschaal:** vloeiend van 360 tot 1280 px, met verhouding 1,2 op mobiel en 1,27 op desktop.
- **Testen op apparaten:** WebKit voor iPhone en iPad, omdat Safari daar de enige engine is. De overflowtest draait alleen op desktop-chromium, omdat hij zelf de breedtes 320, 768 en 1280 instelt.
- **Review verwerkt:**
  - de laagvolgorde staat inline als eerste in `<head>`, omdat Lightning CSS de `@layer`-declaratie uit de bundel haalt;
  - het volledige donkere thema (`.donker`) staat in `tokens.css`, met dezelfde contrasttests als licht;
  - `text-size-adjust` staat op 100% (zoomen blijft werken);
  - geen woordafbreking in links, code en invoervelden.
- **Bekend risico:** op Android bestaan de fallback-fonts met aangepaste metrics (Times New Roman en Arial) niet, dus daar kan de fontwissel een kleine verschuiving geven. Dit is geaccepteerd. Opnieuw bekijken bij echte veldgegevens (Search Console, Core Web Vitals).
