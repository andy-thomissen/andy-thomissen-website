# #36 Cookieloze statistieken

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/36
- Epic: juridisch
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.9
- Status: wacht op setup

## User story

Als Andy wil ik zien hoe mijn site gebruikt wordt zonder cookiebanner, zodat bezoekers niet afhaken.

## Acceptatiecriteria

- [ ] Cloudflare Web Analytics, geen cookies (de code staat klaar; het sitetoken moet nog worden aangemaakt, zie de hostinghandleiding)
- [x] Vastgelegd dat geen cookiebanner nodig is zolang er geen tracking bijkomt (hostinghandleiding en privacyverklaring). Dat steunt op wat Cloudflare zegt; te bevestigen bij de juridische nalezing van #35.

## Scope

**Wel:**

- `src/lib/statistieken.ts` (getest): het sitetoken komt bij de build uit `PUBLIC_CF_BEACON_TOKEN`. Alleen een token van 16 tot 64 letters, cijfers, `-` of `_` telt; zo kan er geen rommel in de HTML belanden. Is het token gezet maar ongeldig, dan waarschuwt de build.
- `Basis.astro` laadt het beacon van Cloudflare alleen als er een token is.
- De privacyverklaring (#35) noemt Cloudflare Web Analytics, met rechtsgrond, alleen als die aanstaat (`privacySecties`, getest).
- Het token staat sinds de verhuizing naar Hostinger (#40) als omgevingsvariabele `PUBLIC_CF_BEACON_TOKEN` in hPanel (`docs/handleidingen/hosting.md`).
- E2e: zonder token geen beacon, geen verzoek naar Cloudflare Insights, geen cookies.
- Een stappenplan in `docs/handleidingen/hosting.md`.

## Keuzes

- **JS-snippet in plaats van "automatic setup":** automatic setup werkt alleen voor een domein dat via Cloudflare loopt, en dat komt pas met #40. Op workers.dev is de snippet de enige weg.
- **Een variabele, geen secret:** het token staat toch in de HTML van elke pagina.
- **Niets aan zonder token:** de site en de privacyverklaring blijven eerlijk, ook als de setup nog niet gebeurd is.
- **Geen cookiebanner:** volgens Cloudflare gebruikt Web Analytics geen cookies, local storage of fingerprinting. Komt er ooit tracking bij, dan moet een banner er alsnog komen. Dat staat in de handleiding.
- **Na de review:**
  - de tokencontrole is ruimer gemaakt (Cloudflare legt het formaat niet vast);
  - de verklaring noemt de statistieken ook bij "welke gegevens en waarom", met het IP-adres en de rechtsgrond, en de claims staan als "volgens Cloudflare".
- **Geen e2e-build met token:** dat zou een tweede volledige build in CI kosten. De build met token is met de hand gecontroleerd op 2026-12-13: het script en `data-cf-beacon` staan in de HTML, en de privacyverklaring (NL en EN) noemt Web Analytics. De logica erachter is unit-getest. Na de setup controleert men het dashboard.
- **Het issue blijft open** tot het token is aangemaakt en de eerste bezoeken zichtbaar zijn in het dashboard.
