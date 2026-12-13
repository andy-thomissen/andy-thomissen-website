# #16 Publiceren = live

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/16
- Epic: cms
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.1
- Status: in uitvoering

## User story

Als Andy wil ik dat de site vanzelf bijwerkt als ik op Publiceren klik, zodat ik geen ontwikkelaar nodig heb.

## Acceptatiecriteria

- [ ] Sanity-webhook triggert een Cloudflare-build
- [ ] Wijziging binnen enkele minuten live
- [ ] Gedocumenteerd

## Scope

**Wel:**

- De workflow `.github/workflows/deploy.yml`. Die bouwt de site (`pnpm cf:build`), zet hem live (`pnpm cf:deploy`) en controleert daarna of de live site antwoordt. Hij start in drie gevallen:
  - na publiceren in Sanity (`repository_dispatch`, type `sanity-publicatie`);
  - na een geslaagde CI-run op `main`;
  - met de hand.
- Eén deploy tegelijk. Een nieuwe aanvraag wacht en vervangt een eerdere wachtende, zodat er na een reeks publicaties precies één extra build volgt met de laatste stand.
- De handleiding `docs/handleidingen/publiceren.md`: de eenmalige setup (Cloudflare-token, GitHub-secrets, GitHub-token, Sanity-webhook) en wat Andy ziet.
- Een test die de workflow bewaakt (`tests/unit/deploy-workflow.test.ts`).

**Niet (hoort bij andere issues):**

- Preview-URL's per PR (#3, Workers Builds).
- Eigen domein (#40). De URL in de workflow volgt `SITE_URL`, een test bewaakt dat.

## Keuzes

- **GitHub Actions in plaats van Workers Builds** voor productie. Dit is de keuze van de gebruiker (2026-12-13). Daarmee deployt een merge naar `main` voortaan ook automatisch (tot nu toe met de hand), staan de logs bij de code, en is er geen afhankelijkheid van de dashboardkoppeling van #3.
- **Deploy van `main` pas na een groene CI** (`workflow_run`), niet direct bij de push. Zo komt een kapotte build nooit live. Een Sanity-publicatie bouwt de huidige `main` opnieuw. Faalt de build (bijvoorbeeld door ongeldige content), dan blijft de vorige versie online en is de run rood.
- **Tokens:**
  - Cloudflare: een API-token met alleen Workers-rechten, als repository-secret.
  - Sanity naar GitHub: een fine-grained token van het account van Andy, alleen voor deze repo, met "Contents: read and write". Minder kan niet: GitHub vraagt dat recht voor `repository_dispatch`. Het token staat alleen in de webhook-instelling van Sanity. Het verloopt na hooguit een jaar; de handleiding beschrijft het vernieuwen.
- **Zonder secrets faalt de deploy met een duidelijke foutmelding.** Er volgt geen stille "groene" run zonder deploy.
- **Open punt bij #3:** wordt Workers Builds later toch gekoppeld voor previews, dan mag die koppeling `main` niet ook deployen. Anders zijn er twee productie-deploys. Dat staat in de hostinghandleiding.
