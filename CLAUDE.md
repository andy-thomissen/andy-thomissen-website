# CLAUDE.md: website Andy Thomissen Schrijnwerk

## Project

Website voor Andy Thomissen, zelfstandig schrijnwerker (meubelmaker, interieurbouwer, timmerman) in Veldwezelt (Lanaken, Belgisch Limburg). De site moet hem lokaal en via Google en AI-assistenten vindbaar maken (SEO en GEO), zijn YouTube-projecten tonen en maatwerkaanvragen binnenhalen, ook van klanten verder weg (meubels worden verscheept; transportkosten voor de klant).

Volledig ontwerp, de bindende bron bij twijfel: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`. De backlog staat op GitHub Project 1 (`andy-thomissen`), met issues #1 t/m #42 voor Fase 1, in volgorde van oppakken. Issues met het label `fase-2` worden **niet** gebouwd.

## Randvoorwaarden

- **Stack:** Astro (statisch, server-gerenderde HTML) + Sanity (headless CMS, gratis laag), hosting op Cloudflare (Workers met static assets, gratis laag).
- **Talen:** Nederlands op `/`, Engels op `/en/`. Claude schrijft de Engelse vertaling mee, Andy leest na. Geen Frans.
- **Frameworks:** **geen React**, nooit. Is er voor interactiviteit echt een UI-framework nodig, gebruik dan Vue (`@astrojs/vue`). Liever Astro met vanilla TypeScript.
- **Bedrijfsgegevens:** werktitel "Andy Thomissen Schrijnwerk", Kiezelweg 116, 3620 Veldwezelt (Lanaken), België.
- **Kosten:** vaste kosten blijven zo dicht mogelijk bij nul. Voeg geen betaalde diensten toe zonder akkoord.

## Commando's

| Commando                          | Doel                                              |
| --------------------------------- | ------------------------------------------------- |
| `pnpm dev`                        | Ontwikkelserver (poort 4321)                      |
| `pnpm build` / `pnpm preview`     | Productiebuild / build bekijken                   |
| `pnpm check`                      | Typecheck (astro check, TypeScript 6)             |
| `pnpm lint` / `pnpm format:check` | ESLint / Prettier                                 |
| `pnpm test`                       | Unit tests (Vitest: `src/**`, `tests/unit/**`)    |
| `pnpm test:e2e`                   | Playwright (bouwt en start preview op poort 4322) |

Een story is pas klaar als `pnpm format:check && pnpm lint && pnpm check && pnpm test && pnpm test:e2e` groen is.

## Werkwijze per story

1. Pak het eerstvolgende open issue van Fase 1 op, tenzij de gebruiker een ander issue noemt.
2. Maak de branch `feature/<issue#>-<slug>` vanaf een actuele `main`.
3. Schrijf de spec in `docs/features/<issue#>-<slug>.md` (sjabloon: `docs/features/_TEMPLATE.md`). Basis zijn het issue en het ontwerpdocument. Voeg de story toe aan `docs/features/INDEX.md`. Een test bewaakt dat.
4. Schrijf het plan in `docs/features/<issue#>-<slug>.plan.md` (superpowers writing-plans, maar met dit pad in plaats van het standaardpad).
5. Bouw volgens het plan, met TDD voor alle logica. Elk commitbericht eindigt op `(#<issue#>)`.
6. Laat een verse reviewer de hele branch bekijken. Los kritieke en belangrijke bevindingen op.
7. Zet de status in het featuredocument en in `INDEX.md` op afgerond. Open een PR naar `main` met het PR-sjabloon en `Closes #<issue#>`. Merge met een merge-commit (geen squash, zodat de geschiedenis per story zichtbaar blijft) en verwijder de branch.

## Kaders: blijf binnen de story

- Werk **alleen** aan wat de actieve story en zijn featuredocument vragen.
- Zie je iets anders dat moet gebeuren, maak er dan een nieuw issue van of noem het in de PR. Bouw het niet stilletjes mee.
- Bij een conflict tussen het featuredocument en het ontwerpdocument gaat het ontwerp voor. Leg de afwijking vast in het featuredocument.

## GitHub

- `gh` staat niet in PATH. Gebruik `"/c/Program Files/GitHub CLI/gh.exe"`.
- Controleer vóór elke push of GitHub-actie met `gh auth status` dat account `andy-thomissen` actief is. Is dat niet zo, stop dan en vraag de gebruiker om `gh auth switch`.
- Git logt in via een repo-lokale credential-helper (`gh auth git-credential`). Commits staan lokaal op naam van Andy Thomissen. Wijzig **niets** aan de globale Git-config, want op deze machine wordt ook een ander GitHub-account gebruikt.

## Kwaliteitsregels

- **Content:** alle content staat als server-gerenderde HTML en is zichtbaar zonder JavaScript. Animaties zijn progressive enhancement.
- **Animaties:** `prefers-reduced-motion` wordt altijd gerespecteerd. Geen layoutverschuiving door animaties.
- **Toegankelijkheid:** WCAG 2.2 AA is de ondergrens.
- **Performancebudget (mobiel):**
  - Lighthouse ≥ 95 op alle categorieën;
  - LCP < 2,5 s;
  - CLS < 0,1;
  - INP < 200 ms.
- **Geen verzonnen content.** Geen nep-reviews, projecten, cijfers of feiten. Placeholders zijn herkenbaar als placeholder.
- **Privacy:** geen tracking of cookies van derden vooraf. YouTube via een facade (`youtube-nocookie`), statistieken cookieloos.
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
