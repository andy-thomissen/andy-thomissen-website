# #12 Technische SEO-basis: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Goal:** Sitemaps per taal, robots.txt, OG/Twitter met gegenereerde afbeeldingen en breadcrumbs.

**Architecture:** Pure functies in `src/lib/seo/` (getest met Vitest), aangeroepen door een Astro-integratie in `astro:build:done` (Node). Meta en breadcrumbs in Astro-componenten.

**Spec:** `docs/features/12-technische-seo-basis.md`

## Global Constraints

- Absolute URL's via `SITE_URL`.
- Geen noindex-pagina's in sitemaps.
- NL-teksten in de u-vorm.
- Alleen tokens. WCAG 2.2 AA.

## Review Focus

1. Een noindex-pagina die toch in een sitemap belandt.
2. XML-escaping van URL's (`&` en dergelijke) in sitemap en JSON-LD.
3. Een OG-afbeeldingspad dat niet bestaat (404 voor crawlers).
4. Een lange titel die buiten de OG-afbeelding loopt: woordafbreking over maximaal 3 regels, daarna afkappen.
5. De zichtbaarheid en het toetsenbordgebruik van de breadcrumbs op 320 px.

### Task 1: `src/lib/seo/html.ts` (TDD)

- **`leesPagina(html): { noindex, canonical?, titel, taal, alternatieven: {hreflang, href}[], ogTitel? }`**
- **Tests:**
  - noindex herkennen;
  - canonical en alternatieven uitlezen;
  - x-default negeren.

### Task 2: `src/lib/seo/sitemap.ts` (TDD)

- **`sitemapXml(paginas)`** voor één taal, met `xhtml:link`-alternatieven.
- **`sitemapIndexXml(urls)`.**
- **Tests:**
  - XML-escaping;
  - een lege urlset is geldig;
  - de alternatieven staan erin.

### Task 3: `src/lib/seo/og.ts` (TDD)

- **`ogPad(pad)`:** `/` wordt `/og/index.png`, `/en/` wordt `/og/en/index.png`.
- **`titelRegels(titel, maxTekens, maxRegels)`:** woordafbreking met afkapping door een ellips.
- **`ogSvg({titel, regels})`** met tekst als paden. Het renderen gebeurt in de integratie.

### Task 4: Integratie `integraties/seo.mjs`

Leest alle `*.html` in de output (behalve 404's) en schrijft de sitemaps en de OG-PNG's.

### Task 5: `robots.txt`, meta, Kruimelpad en e2e-tests

- `src/pages/robots.txt.ts`.
- OG- en Twitter-meta in `Basis`, met de prop `kruimels`.
- `Kruimelpad.astro` met JSON-LD.
- **E2e-tests:**
  - de inhoud van `robots.txt`;
  - de sitemap-index;
  - `og:image` geeft 200 en is 1200 × 630;
  - de breadcrumbs op `/brand/iconen/`.
