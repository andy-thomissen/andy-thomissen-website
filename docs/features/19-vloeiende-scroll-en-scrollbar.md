# #19 Vloeiende scroll en scrollbar

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/19
- Epic: design
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.2
- Status: in uitvoering

## User story

Als bezoeker wil ik een soepele, verfijnde scrollervaring, zodat de site premium aanvoelt.

## Acceptatiecriteria

- [x] Smooth scroll (Lenis of native), afweging vastgelegd in het featuredocument
- [x] Gestileerde scrollbar en/of scrollvoortgang in de huisstijl
- [x] Uit bij `prefers-reduced-motion`
- [x] Ankers, toetsenbord en screenreaders blijven werken; geen negatieve impact op INP

## Scope

**Wel:**

- Native `scroll-behavior: smooth`. Dat stond er al en valt terug op `auto` bij reduced motion.
- Een scrollbar in de huisstijl met `scrollbar-color` (houtkleur op een zandkleurige baan). De standaardbreedte blijft, zodat hij met de muis goed te pakken is.
- Een scrollvoortgangsbalk (`Scrollvoortgang.astro`) met een CSS scroll-driven animation (`animation-timeline: scroll()`). Er is geen JavaScript en de balk is decoratief (`aria-hidden`). Hij is alleen zichtbaar als de browser het ondersteunt en de bezoeker geen verminderde beweging vraagt.
- E2e-tests in `tests/e2e/scroll.spec.ts`.

**Niet:** zwevende iconen (#20) en reveal-animaties en View Transitions (#21).

## Keuzes

- **Native in plaats van Lenis** (gekozen door Claude; de gebruiker liet de keuzes over, 2026-12-13). Lenis neemt het scrollen over in JavaScript. Dat geeft extra werk op de main thread (INP) en een afwijkend gevoel op touchpads en telefoons. Ook kan het ankers, zoeken op de pagina en hulptechnologie verstoren. Native smooth scroll levert het vloeiende gevoel bij ankers zonder die risico's, en het "premium" gevoel komt uit de bewegingslaag van #20 en #21.
- **Voortgangsbalk alleen in CSS:** browsers zonder `animation-timeline` (op dit moment Safari) tonen hem niet, als progressive enhancement. Een JavaScript-terugval zou per scroll-event werk doen en is het niet waard.
