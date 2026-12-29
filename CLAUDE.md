# CLAUDE.md: website Atelier Thomissen (Andy Thomissen)

## Project

Website voor Andy Thomissen, zelfstandig schrijnwerker (meubelmaker, interieurbouwer, timmerman) in Veldwezelt (Lanaken, Belgisch Limburg). De site moet hem lokaal en via Google en AI-assistenten vindbaar maken (SEO en GEO), zijn projecten tonen en maatwerkaanvragen binnenhalen, ook van klanten verder weg (meubels worden verscheept; transportkosten voor de klant).

Volledig ontwerp, de bindende bron bij twijfel: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`. De backlog staat op GitHub Project 1 (`andy-thomissen`), met de issues van milestone "Fase 1 – Lancering" in volgorde van oppakken (laagste issuenummer eerst). Issues met het label `fase-2` worden **niet** gebouwd.

## Randvoorwaarden

- **Stack:** Astro (statisch gegenereerd; server-side alleen waar nodig, zoals het aanvraagformulier, via de Node-adapter) + Sanity (headless CMS, gratis laag), hosting als Node.js-app bij Hostinger, in het eigen account van Atelier Thomissen (sinds #40; zie `docs/handleidingen/hosting.md`).
- **Talen:** Nederlands op `/`, Engels op `/en/`. Claude schrijft de Engelse vertaling mee, Andy leest na. Geen Frans.
- **Aanspreekvorm (Vlaanderen):** websiteteksten in de **u/uw-vorm**, nooit je/jij. De gij-vorm alleen in gesproken content (YouTube, social). Tone of voice: `docs/brand/merk.md`.
- **Sanity Studio** (`studio/`, aparte workspace) is zelf React. Dat is geaccepteerd, maar schrijf daar alleen schema's en configuratie in TypeScript, geen eigen React-componenten. Zie `docs/handleidingen/sanity.md`.
- **Frameworks:** **geen React** in de website, nooit. Is er voor interactiviteit echt een UI-framework nodig, gebruik dan Vue (`@astrojs/vue`). Liever Astro met vanilla TypeScript.
- **Bedrijfsgegevens:** merknaam **Atelier Thomissen** ("schrijnwerk & maatmeubelen"), domein atelierthomissen.be (registratie nog te bevestigen), Kiezelweg 216, 3620 Veldwezelt (Lanaken), België.
- **Kosten:** vaste kosten blijven zo dicht mogelijk bij nul. Voeg geen betaalde diensten toe zonder akkoord.

## Commando's

| Commando                          | Doel                                                                   |
| --------------------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`                        | Ontwikkelserver (poort 4321; als agent: `pnpm astro dev --background`) |
| `pnpm build` / `pnpm preview`     | Productiebuild / build bekijken                                        |
| `pnpm check`                      | Typecheck (astro check, TypeScript 6)                                  |
| `pnpm lint` / `pnpm format:check` | ESLint / Prettier                                                      |
| `pnpm test`                       | Unit tests (Vitest: `src/**`, `tests/unit/**`)                         |
| `pnpm test:e2e`                   | Playwright op desktop, Android, iPhone en iPad (preview op poort 4322) |

Een story is pas klaar als `pnpm format:check && pnpm lint && pnpm check && pnpm test && pnpm test:e2e` groen is.

## Actieve story

De actieve story is het issuenummer in de huidige branch `feature/<issue#>-<slug>`. Lees aan het begin van een sessie, of bij het hervatten, **altijd** `docs/features/<issue#>-*.md` en het bijbehorende `.plan.md`. Op `main` is er geen actieve story: volg stap 1 hieronder of vraag de gebruiker.

## Werkwijze per story

