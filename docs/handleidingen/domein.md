# Naar het eigen domein (atelierthomissen.be)

Stappenplan voor #40. De site draait nu op `andy-thomissen-website.andy-thomissen.workers.dev`. Alles hieronder gebeurt één keer. Volg de volgorde: elke stap bouwt op de vorige.

## 1. Naam bevestigen (Andy)

De merknaam is **Atelier Thomissen** ("schrijnwerk & maatmeubelen"), vastgelegd in het merkfundament (#5, `docs/brand/merk.md`). Andy bevestigt die naam vóór het domein gekocht wordt; een andere naam betekent ook een ander domein, logo en teksten.

## 2. Domein kopen (Andy)

- **`atelierthomissen.be`**, eventueel ook `atelierthomissen.com` (om het te beschermen; het verwijst dan door).
- **Op naam van Andy** (of zijn onderneming), met zijn eigen account bij de registrar. Niet op naam van een bouwer of bureau.
- Bij een Belgische registrar, of bij Cloudflare Registrar als die `.be` aanbiedt (dat was niet zeker bij het schrijven; controleer het). Er is een kleine jaarlijkse kost; vergelijk de prijzen voor de verlenging, niet alleen het eerste jaar.

## 3. Domein naar Cloudflare (gratis)

1. Cloudflare-dashboard → **Add a domain** → `atelierthomissen.be`, gratis plan.
2. Cloudflare toont twee nameservers. Zet die bij de registrar in plaats van de standaard-nameservers.
3. Wacht tot Cloudflare het domein "Active" noemt (meestal binnen enkele uren).

## 4. De site op het domein

1. Workers & Pages → `andy-thomissen-website` → **Settings → Domains & Routes → Add → Custom domain**: `atelierthomissen.be`. Herhaal voor `www.atelierthomissen.be`.
2. **www naar zonder www:** Rules → Redirect Rules → sjabloon "Redirect from WWW to root" (301).
3. **Block AI bots uit:** Security → Bots. Moet uit staan, anders zien ChatGPT, Claude en Perplexity de site niet (zie `hosting-cloudflare.md`).

## 5. Code aanpassen (Claude of ontwikkelaar)

In één PR:

- `src/lib/site.ts`: `SITE_URL = 'https://atelierthomissen.be'`.
- `.github/workflows/deploy.yml`: `SITE_URL: https://atelierthomissen.be/`. Een test bewaakt dat beide gelijk zijn.
- De voorbeeldlinks in `docs/content/youtube.md` kloppen dan vanzelf.

Canonical-links, sitemaps, `robots.txt`, `llms.txt`, Open Graph en structured data gebruiken allemaal `SITE_URL` en schuiven dus mee.

## 6. Diensten bijwerken

- **Turnstile:** voeg `atelierthomissen.be` toe als hostname van de widget (`aanvraag.md`, stap 2). Zonder werkende Turnstile (site key én geheim gezet) gaat er nooit een bevestigingsmail uit.
- **Resend:** domein verifiëren en `AANVRAAG_AFZENDER` zetten. Daarmee gaat ook de bevestigingsmail aan de aanvrager aan (`aanvraag.md`, "Na het eigen domein").
- **Web Analytics:** voeg het domein toe en zet het nieuwe token in `CF_BEACON_TOKEN` (`hosting-cloudflare.md`).
- **Sanity:** de webhook en de Studio blijven werken; niets te doen.

## 7. Het tijdelijke adres

De site stond vóór de lancering op noindex: het workers.dev-adres is dus niet in Google beland en er gaat geen vindbaarheid verloren. Zet na stap 5 en 6 het workers.dev-adres uit (Worker → Settings → Domains & Routes → workers.dev → Disable), zodat de site maar op één adres bestaat.

## 8. Controleren

- `https://atelierthomissen.be/` en `https://www.atelierthomissen.be/` (moet doorverwijzen) openen.
- Een testaanvraag versturen: komt de mail aan, en krijgt de aanvrager een bevestiging?
- Daarna: aanmelden bij Google en Bing (#41) en de lanceringschecklist (#42).
