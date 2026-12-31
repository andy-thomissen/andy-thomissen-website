# #42 Lanceringschecklist

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/42
- Epic: lancering
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`
- Status: wacht op Andy

## User story

Als Andy wil ik een gecontroleerde lancering, zodat de site vanaf dag één klopt.

## Acceptatiecriteria

- [ ] Alle CI-poorten groen
- [ ] Content compleet in NL en EN, placeholders weg
- [ ] Formulier end-to-end getest
- [ ] 404/redirects, OG-afbeeldingen, structured data gevalideerd
- [ ] Privacy en colofon compleet
- [ ] Gratis-laagvoorwaarden opnieuw gecontroleerd

Deze criteria worden afgevinkt op de dag van de lancering. Deze story legt de checklist en de automatische poorten klaar.

## Scope

**Wel:**

- `docs/lancering.md`: de checklist, in volgorde. Per punt staat erbij wie het doet en wat de code zelf bewaakt.
- **Lanceringspoort** (`src/lib/lancering.ts`, getest): zodra `VOOR_LANCERING` op `false` staat, faalt een test zolang een van deze blokkades er nog is:
  - `SITE_URL` is geen definitief https-adres (workers.dev, pages.dev, localhost);
  - de juridische teksten bevatten een placeholder tussen haken;
  - de privacyverklaring is nog als concept gemarkeerd.

  Met de hand gecontroleerd door de vlag tijdelijk om te zetten: de test noemt precies de vier huidige blokkades. Samen met de bestaande controle op voorbeeldinhoud (de build faalt) vangt dat de belangrijkste onaffe punten. De bedrijfsgegevens in Sanity (KBO, telefoon, e-mail, werkgebied) bewaakt de poort niet: die staan als handwerk op de checklist.

- **Het formulier in de sitemap:** on-demand pagina's hebben geen HTML-bestand en vielen erbuiten. Na de lancering voegt de build `/aanvraag/` en `/en/request/` toe, met hreflang (`onDemandUrls`, getest).
- De conceptmelding op de privacypagina verdwijnt als de tekst leeg is.

## Afwerking van de gepubliceerde inhoud

- Over Andy en FAQ zijn op 31 december in beide talen gepubliceerd in Sanity. De dynamische leeftijd en de bestaande SEO-titel zijn behouden, zonder de geboortedatum te publiceren.
- De e2e-test verwacht voortaan geen algemene voorbeeldmelding op de startpagina. De build weigert voorbeeldinhoud nog steeds bij een definitieve lancering.
- On-demand pagina's tonen geen algemene voorbeeldmelding meer; het aanvraagformulier houdt zijn afzonderlijke waarschuwing zolang mailverzending ontbreekt. `VOOR_LANCERING` en `noindex` blijven van kracht tot het formulier en de overige lanceringsvoorwaarden zijn geverifieerd.

## Keuzes

- **Geen `x-default` in de sitemap** voor het formulier, net als bij alle andere pagina's in de sitemap; op de pagina zelf staat hij wel.
- **Poort als test, niet als buildfout:** de site kan zo nog altijd gebouwd en bekeken worden, maar CI (en dus de merge naar main) blokkeert.
- **Een end-to-end test van het formulier met echte mail** blijft handwerk: daarvoor zijn de echte Resend- en Turnstile-instellingen nodig. Dat staat op de checklist.
