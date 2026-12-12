# #13 Sanity-project en Studio

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/13
- Epic: cms
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.1
- Status: in uitvoering

## User story

Als Andy wil ik inloggen in een eigen beheeromgeving, zodat ik zelf content kan beheren.

## Acceptatiecriteria

- [x] Sanity-project in de gratis laag op naam van Andy (organisatie "Atelier Thomissen", projectId `vrq46s8m`)
- [x] Studio gehost op `*.sanity.studio`, Andy als beheerder (https://atelier-thomissen.sanity.studio)
- [x] Studio-structuur en labels in het Nederlands (`@sanity/locale-nl-nl`; de schemalabels volgen in #14)
- [x] Limieten van de gratis laag gecontroleerd en vastgelegd (`docs/handleidingen/sanity.md`)

## Scope

**Wel:**

- het project, de organisatie en de dataset `production` (publiek);
- de Studio in `studio/` als pnpm-workspace, gedeployed;
- Studio-checks in CI.

**Niet:**

- schema's (#14);
- data ophalen op de site (#15);
- de webhook (#16).

## Keuzes

- **React alleen in de Studio,** besloten door de gebruiker (optie 1). Geen eigen React-componenten, vastgelegd in CLAUDE.md.
- **Publieke dataset:** het gratis plan kent alleen publieke datasets. Daardoor leest de site zonder token. Gepubliceerde content is dus via de API publiek leesbaar, en dat is voor websitecontent prima. Concepten (drafts) blijven afgeschermd.
- **`autoUpdates: false`:** de Studio-versie loopt mee met de repo en wordt in CI gecontroleerd.
- **Studio-workspace los van de site:** eigen ESLint-configuratie (Sanity-preset), root-ESLint negeert `studio/`, Prettier is gelijk voor de hele repo.
- **Bij het inloggen** zette de Sanity CLI de computernaam (met de voornaam van de ontwikkelaar) als tokenlabel in de login-URL. Dat label is vervangen door `atelier-thomissen-website`.
