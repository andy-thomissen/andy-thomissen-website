# #18 Componentenbibliotheek

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/18
- Epic: design
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.2
- Status: in uitvoering

## User story

Als ontwikkelaar wil ik herbruikbare componenten op basis van de tokens, zodat pagina's snel en consistent te bouwen zijn.

## Acceptatiecriteria

- [ ] Knoppen, links, kaarten (project/dienst), sectieheaders, galerij met lightbox (`<dialog>`), review, FAQ-accordion (`<details>`), CTA-blok, breadcrumbs, formuliervelden
- [ ] Moderne CSS: container queries, `:has()`, cascade layers, OKLCH
- [ ] WCAG 2.2 AA
- [ ] Demopagina `/styleguide` (noindex)

## Scope

**Wel**, in `src/components/ui/`:

- `Knop`: een link of `<button>`, in de varianten primair, secundair en tekst, optioneel met een icoon.
- `Pijllink`: een tekstlink met een pijl.
- `Sectiekop`: kicker, kop (niveau instelbaar) en intro.
- `Kaart` als basis, met daarop `ProjectKaart` en `DienstKaart`. De hele kaart is klikbaar via één link op de titel, dus er is één tabstop. Met een container query wordt de kaart horizontaal als er ruimte is.
- `Galerij` met lightbox:
  - zonder JavaScript zijn de miniaturen gewone links naar het grote beeld;
  - met JavaScript opent een `<dialog>` met vorige, volgende en sluiten, pijltjestoetsen en Escape;
  - na sluiten keert de focus terug naar de miniatuur.
- `Review`: citaat met naam, plaats, bron (link) en datum (`<time>`), plus een optionele score met een tekstalternatief.
- `Faq`: een accordion met `<details name>`, waarin maar één vraag tegelijk open is.
- `CtaBlok`: een donkere sectie (`.donker`) met kop, tekst en knop.
- Formuliervelden:
  - `Veld`: tekst, e-mail, telefoon, tekstvak of keuzelijst, met label, hint en foutmelding (`aria-describedby`, `aria-invalid`) en de vermelding "(optioneel)" bij niet-verplichte velden;
  - `Keuzegroep`: een fieldset met keuzerondjes of vinkjes.
- Het kruimelpad (#11) bestaat al en komt mee in de styleguide.
- `Beeld` (#15) accepteert naast een Sanity-beeld ook vooraf berekende bronnen (`bronnen`), voor de voorbeeldbeelden.
- Voorbeeldbeelden: eenvoudige SVG's in `public/voorbeeld/`, zichtbaar gelabeld als "Voorbeeldbeeld". De gebruiker koos hiervoor (2026-12-13). Ze worden later vervangen door echte foto's.
- De demopagina `/styleguide/` (noindex, alleen NL), opgenomen in `tests/e2e/paginas.ts`.
- UI-teksten in NL en EN in `src/lib/i18n/teksten.ts`.

**Niet (hoort bij andere issues):**

- Animaties, vloeiende scroll en zwevende iconen (#19–#21).
- De video-embed (#22).
- Formulierlogica en versturen (#31).
- Structured data voor FAQ en reviews (#34).

## Keuzes

- **Eén link per kaart** (de titel), over de hele kaart uitgerekt met een pseudo-element. Zo is de kaart één tabstop met een duidelijke linknaam, en is de rest van de tekst gewoon selecteerbaar.
- **De lightbox gebruikt `<dialog>` met `showModal()`:** de browser regelt de focus-trap, Escape en de `inert`-achtergrond. Zonder JavaScript werkt alles via gewone links.
- **FAQ met `<details name="…">`** (exclusieve accordion). Browsers die `name` niet kennen, laten meerdere vragen tegelijk open. Dat is acceptabel.
- **"(optioneel)" in plaats van een sterretje** bij formuliervelden: dat is duidelijker en hoeft niet uitgelegd te worden.
- **Testen:** de structuur en toegankelijkheid per component met de Astro Container API (HTML geparsed met `node-html-parser`). Het gedrag (lightbox, accordion) en axe draaien op de styleguide in Playwright op alle vier de apparaten.
