# #103 Groot logo op de homepage meteen laden

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/103
- Epic: paginas
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`
- Status: afgerond

## User story

Als bezoeker op een computer wil ik het logo op de homepage meteen zien, zodat er geen leeg vlak staat.

## Acceptatiecriteria

- [x] Het grote logo laadt op brede schermen direct (niet lazy)
- [x] Smalle schermen, waar het verborgen is, downloaden het niet

## Keuzes

- **`<picture>` met een leeg beeld onder 60rem** in plaats van `loading="lazy"`. Op de live site verscheen het logo pas na ongeveer 1,5 seconde. Het breekpunt is gelijk aan dat van `.hero-merk` in `Home.astro`; een test bewaakt beide kanten ervan.