1. Pak het eerstvolgende open issue van Fase 1 op, tenzij de gebruiker een ander issue noemt.
2. Maak de branch `feature/<issue#>-<slug>` vanaf een actuele `main`.
3. Werk de story uit (superpowers brainstorming waar er iets open ligt) en schrijf de spec in `docs/features/<issue#>-<slug>.md` (sjabloon: `docs/features/_TEMPLATE.md`), **niet** in het standaardpad `docs/superpowers/specs/`. Basis zijn het issue en het ontwerpdocument. Voeg de story toe aan `docs/features/INDEX.md`. Een test bewaakt dat.
4. Schrijf voor stories met meerdere codestappen het plan in `docs/features/<issue#>-<slug>.plan.md` (superpowers writing-plans, maar met dit pad in plaats van het standaardpad). Bij kleine stories (één of twee bestanden, of alleen documenten) volstaan de keuzes en de scope in de spec.
5. Bouw volgens het plan, met TDD voor alle logica. Elk commitbericht eindigt op `(#<issue#>)`.
6. Laat een verse reviewer de hele branch bekijken bij elke story met code of configuratie. Los kritieke en belangrijke bevindingen op. Stories met alleen merk- of contentdocumenten die de gebruiker inhoudelijk heeft goedgekeurd, hebben geen aparte codereview nodig.
7. Zet de status in het featuredocument en in `INDEX.md` op afgerond. Open een PR naar `main` met het PR-sjabloon en `Closes #<issue#>`.
8. Claude merget zelf. De gebruiker heeft dat op 2026-12-12 toegestaan, zonder eigen review. Voorwaarden: alle CI-checks zijn groen (vanaf #4) en de preview-URL is gecontroleerd (vanaf #3). Merge met een merge-commit (geen squash, zodat de geschiedenis per story zichtbaar blijft) en verwijder de branch. Vraagt een story om een keuze of input van Andy (bijvoorbeeld een logo of content), dan merge je pas na diens akkoord.

## Kaders: blijf binnen de story

- Werk **alleen** aan wat de actieve story en zijn featuredocument vragen.
- Zie je iets anders dat moet gebeuren, maak er dan een nieuw issue van of noem het in de PR. Bouw het niet stilletjes mee.
- Het ontwerpdocument gaat voor, tenzij het featuredocument een bewuste, onderbouwde afwijking vastlegt. Is er een conflict zonder vastgelegde afwijking, vraag het dan aan de gebruiker.

## GitHub

- `gh` staat niet in PATH. Gebruik `"/c/Program Files/GitHub CLI/gh.exe"` (Bash) of `& "C:\Program Files\GitHub CLI\gh.exe"` (PowerShell).
- Controleer vóór elke push of GitHub-actie met `gh auth status` dat account `andy-thomissen` actief is. Is dat niet zo, stop dan en vraag de gebruiker om `gh auth switch`.
- Git logt in via een repo-lokale credential-helper (`gh auth git-credential`). Commits staan lokaal op naam van Andy Thomissen. Wijzig **niets** aan de globale Git-config, want op deze machine wordt ook een ander GitHub-account gebruikt.

## Kwaliteitsregels

- **Content:** alle content staat als server-gerenderde HTML en is zichtbaar zonder JavaScript. Animaties zijn progressive enhancement.
- **Animaties:** `prefers-reduced-motion` wordt altijd gerespecteerd. Geen layoutverschuiving door animaties.
- **Toegankelijkheid:** WCAG 2.2 AA is de ondergrens.
- **Responsief (mobiel, tablet, desktop):**
  - mobile-first bouwen;
  - geen horizontaal scrollen vanaf 320 px;
  - aanraakdoelen minimaal 24 px, streef naar 44 px (`--doel-min`);
  - geen interacties die alleen met hover werken;
  - container queries voor componenten;
  - responsive afbeeldingen.
  - Elke nieuwe pagina komt in `tests/e2e/paginas.ts`, zodat de toegankelijkheids- en breedtetests erop draaien op desktop, Android, iPhone en iPad.
  - Bij visuele stories: schermafdrukken op telefoon, tablet en desktop zelf bekijken.
- **Design tokens:** alleen de semantische tokens (`--kleur-*`, `--tekst-*`, `--ruimte-*`) uit `src/styles/tokens.css` gebruiken (zie `docs/design/tokens.md`). Geen losse kleur- of maatwaarden in componenten.
- **Performancebudget (mobiel):**
  - Lighthouse ≥ 95 op alle categorieën;
  - LCP < 2,5 s;
  - CLS < 0,1;
  - INP < 200 ms.
- **Geen verzonnen content.** Geen nep-reviews, projecten, cijfers of feiten. Placeholders zijn herkenbaar als placeholder.
- **Privacy:** geen tracking of cookies van derden vooraf. video's en YouTube staan voorlopig uit (`VIDEOS_AAN`, #99); komen ze terug, dan via een facade (`youtube-nocookie`), statistieken cookieloos.
- **Moderne HTML/CSS:**
  - design tokens als custom properties;
  - OKLCH;
  - container queries;
  - `:has()`;
  - cascade layers;
  - View Transitions;
  - scroll-driven animations met fallback.

## Context

@AGENTS.md
@docs/features/INDEX.md
