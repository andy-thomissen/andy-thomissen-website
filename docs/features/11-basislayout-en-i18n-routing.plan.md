# #11 Basislayout en i18n-routing: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Tweetalige basislayout (NL en EN) met correcte SEO-head, taalwisselaar, skip-link en 404 per taal.

**Architecture:** Astro i18n (NL zonder prefix, EN onder `/en/`). Pagina's leveren hun alternatieven aan `Basis.astro`, dat de head, header en footer rendert. UI-teksten komen uit een getypeerd object.

**Tech Stack:** Astro 7 i18n, TypeScript, Vitest, Playwright.

**Spec:** `docs/features/11-basislayout-en-i18n-routing.md`

## Global Constraints

- NL-teksten in de u-vorm. EN-teksten door Claude vertaald.
- Alleen design tokens, geen losse waarden. WCAG 2.2 AA. Responsief.
- Nieuwe pagina's in `tests/e2e/paginas.ts`.

## Review Focus

1. Een pagina zonder EN-vertaling: geen EN-hreflang en geen wisselaarlink (geen dode link).
2. Absolute canonical- en hreflang-URL's met afsluitende slash, gelijk aan de echte URL.
3. 404's geven status 404 én de juiste taal, ook op workerd.
4. De skip-link is zichtbaar bij focus en springt naar `main#inhoud`.
5. De header breekt niet op 320 px.

---

### Task 1: i18n-kern (TDD)

**Files:** `src/lib/i18n/talen.ts`, `src/lib/i18n/teksten.ts`, `src/lib/i18n/alternatieven.ts`, met tests ernaast.

- **`talen.ts`:** `TALEN = ['nl','en'] as const`, `type Taal`, `STANDAARDTAAL = 'nl'`, `HTML_LANG: Record<Taal,string>` (`nl-BE`, `en`).
- **`teksten.ts`:** `TEKSTEN: Record<Taal, UiTeksten>` en `t(taal)`. Test: beide talen hebben dezelfde sleutels en geen lege strings.
- **`alternatieven.ts`:** `type Alternatieven = Partial<Record<Taal,string>>` en `hreflangLinks(alt, site): {hreflang, href}[]`, inclusief x-default naar NL als die bestaat. Daarnaast `absoluteUrl(pad, site)`.
- **Tests:**
  - een ontbrekende EN-versie geeft geen `en`-link;
  - x-default verwijst naar NL;
  - URL's zijn absoluut.

### Task 2: Layout en componenten

**Files:** `src/layouts/Basis.astro`, `src/components/basis/Kop.astro`, `Voet.astro`, `Taalwisselaar.astro`, `SkipLink`-markup in Basis.

- **Props van `Basis`:** `taal`, `titel?`, `beschrijving`, `alternatieven`, `noindex?`.
- **Head:** charset, viewport, `<Stijlen/>`, title, description, canonical, hreflang, robots, iconen en manifest.

### Task 3: Pagina's, 404 en config

**Files:** `astro.config.mjs` (`site`, `i18n`), `cloudflare.config.ts` (`assets.notFoundHandling`), `src/pages/index.astro`, `src/pages/en/index.astro`, `src/pages/404.astro`, `src/pages/en/404.astro`, en de brandpagina's op `Basis`.

### Task 4: E2e-tests

**Files:** `tests/e2e/i18n.spec.ts`, plus `paginas.ts` aangevuld.

**Tests:**

- lang-attributen;
- hreflang en canonical;
- de wisselaar op NL- en EN-pagina's, en verborgen op de brandpagina;
- de skip-link;
- 404 in NL en EN met status 404.
