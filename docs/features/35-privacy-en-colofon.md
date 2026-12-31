# #35 Privacyverklaring en colofon

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/35
- Epic: juridisch
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.9
- Status: in uitvoering

## User story

Als bezoeker wil ik weten wat er met mijn gegevens gebeurt en wie achter de site zit, zodat ik de site vertrouw.

## Acceptatiecriteria

- [x] Privacyverklaring NL/EN (formulier, YouTube-facade; analytics volgt met #36, dat de tekst bijwerkt)
- [x] Colofon met KBO-nummer, bevestigd btw-nummer, adres en contact (bedrijfsgegevens in Sanity)
- [x] Privacytekst bijgewerkt na akkoord van Andy; juridische nalezing blijft aanbevolen.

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

## Afwerking op 31 december 2026

- Andy bevestigde maximaal 12 maanden na het laatste contact voor aanvragen zonder opdracht en het actieve btw-nummer BE 1042.172.156. De bewaartermijn geldt ook voor de mailbox; verwijdering moet organisatorisch gebeuren.
- Duidelijk privacycontact, onderscheid tussen noodzakelijke beveiliging en niet-noodzakelijke tracering, voorwaardelijke dienstverleners, en verwijzing naar verkoopsvoorwaarden in het colofon.
- Het formulier vermeldt dat de aanvraag vrijblijvend is, vraagt kennisname in plaats van toestemming als rechtsgrond en toont een contactlink zolang verzending niet actief is.
- Echte e-mailverzending en ontvangstbevestiging blijven afhankelijk van Hostinger/Resend/Turnstile en moeten nog end-to-end worden getest; de lanceringspoort blijft actief.

## Extra zichtbaarheid in de voettekst

- De bestaande link naar de werkwijze krijgt een expliciete vermelding van de verkoopsvoorwaarden, in beide talen. Zo is de bestaande voorwaardenpagina vanaf elke pagina rechtstreeks herkenbaar zonder dubbele navigatie.
- De e2e-test controleert de tekst, route en bereikbaarheid in beide talen. De lanceringspoort blijft ongewijzigd.

## Oorspronkelijke keuzes (historiek)

- **Concepttekst:** op de privacypagina staat zichtbaar "Concept van 13 december 2026". Andy is eindverantwoordelijk; het advies is de tekst juridisch te laten nalezen vóór de lancering (#42).
- **Alleen echte verwerkingen:** de verklaring noemt precies wat de site doet, niet meer. Komt er iets bij (bijvoorbeeld een nieuwsbrief), dan moet de verklaring mee.
- **De bewaartermijn bepaalt Andy:** de tekst noemt "zolang nodig, daarna zolang de wet vraagt", met een zichtbare placeholder "[termijn nog te bepalen]" voor aanvragen zonder opdracht. Invullen vóór de lancering (#42).
- **Na de review aangevuld:**
  - de rechtsgronden per doel (6.1.b voor de aanvraag, 6.1.f voor de spambescherming);
  - het IP-adres, de volledige lijst van formuliervelden, het Turnstile-script dat al bij het openen van de formulierpagina laadt, het logboek van Resend, en de OpenStreetMap Foundation;
  - de doorgifte buiten de EER;
  - alle rechten, de antwoordtermijn, "vrijwillig" en "geen geautomatiseerde besluitvorming";
  - een klikbare link naar de GBA met haar adres;
  - het adres van de verantwoordelijke in de tekst zelf.
- **Te bevestigen bij de juridische nalezing:** het doorgiftemechanisme per dienst (Cloudflare, Resend, Google), en de bewaartermijn van het logboek van Resend.
- **Statistieken staan er bewust niet in:** ze bestaan nog niet. #36 voegt de statistieken en de bijbehorende tekst samen toe. Een unit-test bewaakt dat de tekst niets noemt wat niet bestaat.
