# Ontwerp: website Andy Thomissen Schrijnwerk

Datum: 2026-12-12
Status: concept, ter goedkeuring

## 1. Waarom en voor wie

Andy Thomissen is net gestart als zelfstandig schrijnwerker (meubelmaker, interieurbouwer, timmerman) in Veldwezelt (Lanaken, Belgisch Limburg). De website moet twee dingen tegelijk doen:

1. **Lokaal klanten opleveren**: mensen in Lanaken en omgeving die een schrijnwerker zoeken, vinden Andy in Google én worden genoemd door AI-assistenten (ChatGPT, Gemini, Grok, Claude, Perplexity).
2. **Nationaal/internationaal een publiek opbouwen**: Andy maakt YouTube-video's van zijn bouwprojecten (bijvoorbeeld een tafel op aanvraag) en neemt ook verzoekjes en maatwerkopdrachten via internet aan. De site is de thuisbasis van die projecten en de plek waar je een aanvraag doet.

De site moet er uitzonderlijk goed uitzien (referentie: getartcraft.com, met vloeiende scroll, mooie scrollbar en rondzwevende iconen), en Andy moet hem zelf kunnen bijhouden via een CMS. Het bedrijf is een startup: de vaste kosten moeten voorlopig zo dicht mogelijk bij nul blijven.

Op termijn (Fase 2) komen er bedrijfsmodules bij: prijsinschatting/offerte, facturen, betalingen, klantcommunicatie, afspraken/agenda. Die worden nu niet gebouwd, maar de opzet mag ze niet in de weg zitten.

## 2. Doelen, niet-doelen, anti-doelen

**Doelen**

- Hoge vindbaarheid in Google (lokaal: "schrijnwerker Lanaken / Veldwezelt / Limburg"; breed: maatwerkmeubels, projecten) en in generatieve zoekmachines (GEO).
- Een eigen, modern merk met ambachtelijke hints (zwaluwstaartverbinding, handschaaf) en een site die dat merk premium uitdraagt.
- Portfolio en YouTube-projecten als hart van de site.
- Laagdrempelig maatwerk aanvragen, met afmetingen, budgetindicatie en foto's/schetsen.
- Tweetalig: Nederlands (primair) en Engels.
- Andy beheert zelf diensten, projecten, video's, FAQ en reviews.
- Een werkwijze waarin elke user story in GitHub traceerbaar is tot in commits, pull requests en een featuredocument in de repo.

**Niet-doelen (nu)**

- Offertecalculator, facturen, betalingen, agenda, klantportaal (Fase 2, alleen geparkeerd als issues).
- Webshop.
- Frans.
- Eigen server of database.

**Anti-doelen (mislukt, ook al werkt het technisch)**

- Content die alleen via JavaScript verschijnt: AI-crawlers zien dan niets.
- Animaties die de site traag, onrustig of ontoegankelijk maken (slechte Core Web Vitals, geen respect voor `prefers-reduced-motion`).
- Een generieke template-look. Het moet als een eigen merk voelen.
- Verzonnen content: geen nep-reviews, verzonnen projecten of cijfers. Placeholders zijn altijd herkenbaar als placeholder.
- Een cookiebanner die bezoekers wegjaagt, terwijl hij met cookieloze statistieken overbodig is.
- Claude Code die buiten de afgesproken story werkt.

## 3. Randvoorwaarden

