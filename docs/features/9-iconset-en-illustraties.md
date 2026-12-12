# #9 Iconset en illustraties

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/9
- Epic: merk
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 6 (Epic 0)
- Status: in uitvoering

## User story

Als bezoeker wil ik herkenbare ambachtelijke iconen, zodat de site karakter heeft en de zwevende iconen bij het merk horen.

## Acceptatiecriteria

- [x] Minimaal 16 eigen SVG-iconen, waaronder schaaf, beitel, zaag, winkelhaak, duimstok, lijmklem, zwaluwstaart, pen-gatverbinding, houtnerf en schaafkrul (20 geleverd)
- [x] Eén consistente lijnstijl in lijn met het logo
- [x] Decoratieve iconen `aria-hidden`, betekenisvolle iconen met label

## Scope

**Wel:**

- `Icoon.astro`, `iconen.ts` en `namen.ts`;
- de overzichtspagina `/brand/iconen/`;
- documentatie in `docs/brand/iconen.md`.

**Niet:**

- zwevende animatie (#20);
- gebruik op pagina's (#23 en verder).

## Keuzes

- **Iconen als padden in TypeScript, niet als losse SVG-bestanden.** Ze worden inline gerenderd: geen extra requests, ze erven `currentColor` en er zijn geen sprite- of `<use>`-problemen met Shadow DOM of View Transitions.
- **Drie dienst-iconen (kast, tafel, trap) toegevoegd** voor de dienstenpagina's.
- **Na visuele controle opnieuw getekend:** handschaaf, handzaag en trap waren niet herkenbaar genoeg.
