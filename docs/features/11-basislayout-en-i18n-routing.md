# #11 Basislayout en i18n-routing

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/11
- Epic: fundament
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.1
- Status: in uitvoering

## User story

Als bezoeker wil ik de site in het Nederlands of Engels kunnen bekijken, zodat ik hem in mijn taal kan lezen.

## Acceptatiecriteria

- [ ] Astro i18n: NL op `/`, EN op `/en/`, vertaalde slugs
- [ ] Taalwisselaar gaat naar de vertaalde pagina (of verbergt de link als die er niet is)
- [ ] Basislayout met `<head>`-component (meta, hreflang incl. x-default, canonical), header, footer, skip-link
- [ ] 404-pagina per taal
- [ ] UI-teksten in vertaalbestanden (Claude vertaalt mee, Andy leest na)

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
