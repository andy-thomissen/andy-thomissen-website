# Publiceren: van Sanity naar de live site

Andy klikt in de Studio op **Publiceren**. Sanity stuurt dan een seintje (webhook) naar GitHub, en GitHub Actions bouwt de site opnieuw en zet hem op Cloudflare. Binnen enkele minuten staat de wijziging live. Een merge naar `main` gaat langs dezelfde weg, nadat CI groen is. Er wordt alleen gedeployd als CI op de actuele `main` geslaagd is. Is CI nog bezig, dan slaat de run over en volgt de deploy automatisch zodra CI klaar is (met de nieuwste content).

De workflow staat in `.github/workflows/deploy.yml`. De runs zijn te zien op GitHub onder **Actions → Deploy**.

## Eenmalige setup

Deze stappen vragen inloggen op de accounts van Andy.

### 1. Cloudflare-API-token

1. Ga in het Cloudflare-dashboard naar **My Profile → API Tokens → Create Token**.
2. Kies het sjabloon **Edit Cloudflare Workers**. Beperk het bij "Account Resources" tot het account van Andy. Let op: dit sjabloon geeft meer dan alleen Workers-scripts (onder meer ook KV en routes). Dat is bewust voor het gemak: welke rechten `cf deploy` minimaal nodig heeft, is niet uitgezocht. Wilt u het strakker, maak dan een eigen token met _Account → Workers Scripts: Edit_, en voeg alleen de rechten toe die een mislukte deploy in zijn foutmelding noemt.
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
2. Naam: `sanity-publiceren`. Vervaldatum: kies een vaste termijn (bijvoorbeeld een jaar) en zet een herinnering in de agenda.
3. Repository access: **Only select repositories** → `andy-thomissen-website`.
4. Permissions → Repository permissions → **Actions: Read and write** (nodig om de Deploy-workflow te starten). Verder niets: met dit token kan niemand code wijzigen.
5. Kopieer het token.

### 4. Sanity-webhook

Ga op https://www.sanity.io/manage naar het project **Atelier Thomissen** → **API → Webhooks → Create webhook**:

| Veld         | Waarde                                                                                                                                                                |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name         | `Site publiceren (GitHub)`                                                                                                                                            |
| URL          | `https://api.github.com/repos/andy-thomissen/andy-thomissen-website/actions/workflows/deploy.yml/dispatches`                                                          |
| Dataset      | `production`                                                                                                                                                          |
| Trigger on   | Create, Update, Delete                                                                                                                                                |
| Filter       | `_type in ["dienst", "project", "video", "faqItem", "review", "regio", "pagina", "siteInstellingen"]`                                                                 |
| Projection   | `{"ref": "main"}`                                                                                                                                                     |
| Status       | Enable webhook                                                                                                                                                        |
| HTTP method  | POST                                                                                                                                                                  |
| HTTP Headers | `Authorization`: `Bearer <token uit stap 3>`, `Accept`: `application/vnd.github+json`, `Content-Type`: `application/json` en `User-Agent`: `atelier-thomissen-sanity` |
| API version  | de nieuwste                                                                                                                                                           |
| Drafts       | uit (alleen gepubliceerde wijzigingen)                                                                                                                                |
| Secret       | leeg (GitHub controleert het token)                                                                                                                                   |

Test: publiceer een kleine wijziging. Onder **Actions → Deploy** start dan een run (gebeurtenis `workflow_dispatch`). In Sanity toont de webhook onder **Attempts log** status 204.

## Wat Andy ziet

- Na **Publiceren** staat de wijziging na enkele minuten op de site. Meerdere publicaties kort na elkaar leveren één extra build op met de laatste stand. Tussenliggende runs staan dan als "cancelled" in de lijst; dat is geen fout.
- Gaat er iets mis (bijvoorbeeld een build die faalt), dan blijft de vorige versie online en is de run rood. Staan de Actions-meldingen in GitHub aan (Settings → Notifications → Actions), dan krijgt Andy daar een mail over.

## Onderhoud

- **Token verlopen** (de webhook geeft 401 in het Attempts log): maak een nieuw token (stap 3) en vervang de `Authorization`-header in de webhook.
- **Cloudflare-token vervangen:** maak een nieuw token (stap 1) en zet het opnieuw met `gh secret set CLOUDFLARE_API_TOKEN`.
- **Eigen domein (#40):** pas `SITE_URL` in `src/lib/site.ts` en in `deploy.yml` aan. Een test bewaakt dat ze gelijk blijven.
