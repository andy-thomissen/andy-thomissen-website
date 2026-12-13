# #24 Diensten (overzicht en detail)

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/24
- Epic: paginas
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.3 en 5.4
- Status: in uitvoering

## User story

Als bezoeker wil ik per dienst zien wat Andy doet, met voorbeelden en antwoorden op mijn vragen, zodat ik weet of hij mij kan helpen.

## Acceptatiecriteria

- [x] Overzicht en detailpagina per dienst
- [x] 'In het kort'-samenvatting bovenaan
- [x] Gerelateerde projecten, FAQ en CTA
- [x] Bij meubels op maat: vermelding verzending, transportkosten voor de klant

## Scope

**Wel:**

- `/diensten/` en `/en/services/`: een overzicht met dienstkaarten.
- `/diensten/<slug>/` en `/en/services/<slug>/`, met per dienst:
  - een paginakop met icoon en een blok "In het kort";
  - het hoofdbeeld (16:9, met focuspunt);
  - de omschrijving (rijke tekst);
  - een verzendmelding als het vinkje aan staat;
  - projecten en FAQ;
  - een CTA.
- Een renderer voor rijke tekst (`src/lib/content/rijke-tekst.ts`), klein en zonder dependency. De HTML wordt veilig opgebouwd en alleen veilige links worden toegelaten.
- Een nieuw veld in Sanity: `dienst.verzending` ("Kan verzonden worden").
- Gedeelde paginaonderdelen: `Paginakop`, de klassen `.pagina`, `.kaartraster` en `.proza`, en een kruimelpad in dezelfde kolom als de inhoud.
- E2e-tests in `tests/e2e/diensten.spec.ts`. Die volgen de links vanaf het overzicht en zijn daardoor onafhankelijk van de voorbeeldslugs. Hulpfuncties staan in `tests/e2e/hulp.ts`.

**Niet:** structured data `Service` (#32).

## Keuzes

- **Verzending via een vinkje per dienst** in plaats van te raden op naam of icoon. Andy bepaalt zelf bij welke diensten verzending kan.
- **Projecten bij een dienst:** eerst de kenmerkende projecten die Andy in Sanity koos, daarna de overige projecten die naar de dienst verwijzen. Maximaal zes, zonder dubbels.
- **SEO-titel en -beschrijving** uit het SEO-veld van Sanity. Is dat leeg, dan de titel en "In het kort".
- **Een EN-pagina zonder vertaalde omschrijving** verschijnt wel, maar zonder omschrijving: alleen titel, "In het kort" en alt-teksten zijn verplicht (`VEREIST.dienst`).
- **Lijsten in rijke tekst** worden niet genest weergegeven (het schema gebruikt geen geneste lijsten).
- **De Studio moet opnieuw gedeployd worden** voor het nieuwe veld. Dat gebeurt na de merge (`pnpm --filter studio run deploy`).
