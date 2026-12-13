# #16 Publiceren = live

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/16
- Epic: cms
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.1
- Status: afgerond

## User story

Als Andy wil ik dat de site vanzelf bijwerkt als ik op Publiceren klik, zodat ik geen ontwikkelaar nodig heb.

## Acceptatiecriteria

- [x] Sanity-webhook triggert een Cloudflare-build (getest op 2026-12-13: publiceren van Bedrijfsgegevens startte de Deploy-run)
- [x] Wijziging binnen enkele minuten live (die run duurde 40 seconden van start tot gecontroleerde live site; de wachttijd tussen publiceren en de start van de run is niet apart gemeten. De site toont nog geen Sanity-content, dat komt met de paginastories.)
- [x] Gedocumenteerd

## Scope

**Wel:**

- De workflow `.github/workflows/deploy.yml`. Die bouwt de site (`pnpm cf:build`), zet hem live (`pnpm cf:deploy`) en controleert daarna of de live site antwoordt. Hij start in drie gevallen:
  - na publiceren in Sanity (de webhook roept `workflow_dispatch` aan);
  - na een geslaagde CI-run op `main` (alleen bij een push, niet bij een PR);
  - met de hand.
- Vóór het bouwen controleert de workflow dat CI op de actuele `main` geslaagd is. Is CI nog bezig, dan slaat de run over: de deploy volgt na CI. Is CI rood, dan faalt de run.
- Eén deploy tegelijk. Een nieuwe aanvraag wacht en vervangt een eerdere wachtende, zodat er na een reeks publicaties precies één extra build volgt met de laatste stand.
- De handleiding `docs/handleidingen/publiceren.md`: de eenmalige setup (Cloudflare-token, GitHub-secrets, GitHub-token, Sanity-webhook) en wat Andy ziet.
- Een test die de workflow bewaakt (`tests/unit/deploy-workflow.test.ts`).

**Niet (hoort bij andere issues):**

- Preview-URL's per PR (#3, Workers Builds).
- Eigen domein (#40). De URL in de workflow volgt `SITE_URL`, een test bewaakt dat.

## Keuzes

- **GitHub Actions in plaats van Workers Builds** voor productie. Dit is de keuze van de gebruiker (2026-12-13). Daarmee deployt een merge naar `main` voortaan ook automatisch (tot nu toe met de hand), staan de logs bij de code, en is er geen afhankelijkheid van de dashboardkoppeling van #3.
- **Alleen geteste code live:** elke run bouwt de actuele `main`, en alleen als CI op precies die commit groen is. Dat geldt ook voor een Sanity-publicatie tussen een merge en het einde van CI. Faalt de build (bijvoorbeeld door ongeldige content), dan blijft de vorige versie online en is de run rood.
- **Tokens:**
  - Cloudflare: een API-token uit het sjabloon "Edit Cloudflare Workers", als repository-secret. Dat sjabloon is ruimer dan strikt nodig. Dat is bewust voor het gemak; de handleiding beschrijft hoe het strakker kan.
  - Sanity naar GitHub: een fine-grained token van het account van Andy, alleen voor deze repo, met alleen "Actions: read and write". De webhook roept `workflow_dispatch` aan (en niet `repository_dispatch`, dat "Contents: write" zou vragen). Een gelekt token kan zo alleen een deploy starten en geen code wijzigen. Het token staat alleen in de webhook-instelling van Sanity en heeft een vervaldatum; de handleiding beschrijft het vernieuwen.
- **Zonder secrets faalt de deploy met een duidelijke foutmelding.** Er volgt geen stille "groene" run zonder deploy.
- **Open punt bij #3:** wordt Workers Builds later toch gekoppeld voor previews, dan mag die koppeling `main` niet ook deployen. Anders zijn er twee productie-deploys. Dat staat in de hostinghandleiding.
- **`cf build` vervangen door `astro build`** (PR #67): `cf build` weigert in de root van een pnpm-workspace. De adapter schrijft dezelfde Build Output, en `cf deploy --prebuilt` gebruikt die.
