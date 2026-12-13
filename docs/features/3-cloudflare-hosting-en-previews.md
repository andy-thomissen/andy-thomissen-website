# #3 Cloudflare-hosting en previews

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/3
- Epic: fundament
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, secties 3 en 5.1
- Status: afgerond

## User story

Als ontwikkelaar wil ik dat elke push automatisch online komt, zodat ik en Andy elke wijziging kunnen bekijken.

## Acceptatiecriteria

- [x] Cloudflare-account op naam van Andy (checklist voor Andy waar inloggen nodig is)
- [x] Cloudflare Workers met static assets via de Astro Cloudflare-adapter
- [x] Productie vanaf `main` op een `*.workers.dev`-adres
- [x] ~~Preview-URL per branch/PR via de Git-integratie~~ vervallen: de gebruiker gebruikt geen previews (besluit 2026-12-13)
- [x] AI-botblokkering in Cloudflare staat uit
- [x] Environment variables gedocumenteerd
- [x] Gratis-laagvoorwaarden (commercieel gebruik) gecontroleerd en vastgelegd

## Scope

**Wel:**

- `@astrojs/cloudflare` (v15) met de Cloudflare CLI `cf` en `cloudflare.config.ts`;
- scripts `cf:build` en `cf:deploy`;
- een hostinghandleiding met de stappen voor Andy;
- de eerste deploy;
- ~~Workers Builds gekoppeld aan GitHub~~ vervallen. Productie deployt via GitHub Actions (#16).

**Niet:**

- eigen domein (#40);
- CI-checks (#4);
- formulier-endpoint (#31).

## Keuzes

- **Adapter v15 gebruikt de nieuwe `cf`-CLI** met `cloudflare.config.ts` in plaats van `wrangler` en `wrangler.jsonc`. Dat is de route die Astro 7 voorschrijft.
- **Build-output** komt in `.cloudflare/output/` (git-ignored). `astro preview` draait op workerd, dus de e2e-test test de echte Cloudflare-runtime.
- **Pagina's blijven statisch** (prerendered). Alleen een route met `export const prerender = false` draait on-demand.
- **AI-botblokkering** is een instelling per zone (domein). Op `*.workers.dev` speelt die niet. Bij het koppelen van het eigen domein (#40) moet "Block AI bots" expliciet uit. Dat staat in de handleiding en in #40.
- **Environment variables:** voorlopig nul. Niet-gevoelige waarden komen later als `bindings.text(...)` in `cloudflare.config.ts`, secrets via `cf deploy --secrets-file` en lokaal via `.dev.vars`. Beide bestanden zijn git-ignored.
- **pnpm 12 blokkeert build-scripts van dependencies.** `workerd` staat daarom expliciet toegestaan in `pnpm-workspace.yaml` (`allowBuilds`).
- **Live:** https://andy-thomissen-website.andy-thomissen.workers.dev (eerste deploy handmatig met `pnpm cf:deploy`, daarna via Workers Builds).
- **Geen preview-URL's per PR** (besluit van de gebruiker, 2026-12-13): ze worden niet gebruikt. De Workers Builds-koppeling vervalt daarmee. Productie-deploys lopen via GitHub Actions (#16). Kwaliteit per PR bewaken de CI-checks (#4).
