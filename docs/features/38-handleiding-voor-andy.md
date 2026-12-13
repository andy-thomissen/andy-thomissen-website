# #38 Handleiding voor Andy

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/38
- Epic: content
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`
- Status: afgerond

## User story

Als Andy wil ik een korte handleiding, zodat ik weet hoe ik een project met foto's en een video toevoeg.

## Acceptatiecriteria

- [x] `docs/handleiding-cms.md` in het Nederlands met schermafbeeldingen
- [x] Onderwerpen: project toevoegen, foto's en alt-teksten, video koppelen, vertaling, publiceren

## Scope

**Wel:** `docs/handleiding-cms.md` en vier schermafbeeldingen in `docs/handleiding-cms/`: het projectformulier, het veld Foto's, het videoformulier en de knop Publiceren.

**Niet:** de technische setup van het publiceren (staat in `docs/handleidingen/publiceren.md`) en de bedrijfsgegevens (checklist in `docs/content/entiteit.md`).

## Keuzes

- **In de u-vorm,** net als de site. De handleiding is voor Andy, niet voor ontwikkelaars.
- **De veldnamen komen letterlijk uit de schema's,** en de knoppen uit de Nederlandstalige Studio (`@sanity/locale-nl-nl`). Gecontroleerd tegen de code en de schermafbeeldingen.
- **De regel voor de Engelse site** is uitgelegd zoals hij in de code staat (`VEREIST.project`): titel, "in het kort" en de alt-teksten van alle foto's.
- **Schermafbeeldingen:** gemaakt op 2026-12-13 met een lokale Studio en Playwright, van lege formulieren. De bovenbalk met het account is weggesneden, en een promomelding van Sanity is verborgen. Verandert de Studio sterk, dan moeten ze opnieuw gemaakt worden.
