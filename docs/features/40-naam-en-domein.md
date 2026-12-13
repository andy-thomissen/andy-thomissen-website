# #40 Naam en domein

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/40
- Epic: lancering
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`
- Status: wacht op Andy

## User story

Als Andy wil ik mijn definitieve bedrijfsnaam en domein vastleggen, zodat ik niet later hoef te verhuizen.

## Acceptatiecriteria

- [ ] Besluit over de bedrijfsnaam (input uit merkfundament): voorstel "Atelier Thomissen" staat in #5; Andy bevestigt
- [ ] Domein gekocht (.be, eventueel .com) op naam van Andy
- [ ] Gekoppeld aan Cloudflare, redirects vanaf het tijdelijke adres
- [ ] Verzenddomein geverifieerd bij de mailprovider; bevestigingsmail aan aanvrager aan (de code staat klaar, zie hieronder)

## Scope

**Wel (wat zonder Andy kan):**

- **Bevestigingsmail aan de aanvrager** (getest). Ze staat aan zodra de Cloudflare-variabele `AANVRAAG_AFZENDER` een geldige afzender op het geverifieerde domein bevat. Tot dan verandert er niets. Wat ze doet:
  - de mail aan Andy komt van die afzender;
  - de aanvrager krijgt een korte bevestiging in de taal van het formulier;
  - die bevestiging gaat alleen uit na een geslaagde Turnstile-controle en als de aanvraag niet verdacht is, zodat het formulier geen relais naar vreemde adressen wordt;
  - de mail is een vaste tekst zonder iets wat de aanvrager invulde, ook zonder naam (uit de review: anders kan iemand via het naamveld een eigen boodschap naar een vreemd adres laten sturen);
  - ze wacht hooguit 8 s op Resend, korter dan de mail aan Andy;
  - zonder werkende Turnstile gaat er nooit een bevestiging uit; dat staat in de handleidingen;
  - een mislukte bevestiging maakt de aanvraag niet ongedaan.
- `docs/handleidingen/domein.md`: het stappenplan van naam tot controle (kopen, Cloudflare, custom domain, www-redirect, code, workers.dev uit, Turnstile, Resend, Web Analytics).
- `docs/handleidingen/aanvraag.md`: de setup van de afzender.
- De privacyverklaring noemt de mogelijke ontvangstbevestiging via Resend.

**Niet:** het domein kopen en de accounts instellen. Dat doet Andy: het kost geld en gebeurt op zijn naam.

## Keuzes

- **Redirect van het tijdelijke adres:** niet in code. Het workers.dev-adres stond op noindex, dus er is geen vindbaarheid om over te zetten. Na de verhuizing gaat het uit in het dashboard, zodat de site op één adres bestaat.
- **Bevestiging alleen na verificatie:** liever een echte aanvrager zonder bevestiging (bijvoorbeeld als Turnstile even faalt) dan een formulier dat spam naar willekeurige adressen kan sturen. Andy krijgt de aanvraag in elk geval.
- **Geen antwoordadres** in de bevestiging: het persoonlijke adres van Andy blijft privé. Andy antwoordt vanuit zijn eigen mail op de aanvraag.
