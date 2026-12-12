# #11 Basislayout en i18n-routing

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/11
- Epic: fundament
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.1
- Status: in uitvoering

## User story

Als bezoeker wil ik de site in het Nederlands of Engels kunnen bekijken, zodat ik hem in mijn taal kan lezen.

## Acceptatiecriteria

- [x] Astro i18n: NL op `/`, EN op `/en/`, vertaalde slugs
- [x] Taalwisselaar gaat naar de vertaalde pagina (of verbergt de link als die er niet is)
- [x] Basislayout met `<head>`-component (meta, hreflang incl. x-default, canonical), header, footer, skip-link
- [x] 404-pagina per taal
- [x] UI-teksten in vertaalbestanden (Claude vertaalt mee, Andy leest na)

## Scope

**Wel:**

- `astro.config.mjs`: `site` en `i18n`;
- `src/lib/i18n/` (talen, UI-teksten, paden en alternatieven);
- `src/layouts/Basis.astro` met `Kop.astro`, `Voet.astro` en `Taalwisselaar.astro`;
- placeholders voor de homepagina in NL en EN;
- 404 in NL en EN;
- de brandpagina's op de layout.

**Niet:**

- navigatie-items naar pagina's die nog niet bestaan (#23 en verder);
- Open Graph, sitemap en breadcrumbs (#12);
- CMS-gestuurde slugs (#15).

## Keuzes

- **Site-URL:** voorlopig `https://andy-thomissen-website.andy-thomissen.workers.dev`, als `site` in `astro.config.mjs`. Bij #40 wordt dat het eigen domein. Canonical- en hreflang-URL's zijn absoluut.
- **Vertaalde slugs:** elke pagina geeft haar alternatieven (`{ nl: '/…', en: '/en/…' }`) expliciet door aan de layout. Straks komen die uit het CMS (#15). Ontbreekt een taal, dan verbergt de taalwisselaar de link en komt er geen hreflang voor die taal.
- **x-default** wijst naar de Nederlandse versie.
- **UI-teksten** in `src/lib/i18n/teksten.ts` als getypeerd object: de Engelse set moet exact dezelfde sleutels hebben (TypeScript plus een test). Engels door Claude vertaald, met een notitie dat Andy naleest.
- **404:** `404.astro` (NL) en `en/404.astro` (EN). Cloudflare levert via `assets.notFoundHandling: '404-page'` de dichtstbijzijnde 404 met status 404.
- **Header:** logo naar de homepagina van de huidige taal plus de taalwisselaar. **Footer:** naam, ondertitel en adres (Kiezelweg 116, 3620 Veldwezelt). Het KBO-nummer volgt zodra het bekend is (#35); het wordt niet verzonnen.
- **Skip-link** "Naar de inhoud" / "Skip to content" als eerste focusbaar element.
- **hreflang ook op noindex-pagina's.** Zoekmachines negeren het daar, en bij de lancering hoeft er niets te veranderen.
- **EN-404:** Astro bouwt `en/404/index.html`. De integratie `integraties/taal-404.mjs` verplaatst die na de build naar `en/404.html`, zodat Cloudflare hem vindt.
- **`body` als grid met `minmax(0, 1fr)`,** zodat brede inhoud de pagina nooit breder maakt (gevonden door de breedtetest op 320 px).
- **Header op heel smalle schermen (< 22rem):** alleen het beeldmerk. De naam staat in het `aria-label` van de link.
- **De brandpagina's gebruiken nu ook `Basis`.**
- **Review verwerkt:**
  - 404-pagina's (`foutpagina`) hebben geen canonical en geen hreflang, omdat `/404/` met status 200 antwoordt;
  - de 404-pagina's draaien mee in de toegankelijkheids- en breedtetests;
  - de skip-link verschijnt ook bij gewone focus;
  - de landnaam staat in de vertaalbestanden;
  - één gedeelde `SITE_URL` in `src/lib/site.ts`, gebruikt door de config en de tests.
- **Let op:** de Engelse 404 werkt alleen in een productiebuild (de build-hook). In `pnpm dev` krijgt `/en/x` de Nederlandse 404.
