# #21 Pagina-overgangen en scroll-animaties

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/21
- Epic: design
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.2
- Status: in uitvoering

## User story

Als bezoeker wil ik vloeiende overgangen tussen pagina's en secties, zodat de site als één geheel voelt.

## Acceptatiecriteria

- [x] Cross-document View Transitions
- [x] Scroll-driven reveal-animaties in CSS met fallback
- [x] Respecteert reduced motion

## Scope

**Wel:**

- `@view-transition { navigation: auto; }` in `src/styles/global.css`, alleen bij `prefers-reduced-motion: no-preference`. Kop en voet krijgen een eigen `view-transition-name`, zodat ze bij een overgang blijven staan en alleen de inhoud overvloeit.
- Een utilityklasse `.onthul` in `@layer hulpmiddelen`: secties komen zacht omhoog in beeld (opacity en translate) via `animation-timeline: view()`. Gebruikt op de styleguide. De pagina's van #23 en verder krijgen hem waar het past.
- E2e-tests in `tests/e2e/overgangen.spec.ts`.

**Niet:** geen `ClientRouter` (de SPA-modus van Astro). Zie de keuzes.

## Keuzes

- **Cross-document en geen `ClientRouter`:** echte paginanavigatie blijft bestaan. Er is geen JavaScript-router, dus volledige HTML per pagina, geen gedoe met scripts die opnieuw moeten initialiseren en goede SEO. Browsers zonder ondersteuning navigeren gewoon zonder overgang.
- **Fallback van de reveal:** de beginstaat (onzichtbaar) zit alleen ín de animatie. Zonder `animation-timeline`, zonder CSS-ondersteuning of bij reduced motion is alles direct zichtbaar. Er hoeft geen inhoud op JavaScript te wachten.
- **Bereik `entry 0%` tot `cover 30%`:** een sectie is volledig zichtbaar zodra ze een stukje in beeld is. Niets blijft halfdoorzichtig midden in het scherm hangen.