- **Hosting**: Cloudflare, gratis laag (commercieel gebruik toegestaan; voorwaarden controleren vóór livegang). Concreet: **Cloudflare Workers met static assets** in plaats van het oudere Cloudflare Pages, omdat Cloudflare nieuwe projecten daarheen leidt en de actuele Astro-adapter daarop gericht is. Git-koppeling met preview-URL's per branch/PR blijft gelijk _(mijn keuze)_. Geen Vercel Hobby, want dat is volgens de voorwaarden alleen voor niet-commercieel gebruik.
- **Accounts**: Cloudflare, Sanity, mailprovider en domeinregistrar staan op naam van Andy. Stappen waarvoor Andy moet inloggen, worden checklists voor Andy _(mijn keuze)_.
- **CMS**: Sanity, gratis laag. Geen Directus (vraagt een eigen server).
- **Talen**: NL (standaard) en EN. Claude Code vertaalt bij elke content-story mee naar het Engels, en Andy leest het na.
- **Adres en werkgebied** (openbaar): Kiezelweg 116, 3620 Veldwezelt (Lanaken), België. Werk op locatie (interieurbouw, timmerwerk, plaatsing) gebeurt regionaal vanuit Veldwezelt. Meubels op maat worden ook verscheept naar klanten verder weg (binnen- en buitenland), met transportkosten voor rekening van de klant.
- **Planning**: geen vaste lanceerdatum. De site gaat live als alle Fase 1-stories af zijn (L3).
- **Repo**: GitHub, account `andy-thomissen`, privé repo `andy-thomissen/andy-thomissen-website`, gekoppeld aan GitHub Project 1 ("Andy Thomissen Website").
- **Commits**: op naam van `Andy Thomissen <368312687+andy-thomissen@users.noreply.github.com>`, ingesteld als lokale Git-config in deze repo. Remote-URL met gebruikersnaam (`https://andy-thomissen@github.com/...`) Inloggen via een repo-lokale credential-helper (`gh auth git-credential`, actief gh-account moet `andy-thomissen` zijn), omdat de Windows Credential Manager bleef hangen en de ontwikkelaar ook een ander GitHub-account gebruikt. Geen globale Git-wijzigingen.
- **Bedrijfsnaam**: werktitel "Andy Thomissen Schrijnwerk". Een definitieve naam en domein volgen. Zie het risico in sectie 8.
- **Belgische wetgeving**: ondernemingsnummer (KBO) en contactgegevens verplicht op de site; AVG/GDPR voor het aanvraagformulier.
- **Organisatieregel**: geen verzonnen feiten, cijfers of reviews in content.

## 4. Overwogen aanpakken

|                 | Aanpak                                                    | Voordelen                                                                                                                                                | Nadelen                                                              |
| --------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| **A (gekozen)** | Astro + Sanity, op Cloudflare (Workers met static assets) | Volledige HTML zonder JS-ballast (ideaal voor SEO/GEO), ingebouwde i18n, sterke beeldpipeline voor een portfolio, nette beheeromgeving voor Andy, gratis | Afhankelijk van de limieten van Sanity's gratis laag                 |
| B               | Astro + git-gebaseerd CMS (Keystatic/Decap)               | Volledig gratis, geen leverancier, alles versiebeheerd                                                                                                   | Andy moet via GitHub inloggen, veel foto's/video's maken de repo log |
| C               | Astro + Storyblok                                         | Visuele editor, prettig voor niet-technische gebruiker                                                                                                   | Krappere gratis laag, meer vendor lock-in                            |

Eerder afgevallen: Directus (vraagt een eigen server, past niet bij "voorlopig gratis"), Next.js (zwaarder dan nodig en minder soepel op Cloudflare), Payload (zwaardere hosting).

**Gekozen: A.** Het portfolio is het hart van de site, en Sanity is daar het sterkst in (één grote foto uploaden, automatisch juiste formaten en uitsneden). Fase 2-modules worden later losse API's (bijvoorbeeld Cloudflare Workers met D1 of een vergelijkbare database). Dat staat los van de CMS-keuze.

## 5. Wat er besloten is

### 5.1 Architectuur

- **Astro** (actuele stabiele versie), standaard statisch gegenereerd (SSG). Server-side alleen waar nodig (formulierafhandeling) via een Cloudflare Worker-endpoint.
- **Sanity** als headless CMS. Studio gehost door Sanity (`*.sanity.studio`), zodat Andy geen lokale tooling nodig heeft _(mijn keuze)_.
- **Publiceren**: een Sanity-webhook triggert een Cloudflare deploy hook/build, waarna de site opnieuw bouwt.
- **Previews**: elke pull request krijgt automatisch een preview-URL via de Cloudflare Git-integratie (Workers Builds).
- **Tweetaligheid**: NL op `/`, EN op `/en/`. Vertaalde slugs. `hreflang` (inclusief `x-default`). In Sanity veld-niveau vertaling: één document per project of dienst met NL- en EN-velden naast elkaar _(mijn keuze: simpeler voor Andy dan aparte documenten per taal)_. Ontbreekt een EN-vertaling, dan wordt die pagina niet in het Engels gepubliceerd. Hij valt dan niet stil terug op Nederlands.

