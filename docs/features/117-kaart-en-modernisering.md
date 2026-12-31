# #117 Eigen kaart, modernere vormgeving en build-fout door & in SEO-titels

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/117
- Epic: geen (verzoek van de gebruiker, 2026-12-31)
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`
- Status: afgerond

## User story

Als bezoeker wil ik op de contactpagina meteen een kaart zien waarop ik kan zoomen, op een site die modern en levendig oogt, zodat ik weet waar het atelier ligt en zin krijg om contact op te nemen.

## Acceptatiecriteria

- [x] De contactpagina toont direct een kaart met zoom, plus een link naar OpenStreetMap
- [x] De kaart doet geen verzoeken aan derden; de privacyverklaring klopt in NL en EN
- [x] Modernere vormgeving die rustig blijft, met respect voor `prefers-reduced-motion`
- [x] Werkt op Android, iPhone, tablet en desktop, zonder horizontaal scrollen vanaf 320 px
- [x] Een `&` in een SEO-titel uit Sanity laat de build niet meer mislukken

## Scope

**Wel:** kaart op de contactpagina, vormgeving van home, kop, voet, kaarten en projectpagina's, escapen van titels in gegenereerde SVG's.

**Niet:** andere foto's, uitbreiding van de zoekteksten (#115), instellingen van Hostinger.

## Keuzes

- **Eigen kaart in plaats van klik-om-te-laden (afwijking van #28):** `scripts/kaart/genereer-kaart.mjs` haalt de OpenStreetMap-gegevens eenmalig op en bewaart ze in `public/kaart/`. De browser praat dus niet met een kaartdienst en er is geen toestemming nodig. De bronvermelding (ODbL) staat op de kaart. Verandert het adres, pas dan `src/lib/kaart.ts` aan en draai het script opnieuw; tot dan toont de pagina alleen de link.
- **Eén vinger scrolt, twee vingers bedienen de kaart**, zodat bezoekers op een telefoon niet vastlopen.
- **Zonder JavaScript** toont de pagina een vaste SVG-kaart.
- **Donkere secties in groen en goud uit het logo**, met zwaluwstaarten en houtnerf als eigen detail.
- **Geen dubbele foto op de homepage:** het voorste project staat in de hero, de volgende drie in het projectenblok.
- **Titels escapen in `svg()`:** alle OG-afbeeldingen lopen daarlangs, dus een redacteur kan elk teken gebruiken.
