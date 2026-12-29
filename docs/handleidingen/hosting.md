# Hosting bij Hostinger

De site draait als **Node.js-app bij Hostinger**, in het account van Atelier Thomissen. Bijna alle pagina's zijn statisch (vooraf gebouwd). Alleen routes met `export const prerender = false` (het aanvraagformulier en de Engelse 404) draaien on-demand op de Node-server.

Tot #40 stond de hosting op Cloudflare Workers. Van Cloudflare gebruiken we alleen nog Turnstile (spambescherming) en eventueel Web Analytics. Geen van beide vraagt dat het domein bij Cloudflare staat.

## Instellingen in hPanel

Bij de website → **Deployments / Node.js → Build settings**:

| Instelling       | Waarde                                                 |
| ---------------- | ------------------------------------------------------ |
| Repository       | `andy-thomissen/andy-thomissen-website`, branch `main` |
| Framework        | Astro                                                  |
| Node.js          | 24                                                     |
| Package manager  | pnpm                                                   |
| Build command    | `pnpm run build`                                       |
| Output directory | `dist`                                                 |
| Entry file       | `server/entry.mjs` (vanaf de uitvoermap `dist`)        |

Zonder **entry file** start de server niet. `.nvmrc` staat op dezelfde Node-versie, zodat CI test wat live draait. Elke push naar `main` start vanzelf een nieuwe build.

## Omgevingsvariabelen

In hPanel bij dezelfde website → **Environment variables**. Zet nooit geheimen in Git. Na een wijziging is een nieuwe build of herstart nodig.

| Naam                     | Waarvoor                                                      | Uitleg                |
| ------------------------ | ------------------------------------------------------------- | --------------------- |
| `RESEND_API_KEY`         | mail versturen (geheim)                                       | `aanvraag.md`         |
| `GEBOORTEDATUM`          | leeftijd op Over Andy (jjjj-mm-dd); nooit in de openbare code | `src/lib/leeftijd.ts` |
| `AANVRAAG_ONTVANGER`     | waar de aanvragen aankomen                                    | `aanvraag.md`         |
| `AANVRAAG_AFZENDER`      | eigen afzender, na verificatie van het domein                 | `aanvraag.md`         |
| `TURNSTILE_SITE_KEY`     | spambescherming (openbaar)                                    | `aanvraag.md`         |
| `TURNSTILE_SECRET`       | spambescherming (geheim)                                      | `aanvraag.md`         |
| `PUBLIC_CF_BEACON_TOKEN` | statistieken (openbaar, optioneel)                            | hieronder             |

## Achter de proxy

De server luistert standaard op `localhost`. Geeft de site 502 of 503 terwijl de build slaagt, zet dan de omgevingsvariabele `HOST` op `0.0.0.0`.

`astro.config.mjs` vertrouwt de doorgestuurde host en het protocol alleen voor `atelierthomissen.be` en `www.atelierthomissen.be` (`security.allowedDomains`). Astro weigert formulieren die van een andere website komen. De snelheidsbegrenzer leest het adres van de bezoeker uit `x-forwarded-for`.

## AI-crawlers

GPTBot, ClaudeBot, PerplexityBot en vergelijkbare crawlers moeten de site kunnen lezen. Dat is nodig voor GEO. Controleer in hPanel dat een eventuele botblokkering (bijvoorbeeld bij de CDN- of beveiligingsinstellingen) **uit** staat.

## Statistieken (Cloudflare Web Analytics)

Cookieloze bezoekersstatistieken, gratis. Ze staan pas aan als er een sitetoken is.

1. Cloudflare-dashboard: **Analytics & Logs → Web Analytics → Add a site**. Hostname: `atelierthomissen.be`. Kies de JS-snippet.
2. Kopieer het token uit de snippet: de 32 tekens bij `"token": "..."`.
3. Zet het in hPanel als omgevingsvariabele `PUBLIC_CF_BEACON_TOKEN`. Het token is publiek (het staat in de HTML).
4. Start een nieuwe build: het token wordt bij het bouwen ingelezen.

Daarna laadt elke pagina het beacon van `static.cloudflareinsights.com`, en de privacyverklaring noemt de statistieken automatisch. Zonder token gebeurt geen van beide.

**Cookiebanner:** volgens Cloudflare gebruikt Web Analytics geen cookies, geen local storage en geen fingerprinting. Een cookiebanner is dus niet nodig. Dat blijft zo zolang er geen tracking, advertentiepixels of andere cookies bijkomen. Komt er toch zoiets bij, dan zijn een cookiebanner en een aangepaste privacyverklaring nodig.
