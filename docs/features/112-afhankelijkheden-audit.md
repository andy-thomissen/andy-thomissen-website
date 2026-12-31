# #112 Afhankelijkheden-audit

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/112
- Status: in uitvoering

## Scope

- Alleen-lezen `pnpm audit` van de productie- en ontwikkelafhankelijkheden in de workspace via GitHub Actions.
- Alleen aantallen per ernst in de openbare workflowlog en samenvatting; geen geheimen, automatische updates of gewijzigde versies.
- De scan omvat ook de Sanity Studio. De cijfers zijn niet rechtstreeks vergelijkbaar met het Hostinger-overzicht voor de website.
- Bij ontbrekende of onleesbare scanresultaten faalt de audit. Gevonden meldingen worden gerapporteerd; een aparte wijziging met tests is nodig voor de oplossing.

## Acceptatiecriteria

- [ ] Audit succesvol uitgevoerd voor beide categorieën.
- [ ] Bevindingen beoordeeld en de benodigde updates afzonderlijk gepland.
