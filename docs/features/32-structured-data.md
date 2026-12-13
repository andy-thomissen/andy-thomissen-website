# #32 Structured data

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/32
- Epic: geo
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.8
- Status: in uitvoering

## User story

Als Google of AI-assistent wil ik in gestructureerde vorm lezen wie Atelier Thomissen is, wat het aanbiedt en waar, zodat ik het correct kan tonen en citeren.

## Acceptatiecriteria

- [x] JSON-LD volgens ontwerp 5.8: HomeAndConstructionBusiness/LocalBusiness (adres, geo, sameAs), Person, Service, CreativeWork, VideoObject, FAQPage, BreadcrumbList, WebSite
- [x] areaServed: regio voor werk op locatie (breder voor verzonden meubels: zie keuzes)
- [x] Gegenereerd uit het CMS
- [ ] Gevalideerd in CI (gedaan) en met de Rich Results Test (handmatig, bij de lancering #42)

## Scope

**Wel:**

- `src/lib/seo/structured.ts` (getest) met de bouwers `bedrijf`, `website`, `persoon`, `dienstSchema`, `projectSchema`, `videoSchema` en `faqSchema`. Alles verwijst via `@id` naar één bedrijf (`/#bedrijf`) en één persoon (`/#andy`).
- Basis krijgt de prop `jsonld` (veilig gerenderd via `jsonLd`). Per pagina:
  - home: bedrijf, website en persoon;
  - contact: bedrijf;
  - dienst: Service en FAQPage;
  - project: CreativeWork en VideoObject;
  - video's: VideoObject;
  - FAQ: FAQPage;
  - Over Andy: Person.
- BreadcrumbList bestond al (#12).
- E2e-tests: elk JSON-LD-blok op elke pagina is geldige JSON met context en type, het bedrijfsschema heeft het juiste adres, logo en afbeelding bestaan, en voorbeeldinhoud krijgt geen schema.

## Keuzes

- **Alleen wat bekend is:** telefoon, e-mail, geo, KBO (`vatID`) en `sameAs` verschijnen pas als ze in Sanity staan. Er komen geen lege of verzonnen velden in.
- **Voorbeeldinhoud krijgt geen Service, CreativeWork of FAQPage:** wat zoekmachines en AI-assistenten als feit lezen, moet echt zijn.
- **areaServed:** de gemeente van het adres plus de gemeenten uit de regio's in Sanity, als `City`. Voor verzonden meubels noemt het ontwerp alleen "binnen- en buitenland", zonder landen. Ik verzin daarom geen landenlijst. Wil Andy specifieke landen noemen, dan kan dat als veld in de bedrijfsgegevens erbij komen.
- **VideoObject** met `embedUrl` (youtube-nocookie) en `thumbnailUrl` van YouTube. Dat laatste is alleen een URL in de JSON-LD; de browser van de bezoeker laadt hem niet.
- **Verwijzingen met type en naam** (`provider`, `creator`, `publisher`, `founder`): ook leesbaar op pagina's waar de volledige entiteit niet staat. Het bedrijf en de persoon hebben één vaste URL en functietitel, zodat hetzelfde `@id` geen tegenstrijdige waarden krijgt. Taalvarianten staan op `WebSite`.
- **Service** krijgt hetzelfde `areaServed` als het bedrijf. Verzending staat in de beschrijving van de dienst; een landenlijst verzinnen we niet.
- **FAQPage** levert in Google meestal geen rich result meer op, maar helpt wel voor GEO (AI-assistenten).
- **Logo:** het vierkante beeldmerk (`/icon-512.png`). Afbeelding: de OG-afbeelding van de home.
