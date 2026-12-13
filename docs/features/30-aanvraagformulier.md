# #30 Aanvraagformulier

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/30
- Epic: aanvraag
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.5
- Status: in uitvoering

## User story

Als potentiële klant wil ik eenvoudig een maatwerkaanvraag doen, met foto's of een schets, zodat Andy weet wat ik zoek.

## Acceptatiecriteria

- [x] Velden: type opdracht, omschrijving, afmetingen, budgetbandbreedte, termijn, plaats/land, bijlagen, contactgegevens, privacytoestemming
- [x] Melding dat bij verzending de transportkosten voor de klant zijn
- [x] Werkt zonder JS (gewone POST); JS voegt validatie toe (de browservalidatie via `required` en `type="email"`)
- [x] Toegankelijk, NL en EN

## Scope

**Wel:**

- `/aanvraag/` en `/en/request/`: **on-demand** gerenderd op de Worker (`prerender = false`), met `runWorkerFirst` in `cloudflare.config.ts` voor precies die twee paden. Alle andere pagina's blijven statisch.
- Een POST naar dezelfde pagina:
  - bij fouten komt de pagina terug met status 422, een foutoverzicht met links naar de velden, meldingen per veld (`aria-invalid`, `aria-describedby`) en de ingevulde waarden;
  - bij succes volgt een 303-redirect naar `/aanvraag/bedankt/` of `/en/request/thanks/` (statisch, noindex).
- De velden staan in twee fieldsets: "Uw opdracht" en "Uw gegevens". Bijlagen: hooguit 5 bestanden (jpg, png, webp, heic, pdf), elk tot 5 MB en samen tot 15 MB.
- Server-side validatie in `src/lib/aanvraag/validatie.ts`, met honeypot en tijdval (#31 bouwt daarop verder). De afhandeling staat in `behandel.ts`. Beide zijn getest.
- Zolang er geen mailconfiguratie is (#31), zegt het formulier eerlijk dat het nog niet actief is. Een geldige aanvraag geeft dan "niet verzonden" en nooit een valse bedankpagina.
- Teksten in `src/lib/i18n/aanvraag.ts`.
- Basis kan de OG-afbeelding van een andere pagina gebruiken (`ogVan`), voor on-demand pagina's.

**Niet:** het versturen per mail, Turnstile en rate limiting (#31), en de privacyverklaring (#35). De link ernaar staat er al.

## Keuzes

- **Dezelfde pagina verwerkt de POST,** in plaats van een apart `/api`-endpoint. Zo kan de pagina zonder JavaScript terugkomen met de fouten en de waarden.
- **Status en redirect worden in de route gezet,** niet in de component: na het begin van het streamen kan dat niet meer.
- **Budgetbandbreedtes en termijnkeuzes zijn voorlopig** (tot € 2.500, € 2.500–5.000, € 5.000–10.000, meer). Andy moet ze bevestigen (#17).
- **Spam** (honeypot ingevuld of in minder dan 3 seconden verstuurd) krijgt dezelfde bedankpagina, zodat een bot niets leert. Er wordt dan niets verstuurd.
- **Liever een spamberichtje dan een gemiste klant** (uit de review): een onbekende of te oude starttijd, zoals een tabblad dat een dag openstond, wordt wél verwerkt. Zo'n aanvraag wordt alleen gemarkeerd als verdacht. Het honeypotveld heeft een neutrale naam (`hp`), is `inert`, en wordt genegeerd door wachtwoordmanagers, zodat autofill het niet invult.
- **Het formulier hangt niet af van Sanity:** on-demand pagina's halen geen content op. Zo werkt het formulier ook als Sanity even onbereikbaar is.
- **Robuust:** een te grote upload geeft 413 zonder te parsen, een kapotte body 400. HEIC zonder MIME-type wordt op de extensie herkend. Het e-mailadres mag geen extra ontvangers bevatten. De pagina wordt nooit gecachet (`no-store`), en `/aanvraag` zonder slash werkt ook.
- **Na een fout** gaat de focus naar het foutoverzicht (in de volgorde van het formulier). Het vinkje voor toestemming blijft staan. Bijlagen moeten opnieuw gekozen worden, en dat staat er ook bij.
- **De OG-afbeelding** is die van de startpagina (on-demand pagina's krijgen er bij de build geen). Bij de lancering (#42): het formulier toevoegen aan de sitemap.
