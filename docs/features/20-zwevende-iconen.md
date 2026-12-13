# #20 Zwevende iconen

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/20
- Epic: design
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.2
- Status: in uitvoering

## User story

Als bezoeker wil ik ambachtelijke iconen die subtiel rondzweven en op scroll reageren, zodat de site levendig en eigen voelt.

## Acceptatiecriteria

- [x] Iconen uit de eigen iconset, drift/parallax op scroll en muis
- [x] Geen CLS, geen negatieve impact op LCP/INP (gemeten)
- [x] Statisch bij reduced motion, verborgen voor screenreaders
- [x] Content blijft volledig zichtbaar zonder JavaScript

## Scope

**Wel:**

- `src/components/beweging/ZwevendeIconen.astro`: een decoratieve laag die in een ouder met `position: relative` komt te staan. De laag bevat acht iconen uit de eigen iconset, op vaste plekken langs de randen.
- Drie soorten beweging:
  - zweven met een CSS-animatie, per icoon met een eigen duur en vertraging;
  - parallax op scroll via een CSS scroll-driven animation (`view()`);
  - parallax op de muis via een klein script: alleen bij een fijne aanwijzer, gebundeld per animatieframe, met passieve listeners.
- Een demo op `/styleguide/`. Die pagina staat nu ook in Lighthouse CI.

**Niet:** de hero van de home (#23) gebruikt dit component.

## Keuzes

- **Geen layoutimpact:** de laag is absoluut gepositioneerd met `contain: strict` en `overflow: hidden`. Ze verandert de layout van de pagina niet (CLS getest in Playwright) en veroorzaakt geen horizontaal scrollen.
- **Rustig:** de iconen zijn halfdoorzichtig in de houtkleur en staan alleen langs de randen. Op smalle schermen (onder 40rem) zijn het er drie, in de hoeken, zodat ze de tekst niet raken.
- **`overflow: clip` in plaats van `hidden`:** `hidden` maakt van de laag een scrollcontainer, en dan hangt de `view()`-timeline van de parallax aan een container die nooit scrolt (gevonden in de review, nu getest).
- **Reduced motion:** alle animaties, de muisparallax en de transities staan uit. De iconen blijven stil staan.
- **Zonder JavaScript:** de iconen zweven gewoon, alleen zonder muisparallax. De inhoud hangt er niet van af.
- **Gemeten** (Lighthouse, lokaal, `/styleguide/` met de laag, mediaan van 3 runs): performance 100, LCP 1,1 s, TBT 51 ms, CLS 0. Ter vergelijking de startpagina zonder laag: LCP 0,8 s en TBT 0 ms. De styleguide is wel een veel zwaardere pagina.
