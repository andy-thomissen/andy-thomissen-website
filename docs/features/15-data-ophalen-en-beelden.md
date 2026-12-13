# #15 Data ophalen en beelden

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/15
- Epic: cms
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.1 en 5.3
- Status: in uitvoering

## User story

Als ontwikkelaar wil ik getypeerde queries en een beeldcomponent, zodat pagina's betrouwbaar en snel renderen.

## Acceptatiecriteria

- [ ] GROQ-queries met gegenereerde TypeScript-types
- [ ] Responsive beeldcomponent (srcset, AVIF/WebP, hotspot, LQIP-placeholder)
- [ ] EN-pagina's worden niet gegenereerd als de vertaling ontbreekt (geen stille fallback)

## Scope

**Wel:**

- Een Sanity-client voor de site (`src/lib/sanity/client.ts`): alleen gepubliceerde content, zonder token (de dataset is publiek), en tijdens de build zonder CDN, zodat een build altijd de laatste versie ophaalt.
- GROQ-queries met `defineQuery` in `src/lib/sanity/queries.ts` voor alle documenttypes uit #14. Er is een gedeeld fragment voor afbeeldingen (asset, afmetingen, LQIP, hotspot, crop, alt).
- Sanity TypeGen: `pnpm --filter studio typegen` extraheert het schema en schrijft de types naar `src/lib/sanity/sanity.types.ts`. Het gegenereerde bestand staat in Git. CI controleert dat het actueel is: de build faalt als iemand het schema of een query wijzigt zonder de types opnieuw te genereren.
- Taalhulpen (`src/lib/sanity/taal.ts`): een vertaald veld lezen in één taal, **zonder** terugval op het Nederlands; bepalen of een document vertaald is (alle verplichte velden in die taal gevuld); de paden per taal maken voor `getStaticPaths` en de `alternatieven` voor hreflang, alleen voor de talen die echt bestaan.
- Een beeldcomponent `src/components/beeld/Beeld.astro` met de pure logica in `src/lib/sanity/beeld.ts`:
  - een `<img>` met een `srcset` van breedtes tot hooguit de breedte van het origineel (maximaal 2048 px), met `auto=format`: de Sanity-CDN levert AVIF of WebP aan browsers die dat ondersteunen, en anders het originele formaat;
  - een verplicht `sizes`-attribuut;
  - `width` en `height` op het `<img>`, zodat er geen layoutverschuiving is;
  - een optionele vaste verhouding: Sanity snijdt dan bij rond het focuspunt (hotspot) en de crop van Andy;
  - `object-position` op het focuspunt, voor wanneer CSS het beeld bijsnijdt;
  - de LQIP (een klein, vaag voorbeeld uit Sanity) als achtergrond tot het beeld geladen is;
  - standaard `loading="lazy"` en `decoding="async"`; voor het hoofdbeeld (LCP) `prioriteit` met `fetchpriority="high"` en `loading="eager"`;
  - de alt-tekst in de taal van de pagina. Ontbreekt die in het Engels, dan is het document niet vertaald (zie hierboven) en komt er geen EN-pagina.
- De YouTube-ID-logica (`youtubeId`) verhuist naar `src/lib/youtube.ts`, zodat de site en de Studio dezelfde functie gebruiken.

**Niet (hoort bij andere issues):**

- Pagina's die de data tonen: diensten, projecten, video's enzovoort (eigen stories). Er komen in deze story geen pagina's bij en de build haalt nog niets op.
- Publiceren en de webhook die een nieuwe build start (#16).
- Live preview of concepten (drafts) tonen: niet gepland.
- Portable Text renderen (rijke tekst): bij de eerste story die het nodig heeft.

## Keuzes

- **Types via Sanity TypeGen in plaats van handgeschreven types:** de types volgen dan altijd het schema en de query-projecties. De `QueryResultMap` die TypeGen maakt, typeert `client.fetch(QUERY)` automatisch.
- **Queries halen beide talen op, de site kiest:** de projecties geven `{ nl, en }` terug en `taal.ts` kiest de taal. Zo is de regel "geen stille fallback" op één plek getest, en is er geen `coalesce(en, nl)` in de queries. Een test op de queries (met `groq-js` op voorbeelddata) bewaakt dat.
- **Eén lijst verplichte velden per type** (`src/lib/sanity/vertaling.ts`, `VEREIST`), gedeeld door pagina's (`taalPaden`) en links (`padIn`). Daarom bevatten verwijzingen in de queries ook die velden (bijvoorbeeld de samenvatting en de alt-teksten van een gelinkt project). Zo verschijnt een link naar een Engelse pagina alleen als die pagina ook gebouwd wordt. Een Engelse pagina bestaat bovendien alleen naast een volledige Nederlandse versie. Portable Text met alleen lege blokken telt als leeg.
- **Wanneer is een document "vertaald"?** Als alle velden die in het Nederlands verplicht zijn, ook in het Engels gevuld zijn: per type een vaste lijst (bijvoorbeeld bij een project titel, slug, samenvatting en de alt-teksten van de foto's). Ontbreekt er één, dan komt er geen EN-pagina, staat er geen hreflang naar het Engels op de NL-pagina, en komt de pagina niet in de EN-sitemap.
- **`auto=format` in plaats van `<picture>` met aparte AVIF- en WebP-bronnen:** de beeld-API van Sanity kent geen expliciete AVIF-parameter (`fm` ondersteunt alleen jpg, pjpg, png en webp). AVIF kan dus alleen via `auto=format`, waarbij de Sanity-CDN het formaat kiest op basis van de `Accept`-header van de browser. De site linkt rechtstreeks naar `cdn.sanity.io`, dus er zit geen tussencache die die keuze kan verstoren. Dit wijkt af van het plan (`<picture>`), met deze onderbouwing.
- **`@sanity/image-url`** voor de beeld-URL's: die rekent crop en hotspot correct om. Het is een kleine bibliotheek zonder React.
- **Slugbotsingen:** elk type heeft een eigen pad (`/diensten/…`, `/projecten/…`), dus botsingen tussen types zijn niet mogelijk. Alleen vrije pagina's (`pagina`) kunnen botsen met vaste routes. Dat lost de story op die die pagina's bouwt.