### 5.2 Design en beleving

- Eigen merk: modern, met ambachtelijke hints (zwaluwstaartverbinding, handschaaf, houtnerf, krullen).
- **Bewegingslaag** als progressive enhancement bovenop volledige HTML:
  - vloeiende scroll (bijvoorbeeld Lenis, af te wegen tegen native CSS);
  - gestileerde scrollbar en/of scrollvoortgang;
  - zwevende iconen (handgereedschap- en houtverbinding-iconen uit de eigen iconset) die op scroll reageren;
  - CSS scroll-driven animations en View Transitions waar de browser dat ondersteunt.
- Alles valt weg of wordt rustig bij `prefers-reduced-motion`. Geen layoutverschuiving (CLS) door animaties.
- Moderne HTML/CSS: container queries, `:has()`, cascade layers, `color-mix()`/OKLCH-kleuren, design tokens als custom properties, fluid typografie met `clamp()`, `<dialog>`, popover API, native lazy loading, AVIF/WebP.
- Toegankelijkheid: WCAG 2.2 AA als ondergrens.

### 5.3 Content-model (Sanity)

- **Dienst**: naam, korte en lange omschrijving, kenmerkende projecten, FAQ, iconen.
- **Project**: titel, samenvatting, bouwverhaal, materialen, afmetingen (optioneel), categorie/dienst, foto's met alt-tekst, YouTube-video (optioneel), locatie (optioneel, op plaatsniveau), datum, "op aanvraag" ja/nee.
- **Video**: YouTube-ID, titel, beschrijving, duur, uploaddatum, gekoppeld project.
- **FAQ-item**, **Review** (alleen echte reviews, met bron en datum), **Regio** (voor lokale pagina's), **Pagina** (vrije pagina's zoals "Over Andy" en "Werkwijze"), **Site-instellingen** (bedrijfsgegevens, KBO-nummer, adres en werkgebied, socials en YouTube-kanaal, openingstijden).

### 5.4 Pagina's

Home, Diensten (overzicht + detail), Projecten/portfolio (overzicht met filter + detail), Video's, Over Andy, Werkwijze, FAQ, Maatwerk aanvragen, Contact, Regiopagina's (Lanaken en omgeving), Privacyverklaring, Colofon/juridisch, 404.

### 5.5 Aanvraag op maat

- Formulier: type opdracht, omschrijving, afmetingen, budgetindicatie (bandbreedtes), gewenste termijn, plaats/land (met melding dat bij verzending de transportkosten voor de klant zijn), foto's/schetsen uploaden, contactgegevens, toestemming privacyverklaring.
- Spambescherming: Cloudflare Turnstile + honeypot.
- Afhandeling: een Worker-endpoint valideert de aanvraag en mailt Andy via een transactionele mailprovider met gratis laag, met de bijlagen als mailbijlage (beperkt aantal en grootte). Geen R2, omdat R2 ook in de gratis laag een betaalmethode vraagt _(mijn keuze)_. De bevestiging aan de aanvrager vraagt een geverifieerd verzenddomein en gaat dus pas aan na L1. Tot dan krijgt alleen Andy een mail. De keuze voor de provider ligt bij de bouwer.
- Zonder JavaScript is er geen Turnstile-token. Zo'n aanvraag wordt niet geweigerd, maar gecontroleerd met honeypot, tijdval en rate limiting, en in de mail aan Andy gemarkeerd als "niet geverifieerd" _(mijn keuze: liever een spamberichtje dan een gemiste klant)_.
- Werkt zonder JavaScript (gewone POST). JavaScript voegt alleen validatie en betere UX toe.

### 5.6 YouTube

- Privacyvriendelijke embeds (facade/lite embed via `youtube-nocookie.com`, laadt pas na klik), dus geen cookies vooraf.
- `VideoObject` structured data per video. Projecten en video's linken naar elkaar. Het kanaal staat in `sameAs`.

### 5.7 SEO

