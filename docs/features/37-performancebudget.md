# #37 Performancebudget bewaken

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/37
- Epic: snelheid
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, performancebudget
- Status: in uitvoering

## User story

Als ontwikkelaar wil ik dat de snelheid van de site bewaakt wordt, zodat animaties en content de vindbaarheid nooit ondermijnen.

## Acceptatiecriteria

- [x] Lighthouse ≥ 95 op alle categorieën (mobiel), LCP < 2,5 s, CLS < 0,1, INP < 200 ms (INP via TBT, zie keuzes)
- [x] Hard afgedwongen in CI met rapport per PR
- [x] Alle bestaande pagina's binnen budget

## Scope

**Wel:**

- `lighthouserc.cjs` vervangt `lighthouserc.json` (uit #4). De check liep daar op twee pagina's; nu op één pagina per paginatype:
  - home NL en EN;
  - diensten (overzicht en detail) en projecten (overzicht en detail);
  - video's, over Andy, werkwijze, veelgestelde vragen en contact;
  - het aanvraagformulier (on-demand);
  - een regiopagina (zodra er een gebouwd wordt);
  - de privacyverklaring.
- De detailpagina's worden uit de build gekozen. Zo blijft de lijst kloppen als de slugs veranderen met echte content.
- SEO is nu een fout in plaats van een waarschuwing. Alleen de audit `is-crawlable` wordt overgeslagen, omdat alles vóór de lancering bewust op noindex staat.
- `scripts/lighthouse/samenvatting.mjs` (getest) zet per PR een tabel met de scores per pagina in de samenvatting van de CI-run. Het volledige rapport blijft een artefact.
- De timeout van de job gaat naar 30 minuten (13 pagina's × 3 runs).

## Keuzes

- **INP is niet in een labtest te meten.** Total Blocking Time (≤ 200 ms) is de gangbare labvervanger en wordt afgedwongen. Echte INP-cijfers van bezoekers komen uit Cloudflare Web Analytics (#36), zodra dat aanstaat.
- **Mediaan van drie runs** per pagina, om ruis van de CI-machine op te vangen.
- **Bij de lancering (#42) telt `is-crawlable` vanzelf weer mee:** de config leest `VOOR_LANCERING` uit `src/lib/site.ts`. Staat die op `false`, dan wordt de audit niet meer overgeslagen.
