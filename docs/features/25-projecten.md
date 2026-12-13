# #25 Projecten (overzicht en detail)

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/25
- Epic: paginas
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.3 en 5.4
- Status: in uitvoering

## User story

Als bezoeker wil ik projecten van Andy bekijken, gefilterd op wat mij interesseert, zodat ik zie wat hij kan.

## Acceptatiecriteria

- [x] Overzicht met filter per dienst/categorie dat zonder JS werkt (via URL's)
- [x] Detail met galerij, bouwverhaal, materialen, video, gerelateerde projecten
- [x] CTA 'Zoiets ook laten maken?'

## Scope

**Wel:**

- `/projecten/` en `/en/projects/`: overzicht met filterlinks.
- Filterpagina's per dienst: `/projecten/dienst/<dienst>/` en `/en/projects/service/<dienst>/`. Alleen voor diensten met minstens één project in die taal. Met hreflang alleen als de filterpagina in beide talen bestaat.
- `/projecten/<slug>/` en `/en/projects/<slug>/`, met:
  - "In het kort";
  - een galerij met lightbox (#18);
  - het verhaal (rijke tekst);
  - gegevens in een `<dl>`: dienst (link), materialen, afmetingen, plaats en opleverdatum;
  - de video (facade, #22) met de eerste foto als poster;
  - andere projecten;
  - een CTA.
- Helpers met tests: `filterPaden`, `gerelateerdeProjecten`, `projectGalerij` en `isVoorbeeld`.

**Niet:** het overzicht van video's en de koppeling in beide richtingen (#26), en structured data `CreativeWork` (#32).

## Keuzes

- **Filter via eigen URL's** in plaats van querystrings: statisch te genereren, deelbaar, en het werkt zonder JavaScript. De actieve filter is gemarkeerd met `aria-current="page"`.
- **Geen opleverdatum bij voorbeeldprojecten:** die zou verzonnen zijn. Bij echte projecten staat ze er wel ("maand jaar").
- **Andere projecten:** eerst projecten met een gedeelde dienst, dan de rest; maximaal drie.
- **Voet en kruimelpad** staan in dezelfde kolom als de inhoud.
