# #2 CLAUDE.md en de featurewerkwijze

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/2
- Epic: fundament
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.10
- Status: in uitvoering

## User story

Als ontwikkelaar wil ik dat Claude Code de projectkaders en features altijd kent, zodat er nooit buiten de actieve story gewerkt wordt.

## Acceptatiecriteria

- [ ] `CLAUDE.md` met projectdoel, randvoorwaarden, techstack, commando's, werkafspraken en kwaliteitsregels (ontwerp 5.10)
- [ ] `CLAUDE.md` importeert `@docs/features/INDEX.md`; featuredocumenten worden niet allemaal standaard geladen
- [ ] `docs/features/INDEX.md` en `docs/features/_TEMPLATE.md` aanwezig
- [ ] Werkafspraak vastgelegd: spec in `docs/features/<issue#>-<slug>.md`, plan in `docs/features/<issue#>-<slug>.plan.md`
- [ ] Branch-, commit- (`#<issue#>`) en PR-conventies (`Closes #<issue#>`) vastgelegd
- [ ] Regel: vóór GitHub-acties `gh auth status` controleren op account `andy-thomissen`
- [ ] Issue- en PR-templates in `.github/` (PR-template vraagt naar issue# en featuredocument)

## Scope

**Wel:**

- `CLAUDE.md`, `docs/features/INDEX.md` en `docs/features/_TEMPLATE.md`;
- `.github/ISSUE_TEMPLATE/user-story.md` en `.github/pull_request_template.md`;
- `AGENTS.md` afstemmen;
- een geautomatiseerde test die bewaakt dat elk featuredocument in de index staat.

**Niet:** CI-workflows (#4) en hosting (#3).

## Keuzes

- **`AGENTS.md` blijft bestaan** als tool-neutrale Astro-tips. `CLAUDE.md` importeert het. De frameworkregel wordt: geen React, Vue alleen als het echt nodig is.
- **Vaste regels in CLAUDE.md:**
  - geen React (expliciete wens van de opdrachtgever);
  - geen verzonnen content;
  - GitHub-acties via `gh` als `andy-thomissen`;
  - niets globaal aan Git wijzigen.
- **Index-test:** `tests/unit/features-index.test.ts` controleert dat elk `docs/features/<n>-*.md` (spec, geen plan of template) met zijn issuenummer in `INDEX.md` voorkomt. Zo kan een feature niet ongemerkt uit de context van Claude vallen.
- **Mergen:** Claude merget zelf met een merge-commit (geen squash), met akkoord van de gebruiker van 2026-12-12. Voorwaarden: CI is groen (vanaf #4) en de preview is gecontroleerd (vanaf #3). Bij keuzes of input van Andy wacht Claude eerst op diens akkoord.
- **Actieve story:** dat is het issuenummer in de branchnaam. Op `main` is er geen actieve story.
