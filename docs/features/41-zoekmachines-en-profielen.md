# #41 Zoekmachines en profielen aanmelden

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/41
- Epic: lancering
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`
- Status: wacht op Andy

## User story

Als Andy wil ik bij Google en Bing bekend zijn, zodat mijn site snel geïndexeerd wordt.

## Acceptatiecriteria

- [ ] Google Search Console en Bing Webmaster Tools, sitemaps ingediend
- [x] Google Bedrijfsprofiel aangemaakt en gekoppeld (checklist voor Andy: `docs/content/zoekmachines.md`; het aanmaken zelf doet Andy)

## Scope

**Wel:** `docs/content/zoekmachines.md`, een checklist voor Andy:

- Search Console via een DNS-verificatie in Cloudflare, en de sitemap indienen;
- Bing via import uit Search Console;
- het Google Bedrijfsprofiel met dezelfde NAP-gegevens als in `entiteit.md`, en de link terug in de Studio (`sameAs`);
- de controle na een week of twee.

**Niet:** het aanmelden zelf. Dat gebeurt met de accounts van Andy en kan pas na het eigen domein (#40) en de lancering (#42).

## Keuzes

- **Verificatie via DNS** (een "domeinproperty") in plaats van een meta-tag in de code: één verificatie dekt alle adressen (met en zonder www, http en https), en er is geen code voor nodig.
- **Aanmelden na de lancering:** zolang de site op noindex staat, heeft indexering aanvragen geen zin.
