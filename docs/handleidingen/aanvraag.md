# Aanvraagformulier: eenmalige setup

Het formulier op `/aanvraag/` en `/en/request/` stuurt elke aanvraag per mail naar Andy, met de foto's en schetsen als bijlage. Er wordt niets opgeslagen. Zolang de stappen hieronder niet gedaan zijn, toont het formulier eerlijk dat het nog niet actief is.

Alle waarden komen als **variabelen of secrets bij de Worker** in Cloudflare: dashboard → Compute → Workers & Pages → `andy-thomissen-website` → Settings → Variables and Secrets. Ze blijven bewaard bij elke deploy. Zet ze nooit in Git.

## 1. Resend (mailprovider, gratis laag)

1. Maak met het e-mailadres van Andy een account aan op https://resend.com (gratis: 3.000 mails per maand, 100 per dag).
2. Ga naar API Keys → Create API Key, met de rechten "Sending access".
3. Voeg in Cloudflare toe:
   - `RESEND_API_KEY` (type **Secret**): de API-sleutel;
   - `AANVRAAG_ONTVANGER` (type **Secret**): het e-mailadres van het Resend-account, dus dat van Andy.

**Belangrijk:** `AANVRAAG_ONTVANGER` moet exact het e-mailadres van het Resend-account zijn. Tot het eigen domein geverifieerd is (#40), weigert Resend elk ander adres. Dan krijgt elke aanvrager "niet verzonden" te zien.

Tot het eigen domein geverifieerd is, mag Resend alleen mailen naar het adres van het eigen account. De afzender is dan `onboarding@resend.dev`. Een antwoord op de mail gaat rechtstreeks naar de aanvrager (`reply_to`).

## 2. Turnstile (spambescherming, gratis)

1. In het Cloudflare-dashboard: Turnstile → Add widget, naam "Aanvraagformulier", hostname `andy-thomissen-website.andy-thomissen.workers.dev` (later ook het eigen domein), modus "Managed".
2. Voeg in de Worker toe:
   - `TURNSTILE_SITE_KEY` (type **Text**, openbaar): de site key;
   - `TURNSTILE_SECRET` (type **Secret**): de secret key.

Zonder Turnstile, of zonder JavaScript bij de bezoeker, wordt een aanvraag **niet geweigerd**. Ze komt wel binnen met "[niet geverifieerd]" in het onderwerp. Liever een spamberichtje dan een gemiste klant.

## 3. Extra rem op spam (optioneel)

Het formulier begrenst al op 5 aanvragen per 10 minuten per IP-adres, met een honeypot en een tijdval. Voor een harde grens over alle servers heen kan in het dashboard een **Rate limiting rule** komen (Security → WAF → Rate limiting rules; de gratis laag heeft er één). Bijvoorbeeld: pad `/aanvraag/` of `/en/request/`, methode POST, 5 verzoeken per 10 minuten per IP.

## Testen na de setup

Vul het formulier in met een eigen testaanvraag, eerst met een kleine foto en daarna met een paar grotere foto's (samen rond de 10 MB). Andy hoort binnen een minuut een mail te krijgen.

Komt die niet:

- **Cloudflare → Workers → Logs** toont "Resend weigerde de mail: status …, …", zonder sleutel, adressen of inhoud. Een status 403 betekent meestal dat de ontvanger niet het accountadres is.
- **Resend → Logs** toont de verzendingen.
- Lukt een grote upload niet, dan zit de Worker waarschijnlijk aan zijn CPU-limiet (de gratis laag heeft een krappe CPU-tijd per verzoek). Verlaag dan de bijlagenlimiet in `src/lib/aanvraag/validatie.ts` (`bijlagenTotaalBytes`).

## Privacy

Resend (VS) is verwerker van de aanvraag, en Cloudflare is dat voor Turnstile. Beide moeten in de privacyverklaring staan (#35). Er wordt niets bewaard op de site zelf.

## Later (na het eigen domein, #40)

- Het domein verifiëren in Resend en de afzender aanpassen (bijvoorbeeld `aanvraag@atelierthomissen.be`).
- Een bevestigingsmail aan de aanvrager aanzetten. Dat kan pas met een geverifieerd domein.
