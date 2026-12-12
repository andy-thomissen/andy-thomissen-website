# #4 CI-kwaliteitspoort

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/4
- Epic: fundament
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, secties 5.7 en 5.10
- Status: in uitvoering

## User story

Als ontwikkelaar wil ik automatische controles op elke pull request, zodat kwaliteit niet afhangt van onthouden.

## Acceptatiecriteria

- [x] GitHub Actions-workflow op elke PR: build, typecheck, lint, unit tests
- [x] Playwright smoke-test en axe-toegankelijkheidscheck
- [x] Lighthouse CI met budgetten uit ontwerp 5.7
- [x] Branch protection op `main`: mergen alleen als alle checks groen zijn

## Scope

**Wel:**

- `.github/workflows/ci.yml` met twee jobs:
  - `kwaliteit`: format, lint, check, unit, build, e2e met axe;
  - `lighthouse`: Lighthouse CI.
- een axe-test (WCAG 2.2 AA-tags) in Playwright;
- `lighthouserc.json` met budgetten;
- branch protection via de GitHub API.

**Niet:** de deploy, die regelt Cloudflare Workers Builds (#3).

## Keuzes

- **Lighthouse-budget**, mobiel (standaardinstelling van Lighthouse):
  - score ≥ 0,95 voor performance, accessibility, best-practices en seo;
  - LCP < 2500 ms;
  - CLS < 0,1;
  - TBT < 200 ms. TBT is de labvervanger van INP, dat Lighthouse in een lab niet kan meten.
- **SEO-score en noindex:** de placeholder is bewust `noindex`, en daardoor scoort de SEO-categorie lager. De SEO-assertie geldt daarom als `warn` zolang de site noindex is. In #42 (launch) wordt hij `error`. Zo blijft de poort eerlijk zonder de placeholder te forceren naar indexeerbaar.
- **Lighthouse draait** tegen `pnpm preview`, dus tegen de productiebuild.
- **Axe:** de tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` en `wcag22aa`. Nul overtredingen toegestaan.
- **Branch protection:** de checks `kwaliteit` en `lighthouse` zijn verplicht en de branch moet up-to-date zijn. Geen verplichte review, omdat Claude met akkoord van de gebruiker zelf merget. Force-push op `main` is uit.
- **Action-versies:** de actuele majors (checkout v7, setup-node v7, pnpm/action-setup v6).
