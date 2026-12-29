# Het eigen domein (atelierthomissen.be)

Stappenplan voor #40. Alles hieronder gebeurt één keer.

## 1. Domein registreren (Andy)

- **`atelierthomissen.be`** in het Hostinger-account van Atelier Thomissen, **op naam van Andy** (of zijn onderneming).
- Controleer in hPanel → **Domains** dat het domein **Active** is. Staat er een betaling, registratie of verificatie open, rond die dan eerst af. Een domein dat alleen aan het hostingpakket gekoppeld is, is nog niet geregistreerd.
- Laat de nameservers op die van Hostinger staan. Het domein hoeft niet naar Cloudflare.

## 2. De site op het domein

1. Zet de build-instellingen en omgevingsvariabelen (`hosting.md`).
2. hPanel → **SSL**: certificaat actief, en **Force HTTPS** aan.
3. hPanel → **Redirects**: `www.atelierthomissen.be` naar `https://atelierthomissen.be` (301).

Het adres staat in de code in `SITE_URL` (`src/lib/site.ts`) en in `.github/workflows/deploy.yml`. Een test bewaakt dat beide gelijk zijn. Canonical-links, sitemaps, `robots.txt`, `llms.txt`, Open Graph en structured data gebruiken allemaal `SITE_URL`.

## 3. Diensten bijwerken

- **Turnstile:** `atelierthomissen.be` als hostname van de widget (`aanvraag.md`, stap 2). Zonder werkende Turnstile (site key én geheim gezet) gaat er nooit een bevestigingsmail uit.
- **Resend:** domein verifiëren en `AANVRAAG_AFZENDER` zetten (`aanvraag.md`, "Na het eigen domein").
- **Sanity:** de webhook blijft hetzelfde; wel is het secret `HOSTINGER_API_TOKEN` nodig (`publiceren.md`).

## 4. Controleren

- `https://atelierthomissen.be/` opent, `http://` en `www.` verwijzen door.
- Een testaanvraag: komt de mail aan, en krijgt de aanvrager een bevestiging?
- **Proxy (ontwikkelaar):** `curl -X POST -H 'Origin: https://atelierthomissen.be' -F naam=x https://atelierthomissen.be/aanvraag/` moet status 422 geven. Bij 403 geeft de proxy `x-forwarded-proto` niet door en kunnen oudere browsers het formulier niet versturen.
- **Spamrem (ontwikkelaar):** controleer of Hostinger een zelf meegestuurde `x-forwarded-for` overschrijft. Zo niet, pas dan `src/lib/aanvraag/ip.ts` aan, anders is de limiet per adres te omzeilen.

## 5. Cloudflare opruimen

Pas als stap 4 klopt:

1. Cloudflare → Workers & Pages → `andy-thomissen-website` → **Settings → Domains & Routes** → workers.dev uitzetten. Later kan de hele Worker weg.
2. Cloudflare → My Profile → API Tokens: het deploy-token intrekken.
3. GitHub → Settings → Secrets and variables → Actions: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` en (indien aanwezig) de variabele `CF_BEACON_TOKEN` verwijderen.

**Houd het Cloudflare-account zelf:** Turnstile en Web Analytics draaien daar. De site stond op noindex, dus er gaat geen vindbaarheid verloren.

Daarna: aanmelden bij Google en Bing (#41) en de lanceringschecklist (#42).
