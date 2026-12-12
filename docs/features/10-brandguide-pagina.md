# #10 Brandguide-pagina

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/10
- Epic: merk
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 6 (Epic 0)
- Status: in uitvoering

## User story

Als Andy wil ik één pagina met al mijn merkregels, zodat ik (of een drukker of designer) het merk later goed toepast.

## Acceptatiecriteria

- [x] Route `/brand` (noindex) met logo's, kleuren, typografie, iconen, do's en don'ts
- [x] Downloadbare logobestanden

## Scope

**Wel:**

- `/brand/` met de secties merk, logo (regels en downloads), kleur (licht en donker, met contrast), typografie, iconen en tone of voice;
- `src/lib/tokens.ts` als gedeelde tokenparser.

**Niet:** een PDF-versie van de brandguide. Die is niet gevraagd.

## Keuzes

- **Kleurstalen en contrast komen uit `tokens.css`** via `tokens.ts`, dezelfde parser als de contrasttests. De brandguide kan dus nooit afwijken van de site.
- **Logo's als `<img>` met de afmetingen uit hun viewBox,** zodat er geen layoutverschuiving is.
- **Nieuwe test `tests/e2e/html.spec.ts`:** op deze pagina viel een spatie weg tussen tekst en een `<strong>` ("deu-vorm"). Die test bewaakt dit nu op elke pagina.
- **Review verwerkt:**
  - de tokenparser volgt nu de browser (een `var()` op `:root` erft de `:root`-waarde, ook in `.donker`) en negeert `:root` binnen `@media`, beide met tests;
  - kleurstalen gebruiken `var(--token)`;
  - contrast heeft een label voor screenreaders en vlakkleuren tonen geen contrast;
  - duidelijkere downloadnamen;
  - strengere tests.
