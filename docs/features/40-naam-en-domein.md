# #40 Naam en domein

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/40
- Epic: lancering
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`
- Status: in uitvoering

## User story

Als Andy wil ik mijn definitieve bedrijfsnaam en domein vastleggen, zodat ik niet later hoef te verhuizen.

## Acceptatiecriteria

- [ ] Besluit over de bedrijfsnaam (input uit merkfundament): voorstel "Atelier Thomissen" staat in #5; Andy bevestigt
- [ ] Domein gekocht (.be, eventueel .com) op naam van Andy
- [ ] Site live bij Hostinger op het eigen domein; het tijdelijke workers.dev-adres uit (was: gekoppeld aan Cloudflare)
- [ ] Verzenddomein geverifieerd bij de mailprovider; bevestigingsmail aan aanvrager aan (de code staat klaar, zie hieronder)

## Scope

**Wel (wat zonder Andy kan):**

- **Bevestigingsmail aan de aanvrager** (getest). Ze staat aan zodra de omgevingsvariabele `AANVRAAG_AFZENDER` een geldige afzender op het geverifieerde domein bevat. Tot dan verandert er niets. Wat ze doet:
  - de mail aan Andy komt van die afzender;
  - de aanvrager krijgt een korte bevestiging in de taal van het formulier;
  - die bevestiging gaat alleen uit na een geslaagde Turnstile-controle en als de aanvraag niet verdacht is, zodat het formulier geen relais naar vreemde adressen wordt;
  - de mail is een vaste tekst zonder iets wat de aanvrager invulde, ook zonder naam (uit de review: anders kan iemand via het naamveld een eigen boodschap naar een vreemd adres laten sturen);
  - ze wacht hooguit 8 s op Resend, korter dan de mail aan Andy;
  - zonder werkende Turnstile gaat er nooit een bevestiging uit; dat staat in de handleidingen;
  - een mislukte bevestiging maakt de aanvraag niet ongedaan.
- `docs/handleidingen/domein.md`: het stappenplan van naam tot controle (registreren, site op het domein, diensten bijwerken, controleren, Cloudflare opruimen).
- `docs/handleidingen/aanvraag.md`: de setup van de afzender.
- De privacyverklaring noemt de mogelijke ontvangstbevestiging via Resend.

**Niet:** het domein kopen en de accounts instellen. Dat doet Andy: het kost geld en gebeurt op zijn naam.

## Keuzes

- **Hosting van Cloudflare naar Hostinger (afwijking van het ontwerp, besluit van de gebruiker op 2026-12-29).** Er is al een hostingpakket met het domein bij Hostinger. Gevolgen:
  - `@astrojs/node` (standalone) in plaats van `@astrojs/cloudflare`; de Cloudflare-build kan bij Hostinger niet draaien;
  - alle pakketten worden meegebundeld (`noExternal`), zodat de server ook zonder `node_modules` start;
  - de Engelse 404 is een on-demand route, want de Node-server kent maar één `404.html`. Een onbekend Engels adres met een extensie (`/en/oud.html`) krijgt de Nederlandse 404;
  - de instellingen van het formulier zijn omgevingsvariabelen bij Hostinger;
  - Hostinger bouwt zelf bij elke push naar `main`. `deploy.yml` start alleen nog een build na publiceren in Sanity, met de Hostinger-CLI (vaste versie met controlesom);
  - Cloudflare blijft in gebruik voor Turnstile en eventueel Web Analytics.

- **Redirect van het tijdelijke adres:** niet in code. Het workers.dev-adres stond op noindex, dus er is geen vindbaarheid om over te zetten. Na de verhuizing gaat het uit in het dashboard, zodat de site op één adres bestaat.
- **Bevestiging alleen na verificatie:** liever een echte aanvrager zonder bevestiging (bijvoorbeeld als Turnstile even faalt) dan een formulier dat spam naar willekeurige adressen kan sturen. Andy krijgt de aanvraag in elk geval.
- **Geen antwoordadres** in de bevestiging: het persoonlijke adres van Andy blijft privé. Andy antwoordt vanuit zijn eigen mail op de aanvraag.
