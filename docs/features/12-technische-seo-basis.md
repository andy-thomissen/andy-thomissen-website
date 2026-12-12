# #12 Technische SEO-basis

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/12
- Epic: seo
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.7
- Status: in uitvoering

## User story

Als Andy wil ik dat zoekmachines elke pagina goed begrijpen en tonen, zodat ik hoog in de zoekresultaten kom.

## Acceptatiecriteria

- [x] Unieke title/description per pagina, canonical en hreflang (geleverd in #11, `Basis.astro`)
- [x] XML-sitemaps per taal en `robots.txt`
- [x] Open Graph/Twitter cards met automatisch gegenereerde OG-afbeeldingen in de huisstijl
- [x] Breadcrumbs (zichtbaar en als data)

## Scope

**Wel:**

- `src/lib/seo/` (HTML lezen, sitemap-XML, OG-SVG);
- de integratie `integraties/seo.mjs`, die na de build de sitemaps en OG-afbeeldingen maakt;
- `robots.txt`;
- OG- en Twitter-meta in `Basis`;
- het component `Kruimelpad.astro` met JSON-LD `BreadcrumbList`.

**Niet:**

- overige structured data (#32);
- `llms.txt` en afspraken voor AI-crawlers in `robots.txt` (#33);
- Search Console (#41).

## Keuzes

- **Sitemaps uit de gebouwde HTML.** Na de build leest een integratie elke pagina. Pagina's met `noindex` worden overgeslagen; canonical en hreflang komen uit de HTML zelf. Zo is er één bron van waarheid en kan een noindex-pagina nooit in de sitemap belanden. Uitvoer: `sitemap-nl.xml`, `sitemap-en.xml` (per taal, met `xhtml:link`-alternatieven) en `sitemap-index.xml`.
- **Zolang de site in opbouw is, staan alle pagina's op noindex.** De sitemaps zijn dan dus leeg, en dat is correct. De opbouw wordt bewezen met unittests op voorbeeld-HTML.
- **OG-afbeeldingen (1200 × 630)** worden per pagina gegenereerd met sharp en opentype.js:
  - antraciet met een houtnerf, het beeldmerk, de paginatitel in Fraunces en de sitenaam;
  - pad: `/og/<pad>index.png` (`/og/index.png` voor de homepagina).

  Bewust na de build in Node, omdat prerendering op workerd draait, waar sharp niet werkt.

- **`og:locale`:** `nl_BE` of `en_GB`, plus `og:locale:alternate` voor de andere beschikbare taal.
- **`robots.txt`:**
  - alles toegestaan;
  - de sitemap-index vermeld;
  - expliciete regels voor AI-crawlers volgen in #33.
- **Breadcrumbs:**
  - zichtbaar boven de inhoud, als `nav` met `aria-label` en `aria-current="page"` op de laatste stap;
  - JSON-LD `BreadcrumbList` met absolute URL's;
  - niet op de homepagina.
- **Gedeelde merkbouwstenen** (`scripts/brand/merk-svg.mjs`) voor de logoset en de OG-afbeeldingen. Na de refactor is de logoset byte-voor-byte identiek.
- **Review verwerkt:**
  - **Veilige JSON-LD** via `src/lib/seo/jsonld.ts`: `<` en U+2028/2029 worden ge-escapet, met tests op `</script>`. De backslash wordt met `fromCharCode` opgebouwd, omdat een escape in de broncode twee keer ongemerkt werd omgezet in het teken zelf.
  - **OG-titel afgebroken op gemeten letterbreedte** (Fraunces 76 px, maximaal 1040 px), niet op aantal tekens.
  - **Een e2e-test controleert voor elke pagina** dat de OG-afbeelding bestaat.
  - **Het scheidingsteken in het kruimelpad** wordt niet voorgelezen.
