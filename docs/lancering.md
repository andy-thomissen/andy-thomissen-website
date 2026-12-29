# Lanceringschecklist

Voor #42. Loop deze lijst af vóór `VOOR_LANCERING` op `false` gaat. Een deel bewaakt de code zelf: de build of de tests falen als het niet klopt (gemarkeerd met **automatisch**).

## 1. Vooraf afgerond

- [ ] **Domein** live op atelierthomissen.be, `SITE_URL` aangepast (#40, `docs/handleidingen/domein.md`). **Automatisch:** de lanceringstest faalt als `SITE_URL` geen definitief https-adres is.
- [ ] **Formulier** ingesteld: Resend, Turnstile en de eigen afzender (`docs/handleidingen/aanvraag.md`).
- [ ] **Statistieken** aan (`PUBLIC_CF_BEACON_TOKEN`, `docs/handleidingen/hosting.md`).

## 2. Content (Andy)

- [ ] Echte diensten, projecten, veelgestelde vragen en de pagina's "Over Andy" en "Werkwijze" in NL en EN (#17, #27, #34). **Automatisch:** de build faalt na de lancering zolang er voorbeeldinhoud op de site staat.
- [ ] Echte foto's in plaats van de tijdelijke voorbeeldbeelden.
- [ ] Bedrijfsgegevens compleet: telefoon, e-mail, ondernemingsnummer (KBO), werkgebied (nu staat er een voorbeeldzin), YouTube-kanaal en andere profielen.
- [ ] Teksten nagelezen door Andy, ook de Engelse vertaling.
- [ ] De budgetbanden en termijnen in het aanvraagformulier kloppen met hoe Andy werkt.
- [ ] De stappen op de pagina Werkwijze kloppen.

## 3. Juridisch (Andy)

- [ ] Privacyverklaring juridisch nagelezen, bewaartermijn ingevuld (#35), en de conceptmelding leeg gemaakt (`concept: ''` in `src/lib/i18n/juridisch.ts`). **Automatisch:** de lanceringstest (`src/lib/lancering.test.ts`) faalt zolang er een placeholder tussen haken of een conceptmelding in staat.
- [ ] Colofon met KBO-nummer (komt uit de Bedrijfsgegevens).
- [ ] Voorwaarden van de gratis lagen opnieuw gecontroleerd: Cloudflare (Turnstile, Web Analytics), Sanity, Resend (`docs/handleidingen/hosting.md`, `docs/handleidingen/sanity.md`).

## 4. Techniek

- [ ] `VOOR_LANCERING = false` in `src/lib/site.ts`. Gevolgen:
  - de noindex en de melding "in opbouw" verdwijnen;
  - de sitemap wordt gevuld;
  - Lighthouse telt `is-crawlable` weer mee (`lighthouserc.cjs`).
- [ ] Alle CI-poorten groen, inclusief Lighthouse.
- [ ] **Formulier end-to-end:** een echte aanvraag met een foto vanaf een telefoon. Komt de mail bij Andy aan, met de bijlage? Krijgt de aanvrager de bevestiging? Klopt de bedankpagina in NL en EN?
- [ ] **404 en redirects:** een onbestaande pagina in NL en EN geeft de juiste 404; `www.` verwijst door naar het domein zonder www; het workers.dev-adres staat uit.
- [ ] **Open Graph:** deel de home en een projectpagina in WhatsApp of via https://www.opengraph.xyz. Kloppen de afbeelding en de titel?
- [ ] **Structured data:** de home, een dienst, een project en de FAQ door de Rich Results Test (https://search.google.com/test/rich-results), zonder fouten.
- [ ] **Sitemap:** `https://atelierthomissen.be/sitemap-index.xml` bevat de pagina's in NL en EN, ook het aanvraagformulier (dat voegt de build na de lancering zelf toe).
- [ ] **robots.txt en llms.txt** openen; ze noemen het eigen domein.
- [ ] Geen blokkering van AI-crawlers in hPanel (`docs/handleidingen/hosting.md`).

## 5. Na de lancering

- [ ] Aanmelden bij Google Search Console, Bing en het Google Bedrijfsprofiel (#41, `docs/content/zoekmachines.md`).
- [ ] YouTube-kanaal: link naar de site, en de checklist voor beschrijvingen (`docs/content/youtube.md`).
- [ ] Na een week: Search Console nakijken op fouten en indexering.
