# #2 CLAUDE.md en de featurewerkwijze: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Projectkaders en featurewerkwijze vastleggen voor Claude Code, met een test die de featureindex bewaakt.

**Architecture:** `CLAUDE.md` in de root importeert `AGENTS.md` en `docs/features/INDEX.md`. De featuredocumenten zelf worden op aanvraag gelezen. Een Vitest-test leest het bestandssysteem en de index.

**Tech Stack:** Markdown, Vitest (Node `fs`).

**Spec:** `docs/features/2-claude-md-en-featurewerkwijze.md`

## Global Constraints

- Branch `feature/2-claude-md-en-featurewerkwijze`, commits met `(#2)`.
- Geen React; Vue alleen indien nodig.
- Alle teksten in het Nederlands.

## Review Focus

1. **Een featuredocument zonder indexregel.** Dan valt het buiten de context van Claude. De index-test moet falen.
2. **Planbestanden en `_TEMPLATE.md`** horen niet als feature mee te tellen. De index-test negeert ze.
3. **CLAUDE.md wordt te groot.** Het mag geen inhoud van featuredocumenten dupliceren. Houd het onder ongeveer 150 regels.

---

### Task 1: Index-test en INDEX.md

**Files:**

- Create: `tests/unit/features-index.test.ts`, `docs/features/INDEX.md`
- Modify: `vitest.config.ts` (include `tests/unit/**/*.test.ts`)

**Interfaces:**

- Produces: `INDEX.md`-tabel met de kolommen `Issue | Titel | Status | Document`. Elke rij bevat `#<n>` en een link naar `<n>-<slug>.md`.

- [ ] **Step 1:** Schrijf de test `elk featuredocument staat in INDEX.md`. Hij somt `docs/features/*.md` op, met uitzondering van `INDEX.md`, `_TEMPLATE.md` en `*.plan.md`. Voor elk bestand haalt hij het issuenummer uit de bestandsnaam en verwacht hij dat `INDEX.md` zowel `#<n>` als de bestandsnaam bevat. Schrijf ook de test `index verwijst niet naar niet-bestaande documenten`: elke `(<bestand>.md)`-link in de index bestaat.
- [ ] **Step 2:** Run `pnpm test`. Verwacht: FAIL, omdat `INDEX.md` nog niet bestaat.
- [ ] **Step 3:** Maak `INDEX.md` met rijen voor #1 (afgerond) en #2 (in uitvoering), en breid `vitest.config.ts` uit.
- [ ] **Step 4:** Run `pnpm test`. Verwacht: alles PASS. Controleer daarna de RED-situatie: haal de regel voor #2 tijdelijk weg en zie de test falen. Zet de regel daarna terug.
- [ ] **Step 5:** Commit.

### Task 2: CLAUDE.md, template, AGENTS.md en GitHub-templates

**Files:**

- Create: `CLAUDE.md`, `docs/features/_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/user-story.md`, `.github/pull_request_template.md`
- Modify: `AGENTS.md`

- [ ] **Step 1:** `CLAUDE.md` krijgt de volgende secties: Project, Randvoorwaarden, Techstack en commando's, Werkwijze per story (stappen uit ontwerp 5.10), Kaders ("werk alleen binnen de actieve story; iets anders wordt een nieuw issue"), GitHub (gh-pad, accountcheck, niets globaal), Kwaliteitsregels (performancebudget, WCAG 2.2 AA, reduced motion, content zonder JS zichtbaar, geen verzonnen content, geen React), en de imports `@AGENTS.md` en `@docs/features/INDEX.md`.
- [ ] **Step 2:** `_TEMPLATE.md` volgt de structuur van de featuredocumenten #1/#2: kop, metadata, user story, acceptatiecriteria, scope wel/niet, keuzes. Het issue-template bevat user story, acceptatiecriteria, afhankelijkheden en referentie. Het PR-template bevat samenvatting, featuredocument, acceptatiecriteria, verificatie en `Closes #`.
- [ ] **Step 3:** In `AGENTS.md` wordt de framework-link: "Framework-componenten: alleen Vue, en alleen als het echt nodig is (geen React)".
- [ ] **Step 4:** Run `pnpm format && pnpm format:check && pnpm lint && pnpm test`. Verwacht: alles groen.
- [ ] **Step 5:** Commit, zet de status in het featuredocument en de index op afgerond, open een PR met `Closes #2` en merge.
