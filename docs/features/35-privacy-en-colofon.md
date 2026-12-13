# #35 Privacyverklaring en colofon

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/35
- Epic: juridisch
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.9
- Status: in uitvoering

## User story

Als bezoeker wil ik weten wat er met mijn gegevens gebeurt en wie achter de site zit, zodat ik de site vertrouw.

## Acceptatiecriteria

- [x] Privacyverklaring NL/EN (formulier, YouTube-facade, analytics)
- [ ] Colofon met KBO-nummer, adres en contact (adres en contact staan er; het KBO-nummer verschijnt zodra Andy het invult)
- [x] Tekst als concept; Andy eindverantwoordelijk, advies om juridisch te laten nalezen

## Scope

**Wel:**

- `/privacy/` en `/en/privacy/`, met:
  - de verantwoordelijke;
  - welke gegevens en waarom (het aanvraagformulier);
  - de bewaartermijn: niets op de site, de mail bij Andy zolang nodig;
  - de verwerkers: Cloudflare (hosting, Turnstile en statistieken zonder cookies), Resend (VS), YouTube (alleen na een klik, youtube-nocookie) en OpenStreetMap (alleen na een klik);
  - cookies (geen);
  - de rechten van de bezoeker en de klachtinstantie (Gegevensbeschermingsautoriteit).
- `/colofon/` en `/en/legal/`: bedrijfsgegevens uit Sanity (naam, adres, KBO, telefoon en e-mail als ze er zijn), beelden en lettertypen (Fraunces en Inter, SIL Open Font License) en het auteursrecht.
- Links naar privacy en colofon in de voet. Het formulier linkte al naar de privacyverklaring.
- Teksten in `src/lib/i18n/juridisch.ts`.

## Keuzes

- **Concepttekst:** op de privacypagina staat zichtbaar "Concept van 13 december 2026". Andy is eindverantwoordelijk; het advies is de tekst juridisch te laten nalezen vóór de lancering (#42).
- **Alleen echte verwerkingen:** de verklaring noemt precies wat de site doet, niet meer. Komt er iets bij (bijvoorbeeld een nieuwsbrief), dan moet de verklaring mee.
- **De bewaartermijn bepaalt Andy;** de tekst zegt "zolang nodig, daarna zolang de wet vraagt".