- Unieke title/description per pagina, canonical, `hreflang`, XML-sitemap per taal, `robots.txt`, Open Graph/Twitter cards (automatisch gegenereerde OG-afbeeldingen in de huisstijl), breadcrumbs, schone URL's, interne links tussen diensten, projecten en regio's.
- Performancebudget: Lighthouse ≥ 95 op Performance/SEO/Best Practices/Accessibility op mobiel, LCP < 2,5 s, CLS < 0,1, INP < 200 ms.
- Regiopagina's alleen met echte, unieke inhoud (geen doorgeefluik-pagina's met alleen een plaatsnaam).

### 5.8 GEO (vindbaarheid in AI-assistenten)

- Alle content staat als server-gerenderde HTML met semantische structuur (`<article>`, `<section>`, koppen, `<dl>` voor feiten).
- Structured data (JSON-LD): `HomeAndConstructionBusiness`/`LocalBusiness` met het volledige adres, `geo` en `sameAs`. `areaServed`: de regio voor werk op locatie; voor meubels op maat ook verzending (via `Service`/`Offer` met `areaServed` breder en een vermelding van verzending), `Person` (Andy), `Service` per dienst, `CreativeWork` per project, `VideoObject`, `FAQPage`, `BreadcrumbList`, `WebSite`.
- `llms.txt` (en eventueel `llms-full.txt`), gegenereerd uit de CMS-content.
- `robots.txt` laat AI-crawlers bewust toe (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended en dergelijke). Cloudflare's AI-botblokkering expliciet uitzetten.
- Citeerbare blokken: korte feitelijke antwoorden (FAQ), "in het kort"-samenvattingen bovenaan diensten en projecten, consistente bedrijfsgegevens (NAP) overal.
- Bing Webmaster Tools aanmelden (de zoekresultaten van ChatGPT leunen deels op Bing).

### 5.9 Privacy en juridisch

- Cookieloze statistieken (Cloudflare Web Analytics), dus geen cookiebanner nodig zolang er geen tracking bijkomt.
- Privacyverklaring (formulier, YouTube-facade, analytics), colofon met ondernemingsnummer, adres en contact.

### 5.10 Werkwijze met GitHub, superpowers en Claude Code

- **GitHub Project 1** is het bord. Elke user story is een issue met:
  - het label van de epic (`epic:merk`, `epic:fundament`, ...);
  - een milestone (`Fase 1 – Lancering`, `Fase 2 – Bedrijfsmodules`);
  - de velden Status/Priority op het bord.
