# #31 Verwerking, spambescherming en notificatie

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/31
- Epic: aanvraag
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.5
- Status: wacht op de setup van Resend en Turnstile (`docs/handleidingen/aanvraag.md`)

## User story

Als Andy wil ik elke aanvraag betrouwbaar in mijn mailbox krijgen, met bijlagen en zonder spam, zodat ik geen klant mis.

## Acceptatiecriteria

- [x] Worker-endpoint valideert server-side (#30)
- [x] Turnstile + honeypot + tijdval + rate limiting; zonder token niet weigeren maar markeren als 'niet geverifieerd'
- [ ] Mail aan Andy via transactionele mailprovider (gratis laag), bijlagen als mailbijlage met limieten (code klaar en getest; actief en gemeten zodra Resend is ingesteld)
- [ ] Bevestiging aan aanvrager pas na eigen domein (L1) (bewust nog niet gebouwd, zie keuzes)
- [x] Geen opslag van persoonsgegevens langer dan nodig
- [x] Logica met tests (TDD)

## Scope

**Wel:**

- `src/lib/aanvraag/mail.ts`: de mail aan Andy via Resend. Een tekstmail (geen HTML, dus geen injectie), het onderwerp zonder regeleinden, `reply_to` op de aanvrager en de bijlagen als base64. Bestandsnamen worden opgeschoond: geen pad, geen regeleinden.
- `turnstile.ts`: een server-side controle van het Turnstile-token.
- `begrenzer.ts`: hooguit 5 aanvragen per 10 minuten per IP-adres, per Worker-isolate.
- `behandel.ts`: de volledige keten. Spam wordt stil gedropt. Daarna volgen de rate limit (429), de Turnstile-controle en het versturen. Niet geverifieerd (geen of een fout token, of een verdachte starttijd) betekent: toch versturen, met "[niet geverifieerd]" in het onderwerp. Faalt de provider, dan volgt 422 met "niet verzonden", nooit een valse bedankpagina.
- De Turnstile-widget op het formulier, alleen als `TURNSTILE_SITE_KEY` is ingesteld.
- De handleiding `docs/handleidingen/aanvraag.md` met de eenmalige setup: de Resend-account, de secrets en Turnstile.

## Keuzes

- **Resend** als mailprovider: een gratis laag (3.000 mails per maand) en bijlagen tot 40 MB. Tot het eigen domein geverifieerd is, mag Resend alleen naar het adres van het eigen account mailen, en dat is precies Andy.
- **Geen opslag:** de aanvraag gaat rechtstreeks in de mail en wordt nergens bewaard. Geen R2, geen database en geen logs met inhoud.
- **Geen bevestigingsmail aan de aanvrager** tot het eigen domein (#40). Zonder geverifieerd domein kan Resend niet naar derden mailen.
- **Rate limiting in het geheugen** is per isolate en dus niet waterdicht. De handleiding beschrijft een aanvullende Cloudflare-regel (één gratis regel).
- **Bijlagen en de Worker-limieten** (uit de review): de bijlagen worden één voor één naar base64 omgezet, native waar de runtime dat kan. Of een upload van 15 MB binnen de CPU-tijd van de gratis laag past, moet na de setup gemeten worden (staat in de handleiding). Lukt dat niet, dan gaat de limiet omlaag.
- **Diagnose:** een geweigerde mail wordt gelogd met alleen de status en de foutnaam. Externe aanroepen hebben een timeout: 5 s voor Turnstile, 20 s voor Resend.
- **Rate limiting zonder IP-adres** (geen `cf-connecting-ip`, wat achter Cloudflare niet voorkomt) wordt niet begrensd: liever een spamberichtje dan een gemiste klant. De begrenzer heeft een harde geheugengrens van 1000 adressen.
- **De Turnstile-widget verschijnt alleen als zowel de site key als het geheim zijn ingesteld.**
- **Turnstile laadt een script van Cloudflare** op de formulierpagina, alleen als het is ingesteld. Dat komt in de privacyverklaring (#35).
