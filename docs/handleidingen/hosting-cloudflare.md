# Hosting op Cloudflare

De site draait op **Cloudflare Workers met static assets**, in de gratis laag, onder een account op naam van Andy. Alle pagina's zijn statisch (vooraf gebouwd). Alleen routes met `export const prerender = false` draaien on-demand op de Worker.

## Configuratie in de repo

- `astro.config.mjs`: adapter `@astrojs/cloudflare`.
- `cloudflare.config.ts`: naam van de Worker (`andy-thomissen-website`) en `compatibilityDate`.
- Build-output: `.cloudflare/output/` (niet in Git).
- Scripts: `pnpm cf:build` (bouwen voor Cloudflare) en `pnpm cf:deploy` (de gebouwde versie uploaden). `cf:build` is `astro build`: de adapter schrijft de Build Output zelf naar `.cloudflare/output/`. `cf build` zelf weigert in deze repo, omdat de root een pnpm-workspace is (met `studio/`).

## Eenmalige setup (checklist)

1. **Account (Andy):** maak een gratis account aan op https://dash.cloudflare.com/sign-up, met het e-mailadres van Andy.
2. **Inloggen vanaf de ontwikkelmachine, met een eigen profiel voor deze repo:** `pnpm exec cf auth create andy` opent een browser. Log in met het account van Andy. Bind het profiel daarna aan deze map met `pnpm exec cf auth activate andy .`. Zo gebruikt deze repo altijd het account van Andy, ook als je elders andere Cloudflare-accounts gebruikt. Controleer met `pnpm exec cf auth whoami`.
3. **Eerste deploy:** `pnpm cf:build && pnpm cf:deploy`. Daarna gaat deployen automatisch via GitHub Actions (`docs/handleidingen/publiceren.md`). De output toont het adres `https://andy-thomissen-website.<subdomein>.workers.dev`.
4. **Deploys daarna:** automatisch via GitHub Actions (`docs/handleidingen/publiceren.md`). Er is bewust geen Workers Builds-koppeling en er zijn geen preview-URL's per PR (besluit 2026-12-13). Komt die koppeling er later toch, laat hem dan `main` niet ook deployen.

## Environment variables en secrets

Er zijn er op dit moment geen. Komen ze later, dan gaat het zo:

- **Niet-gevoelige waarden:** in `cloudflare.config.ts` als `bindings.text(...)`.
- **Secrets** (bijvoorbeeld de API-sleutel van de mailprovider, #31):
  - lokaal in `.dev.vars`;
  - bij deploy via `cf deploy --secrets-file .secrets`;
  - in Workers Builds via het dashboard (Settings → Variables and Secrets).
  - `.dev.vars*` en `.secrets*` staan in `.gitignore`. Zet nooit secrets in Git.

## AI-crawlers

"Block AI bots" en vergelijkbare botinstellingen gelden per **domein (zone)**. Op `*.workers.dev` spelen ze niet. Zodra het eigen domein gekoppeld is (#40), moet je in het dashboard onder Security → Bots controleren dat **Block AI bots uit staat**. Zo kunnen GPTBot, ClaudeBot, PerplexityBot en vergelijkbare crawlers de site lezen. Dat is nodig voor GEO.

## Gratis laag en commercieel gebruik

De gratis laag van Workers sluit commercieel gebruik niet uit. Dat is het belangrijkste verschil met het Hobby-abonnement van Vercel. Controleer de actuele voorwaarden (https://www.cloudflare.com/terms/ en de limieten op https://developers.cloudflare.com/workers/platform/limits/) opnieuw vóór de lancering (#42).
