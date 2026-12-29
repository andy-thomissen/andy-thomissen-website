# Publiceren: van Sanity naar de live site

Andy klikt in de Studio op **Publiceren**. Sanity stuurt dan een seintje (webhook) naar GitHub, en GitHub Actions laat Hostinger de site opnieuw bouwen. Binnen enkele minuten staat de wijziging live.

Een merge naar `main` bouwt Hostinger zelf, via de koppeling met GitHub. Merge daarom alleen als CI groen is: Hostinger wacht niet op CI.

De workflow staat in `.github/workflows/deploy.yml`. De runs zijn te zien op GitHub onder **Actions → Deploy**.

## Eenmalige setup

Deze stappen vragen inloggen op de accounts van Andy.

### 1. Hostinger-API-token

Log in op hPanel met het account van Atelier Thomissen en maak op https://hpanel.hostinger.com/profile/api een token aan. Het wordt maar één keer getoond. Het token geeft toegang tot het hele Hostinger-account: deel het nergens anders dan in stap 2.

### 2. GitHub-secret

GitHub → repository → **Settings → Secrets and variables → Actions → New repository secret**: naam `HOSTINGER_API_TOKEN`, met het token als waarde.

Het GitHub-account moet in hPanel gekoppeld zijn (**Account integrations**). Test daarna met **Actions → Deploy → Run workflow**.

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
- **Hostinger-token vervangen:** maak een nieuw token (stap 1), vervang het secret (stap 2) en trek het oude in.
- **Hostinger-CLI bijwerken:** pas in `deploy.yml` de versie en de controlesom (`SHA256`) samen aan.