- **Een story oppakken**:
  1. Branch `feature/<issue#>-<slug>`.
  2. Brainstorm/uitwerking met superpowers. De spec wordt `docs/features/<issue#>-<slug>.md` (in plaats van het standaardpad van superpowers). Het implementatieplan komt in `docs/features/<issue#>-<slug>.plan.md`.
  3. Een regel in `docs/features/INDEX.md` (issue#, titel, status, link).
  4. Bouwen, met commits die naar `#<issue#>` verwijzen.
  5. Een pull request met `Closes #<issue#>` en een link naar het featuredocument.
  6. Een preview-deploy, review, merge.
- **CLAUDE.md** bevat:
  - projectdoel en randvoorwaarden (kort);
  - techstack en commando's;
  - werkafspraken (alleen binnen de actieve story werken, alles daarbuiten wordt een nieuw issue; branch-, commit- en PR-conventies; `gh auth status` controleren op account `andy-thomissen` vóór GitHub-acties);
  - kwaliteitsregels (performancebudget, a11y, reduced motion, geen verzonnen content);
  - een `@docs/features/INDEX.md`-import.

  Niet alle featuredocumenten worden standaard ingeladen, alleen de index. Het document van de actieve story leest Claude bij aanvang. Zo blijft de context klein, maar zijn alle afgesproken kaders bekend.

- **Kwaliteitspoort in CI** (GitHub Actions op elke PR): build, typecheck, lint, unit tests (Vitest), e2e/smoke en toegankelijkheid (Playwright + axe), Lighthouse CI met de budgetten uit 5.7, validatie van structured data.

## 6. Backlog (user stories voor GitHub)

Formaat per issue: user story, acceptatiecriteria, afhankelijkheden. Hieronder per epic in bouwvolgorde. Nummering hier is werknummering; de echte nummers worden de GitHub-issuenummers.

### Epic 0 – Merk en huisstijl (`epic:merk`)

**M1. Merkfundament en tone of voice**
Als Andy wil ik een helder merkverhaal en een vaste toon, zodat alles wat ik publiceer herkenbaar als mijn merk voelt.

- Merkessentie, positionering (modern vakmanschap met respect voor oud handwerk), kernwaarden, doelgroepen (lokaal particulier, online maatwerkklant, YouTube-kijker).
- Tone of voice NL en EN met do's en don'ts en voorbeeldzinnen.
- Werktitel "Andy Thomissen Schrijnwerk", plus 3–5 alternatieve naamvoorstellen met een eerste beschikbaarheidscheck van het .be/.com-domein en de YouTube-handle (geen juridisch merkonderzoek).
- Opgeleverd als `docs/brand/merk.md`.

**M2. Logo**
Als Andy wil ik een sterk, modern logo met een ambachtelijke hint, zodat mijn bedrijf er vanaf dag één professioneel uitziet.

- 3 concepten (bijvoorbeeld beeldmerk gebaseerd op een zwaluwstaartverbinding, een schaafkrul, een monogram AT), uitgewerkt als SVG en beoordeeld op een moodpagina.
- Na keuze: definitief logo in varianten (horizontaal, gestapeld, beeldmerk los, monochroom licht/donker), favicon/app-icons, YouTube-profielfoto en -banner.
- Werkt op 16 px (favicon) en groot.
- Afhankelijk van M1.

**M3. Kleur, typografie en design tokens**
Als ontwikkelaar wil ik vastgelegde design tokens, zodat de hele site consistent is en het merk makkelijk aan te passen blijft.

- Palet in OKLCH (houttinten + een modern contrastaccent), getest op WCAG AA-contrast.
- Typografie: display- en tekstfont (zelf gehost, licentie geschikt voor web), fluid type scale.
- Spacing, radii, schaduwen, motion-tokens (duur, easing).
- Als CSS custom properties in `src/styles/tokens.css`, plus documentatie.

**M4. Iconset en illustraties**
Als bezoeker wil ik herkenbare ambachtelijke iconen, zodat de site karakter heeft en de zwevende iconen bij het merk horen.

- Eigen SVG-iconset (minimaal 16): schaaf, beitel, zwaag, winkelhaak, duimstok, lijmklem, zwaluwstaart, pen-gatverbinding, houtnerf, schaafkrul, enzovoort.
- Eén lijnstijl, toegankelijk (decoratief = `aria-hidden`).

**M5. Brandguide-pagina**
Als Andy wil ik één pagina met al mijn merkregels, zodat ik (of een drukker of designer) het merk later goed toepast.

- Interne route `/brand` (noindex) of een document met logo, kleuren, typografie, iconen en de do's en don'ts.

### Epic 1 – Fundament (`epic:fundament`)

**F1. Repository en projectopzet**
Als ontwikkelaar wil ik een schone Astro-projectopzet in GitHub, zodat elke story op hetzelfde fundament bouwt.

- Astro + TypeScript (strict), pnpm, ESLint, Prettier, Vitest, Playwright.
- Lokale Git-config (naam en no-reply-adres van Andy), remote met de gebruikersnaam.
- README met setup.

**F2. CLAUDE.md en de featurewerkwijze**
Als ontwikkelaar wil ik dat Claude Code de projectkaders en features altijd kent, zodat er nooit buiten de story gewerkt wordt.

- CLAUDE.md volgens 5.10, `docs/features/INDEX.md`, een sjabloon `docs/features/_TEMPLATE.md`.
- Issue- en PR-templates in `.github/` (PR-template vraagt naar het issue# en het featuredocument).

**F3. Cloudflare-hosting en previews**
Als ontwikkelaar wil ik dat elke push automatisch online komt, zodat ik en Andy elke wijziging kunnen bekijken.

- Productie vanaf `main` op een `*.workers.dev`-adres, preview-URL per PR.
- Environment variables gedocumenteerd.
- AI-botblokkering in Cloudflare staat uit.

**F4. CI-kwaliteitspoort**
Als ontwikkelaar wil ik automatische controles op elke PR, zodat kwaliteit niet afhangt van onthouden.

- GitHub Actions: build, typecheck, lint, tests, axe, Lighthouse CI met budgetten. Een PR is pas te mergen als alles groen is (branch protection op `main`).

**F5. Basislayout en i18n-routing**
Als bezoeker wil ik de site in het Nederlands of Engels kunnen bekijken, zodat ik hem in mijn taal kan lezen.

- Astro i18n: NL op `/`, EN op `/en/`, taalwisselaar die naar de vertaalde pagina gaat.
- Basislayout met `<head>`-component (meta, hreflang, canonical), header, footer, skip-link, 404 per taal.
- UI-teksten (knoppen, labels) in vertaalbestanden.

### Epic 2 – CMS (`epic:cms`)

**C1. Sanity-project en Studio**
Als Andy wil ik inloggen in een eigen beheeromgeving, zodat ik zelf content kan beheren.

- Sanity-project (gratis laag), Studio gehost op `*.sanity.studio`, Andy als beheerder, structuur van de Studio in het Nederlands.

**C2. Content-schema's**
Als Andy wil ik diensten, projecten, video's, FAQ, reviews, regio's, pagina's en bedrijfsgegevens kunnen invullen in NL en EN, zodat de hele site uit het CMS komt.

- Schema's volgens 5.3, veld-niveau vertaling, verplichte alt-teksten, validatie (lengte van meta-teksten, verplichte velden).
- Previews/thumbnails in de Studio.

**C3. Data ophalen en beelden**
Als ontwikkelaar wil ik getypeerde queries en een beeldcomponent, zodat pagina's betrouwbaar en snel renderen.

- GROQ-queries met gegenereerde types, responsive beeldcomponent (srcset, AVIF/WebP, hotspot, LQIP-placeholder).

**C4. Publiceren = live**
Als Andy wil ik dat de site vanzelf bijwerkt als ik op Publiceren klik, zodat ik geen ontwikkelaar nodig heb.

- Sanity-webhook naar een Cloudflare deploy hook. Binnen enkele minuten live. Gedocumenteerd.

**C5. Handleiding voor Andy**
Als Andy wil ik een korte handleiding, zodat ik weet hoe ik een project met foto's en een video toevoeg.

- `docs/handleiding-cms.md` (NL), met schermafbeeldingen.

### Epic 3 – Design system en beleving (`epic:design`)

**D1. Componentenbibliotheek**
Als ontwikkelaar wil ik herbruikbare componenten op basis van de tokens, zodat pagina's snel en consistent te bouwen zijn.

- Knoppen, links, kaarten (project/dienst), sectieheaders, beeldgalerij met lightbox (`<dialog>`), citaat/review, FAQ-accordion (`<details>`), call-to-action-blok, breadcrumbs, formuliervelden.
- Een demopagina `/styleguide` (noindex).

**D2. Vloeiende scroll en scrollbar**
Als bezoeker wil ik een soepele, verfijnde scrollervaring, zodat de site premium aanvoelt.

- Smooth scroll (bijvoorbeeld Lenis) of native, met afweging vastgelegd. Gestileerde scrollbar en/of voortgangsindicator in de huisstijl.
- Uit bij `prefers-reduced-motion`. Ankers, toetsenbord en screenreaders blijven werken.

**D3. Zwevende iconen**
Als bezoeker wil ik ambachtelijke iconen die subtiel rondzweven en op scroll reageren, zodat de site levendig en eigen voelt.

- Iconen uit M4, parallax/drift op scroll en muis. Geen CLS, geen negatieve impact op INP/LCP (gemeten).
- Statisch bij reduced motion, decoratief verborgen voor screenreaders.

**D4. Pagina-overgangen en scroll-animaties**
Als bezoeker wil ik vloeiende overgangen tussen pagina's en secties, zodat de site als één geheel voelt.

- View Transitions (cross-document), scroll-driven reveal-animaties in CSS met fallback.

### Epic 4 – Pagina's (`epic:paginas`)

**P1. Home**
Als bezoeker wil ik op de homepage meteen zien wie Andy is, wat hij maakt en hoe ik iets aanvraag, zodat ik snel beslis om verder te kijken.

- Hero met merk en bewegingslaag, diensten, uitgelichte projecten, nieuwste video, werkwijze in het kort, reviews (als die er zijn), CTA "Laat iets op maat maken".

**P2. Diensten (overzicht + detail)**
Als bezoeker wil ik per dienst lezen wat Andy doet, zodat ik weet of hij mijn klus kan doen.

- Detailpagina met "in het kort"-samenvatting, uitleg, gerelateerde projecten, FAQ, CTA.

**P3. Projecten (overzicht + detail)**
Als bezoeker wil ik Andy's werk bekijken en filteren, zodat ik vertrouwen krijg in zijn vakmanschap.

- Overzicht met filter per dienst/categorie (werkt zonder JS via URL's). Detail met galerij, bouwverhaal, materialen, video, gerelateerde projecten, CTA "zoiets ook laten maken?".

**P4. Over Andy en Werkwijze**
Als bezoeker wil ik weten wie Andy is en hoe een opdracht verloopt, zodat ik weet wat ik kan verwachten.

**P5. FAQ en Contact**
Als bezoeker wil ik snel antwoord op veelgestelde vragen en kunnen zien hoe ik Andy bereik, zodat ik niet hoef te zoeken.

- Contact met NAP-gegevens, werkgebied, kaart (statische afbeelding of klik-om-te-laden), KBO-nummer.

**P6. Regiopagina's**
Als iemand uit Lanaken en omgeving wil ik zien dat Andy in mijn buurt werkt, zodat ik een lokale vakman vind.

- Template voor regio's uit het CMS. Alleen publiceren met unieke inhoud (lokale projecten, werkgebied).

**P7. Content-intake met Andy**
Als Andy wil ik dat mijn echte gegevens, foto's en teksten op de site komen, zodat de site klopt en geloofwaardig is.

- Checklist van benodigde input (diensten, bio, foto's, KBO, adres/werkgebied, eerste projecten). Content ingevoerd in Sanity, placeholders verwijderd.

### Epic 5 – Maatwerk aanvragen (`epic:aanvraag`)

**A1. Aanvraagformulier**
Als potentiële klant wil ik mijn wens met afmetingen, budget en foto's doorgeven, zodat Andy een goede eerste inschatting kan maken.

- Velden volgens 5.5, werkt zonder JS, duidelijke validatie en foutmeldingen, toegankelijk, NL/EN.

**A2. Verwerking, spambescherming en notificatie**
Als Andy wil ik aanvragen betrouwbaar in mijn mailbox krijgen zonder spam, zodat ik geen klant mis.

- Worker-endpoint, Turnstile + honeypot, bijlagen (limieten voor grootte en type), mail aan Andy, bevestiging aan de aanvrager, foutafhandeling.
- Geen opslag van persoonsgegevens langer dan nodig (vastgelegd in de privacyverklaring).

### Epic 6 – YouTube (`epic:youtube`)

**Y1. Privacyvriendelijke video-embed**
Als bezoeker wil ik video's op de site bekijken zonder dat ik vooraf getrackt word, zodat de site snel en privacyvriendelijk blijft.

- Facade-component, `youtube-nocookie`, laadt pas na klik.

**Y2. Video's en projecten koppelen**
Als kijker wil ik vanuit een video het bijbehorende project zien (en andersom), zodat ik het hele verhaal krijg.

- Video-overzichtspagina, koppeling in beide richtingen, `VideoObject`-data.

**Y3. Kanaal-kruisbestuiving**
Als Andy wil ik dat mijn YouTube-kanaal en mijn site elkaar versterken, zodat kijkers klant worden en andersom.

- Checklist voor YouTube-beschrijvingen (link naar projectpagina, aanvraaglink), kanaal in `sameAs`, abonneer-CTA op de site.

### Epic 7 – SEO (`epic:seo`)

**S1. Technische SEO-basis**

- Meta, canonical, hreflang, sitemaps per taal, robots.txt, OG/Twitter cards met gegenereerde OG-afbeeldingen, breadcrumbs.

**S2. Performancebudget bewaken**

- Lighthouse CI-budgetten uit 5.7 hard in CI. Rapport per PR.

**S3. Keyword- en contentplan**
Als Andy wil ik weten over welke onderwerpen ik moet schrijven en filmen, zodat ik gevonden word op zoekopdrachten die klanten opleveren.

- Zoektermen lokaal en breed (NL/EN), koppeling aan pagina's, projecten en video-onderwerpen. Opgeleverd als document. Volumes alleen met bronvermelding.

### Epic 8 – GEO (`epic:geo`)

**G1. Structured data**

- JSON-LD volgens 5.8 op alle relevante pagina's, gegenereerd uit het CMS, gevalideerd in CI (schema-validatie) en met de Rich Results Test.

**G2. llms.txt en AI-crawlers**

- `llms.txt` (+ `llms-full.txt`) automatisch uit de content, robots.txt met expliciete toegang voor AI-crawlers, controle dat Cloudflare ze niet blokkeert.

**G3. Citeerbare content**

- "In het kort"-blokken, feitelijke FAQ's, consistente NAP-gegevens. Een checklist voor Andy om entiteitsgegevens overal gelijk te houden (Google Bedrijfsprofiel, YouTube, socials, KBO).

### Epic 9 – Juridisch en metingen (`epic:juridisch`)

**J1. Privacyverklaring en colofon**

- NL/EN, met formulier, YouTube-facade en analytics. Colofon met KBO-nummer. (Tekst als concept. Andy blijft eindverantwoordelijk; eventueel juridisch laten nalezen.)

**J2. Cookieloze statistieken**

- Cloudflare Web Analytics, geen cookies, dus geen cookiebanner nodig.

### Epic 10 – Lancering (`epic:lancering`)

**L1. Naam en domein**
Als Andy wil ik mijn definitieve bedrijfsnaam en domein vastleggen, zodat ik niet later hoef te verhuizen.

- Besluit over de naam (zie M1), domein kopen (.be, eventueel .com), koppelen aan Cloudflare, redirects vanaf het tijdelijke adres.

**L2. Zoekmachines en profielen aanmelden**

- Google Search Console, Bing Webmaster Tools, sitemaps indienen, Google Bedrijfsprofiel aanmaken/koppelen (checklist voor Andy).

**L3. Launch-checklist**

- Alle CI-poorten groen, content compleet in NL/EN, formulier end-to-end getest, 404/redirects, OG-afbeeldingen, structured data gevalideerd, privacy compleet.

### Fase 2 – Geparkeerd (`fase-2`, milestone Fase 2, alleen titel en korte omschrijving)

- Prijsinschatting/offertecalculator voor maatwerk
- Offertes opstellen en versturen
- Facturen
- Online betalingen
- Klantcommunicatie (berichten per opdracht)
- Afspraken- en agendamodule
- Klantportaal (status van opdracht, foto-updates)
- API-architectuur voor bedrijfsmodules (Workers + database, authenticatie)

## 7. Eerste stappen na goedkeuring

1. Repo aanmaken en koppelen, labels en milestones aanmaken, alle issues uit sectie 6 aanmaken op Project 1 (er bestaan nog geen issues).
2. F1 en F2 bouwen, zodat de werkwijze per story (5.10) draait.
3. Daarna per story: eigen spec en plan in `docs/features/`. Er komt geen masterplan voor de hele backlog.

## 8. Wat bij de bouwer ligt

- Exacte versies van libraries, de keuze tussen Lenis en native smooth scroll, de mailprovider voor formuliermeldingen, R2 versus mailbijlagen, de mappenstructuur binnen `src/`, de teststrategie per story (met TDD voor logica zoals formulierverwerking, structured data en i18n-helpers).
- De visuele uitwerking binnen de merkregels uit Epic 0.

## 9. Risico's en open punten

- **Naam en domein**: zolang de naam niet definitief is, draait de site op een tijdelijk Cloudflare-adres. Een domein- of naamwissel na lancering kost vindbaarheid. Advies: L1 afronden vóór de publieke lancering en de YouTube-promotie.
- **Limieten van gratis lagen** (Sanity, Cloudflare, mailprovider) kunnen veranderen. Controleren vóór lancering en bij groei.
- **Echte content**: de site staat of valt met echte foto's en projecten van Andy (P7). Zonder die content geen publieke lancering.
- **Logo/merk door AI ontworpen**: een goed startpunt, maar geen juridisch merkonderzoek. Advies: vóór drukwerk of belettering een eenvoudige merkcheck (BOIP) laten doen.
