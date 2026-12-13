# Publiceren: van Sanity naar de live site

Andy klikt in de Studio op **Publiceren**. Sanity stuurt dan een seintje (webhook) naar GitHub, en GitHub Actions bouwt de site opnieuw en zet hem op Cloudflare. Binnen enkele minuten staat de wijziging live. Een merge naar `main` gaat langs dezelfde weg, nadat CI groen is.

De workflow staat in `.github/workflows/deploy.yml`. De runs zijn te zien op GitHub onder **Actions → Deploy**.

## Eenmalige setup

Deze stappen vragen inloggen op de accounts van Andy.

### 1. Cloudflare-API-token

1. Ga in het Cloudflare-dashboard naar **My Profile → API Tokens → Create Token**.
2. Kies het sjabloon **Edit Cloudflare Workers**. Beperk het bij "Account Resources" tot het account van Andy. Bij "Zone Resources" mag "All zones" blijven tot er een eigen domein is (#40).
3. Kopieer het token. Het wordt maar één keer getoond.
4. Het account-ID staat op de overzichtspagina van het account (rechts, "Account ID").

### 2. GitHub-secrets

Vanuit de repo, met `gh` ingelogd als andy-thomissen. Elk commando vraagt om de waarde, zodat die niet in de shellgeschiedenis belandt:

```sh
gh secret set CLOUDFLARE_API_TOKEN
gh secret set CLOUDFLARE_ACCOUNT_ID
```

Test daarna met **Actions → Deploy → Run workflow**.

### 3. GitHub-token voor Sanity

1. GitHub (account andy-thomissen) → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Naam: `sanity-publiceren`. Vervaldatum: zo lang als GitHub toestaat, en zet een herinnering in de agenda.
3. Repository access: **Only select repositories** → `andy-thomissen-website`.
4. Permissions → Repository permissions → **Contents: Read and write** (nodig om een workflow te starten). Verder niets.
5. Kopieer het token.

### 4. Sanity-webhook

Ga op https://www.sanity.io/manage naar het project **Atelier Thomissen** → **API → Webhooks → Create webhook**:

| Veld         | Waarde                                                                                                |
| ------------ | ----------------------------------------------------------------------------------------------------- |
| Name         | `Site publiceren (GitHub)`                                                                            |
| URL          | `https://api.github.com/repos/andy-thomissen/andy-thomissen-website/dispatches`                       |
| Dataset      | `production`                                                                                          |
| Trigger on   | Create, Update, Delete                                                                                |
| Filter       | `_type in ["dienst", "project", "video", "faqItem", "review", "regio", "pagina", "siteInstellingen"]` |
| Projection   | `{"event_type": "sanity-publicatie"}`                                                                 |
| Status       | Enable webhook                                                                                        |
| HTTP method  | POST                                                                                                  |
| HTTP Headers | `Authorization`: `Bearer <token uit stap 3>` en `Accept`: `application/vnd.github+json`               |
| API version  | de nieuwste                                                                                           |
| Drafts       | uit (alleen gepubliceerde wijzigingen)                                                                |
| Secret       | leeg (GitHub controleert het token)                                                                   |

Test: publiceer een kleine wijziging. Onder **Actions → Deploy** start dan een run (gebeurtenis `repository_dispatch`). In Sanity toont de webhook onder **Attempts log** status 204.

## Wat Andy ziet

- Na **Publiceren** staat de wijziging na enkele minuten op de site. Meerdere publicaties kort na elkaar leveren één extra build op met de laatste stand.
- Gaat er iets mis (bijvoorbeeld een build die faalt), dan blijft de vorige versie online. GitHub mailt een melding van de mislukte run naar het account van Andy.

## Onderhoud

- **Token verlopen** (de webhook geeft 401 in het Attempts log): maak een nieuw token (stap 3) en vervang de `Authorization`-header in de webhook.
- **Cloudflare-token vervangen:** maak een nieuw token (stap 1) en zet het opnieuw met `gh secret set CLOUDFLARE_API_TOKEN`.
- **Eigen domein (#40):** pas `SITE_URL` in `src/lib/site.ts` en in `deploy.yml` aan. Een test bewaakt dat ze gelijk blijven.
