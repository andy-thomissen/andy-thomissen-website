# #22 Privacyvriendelijke video-embed

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/22
- Epic: youtube
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.6
- Status: in uitvoering

## User story

Als bezoeker wil ik video's op de site bekijken zonder dat ik vooraf getrackt word, zodat de site snel en privacyvriendelijk blijft.

## Acceptatiecriteria

- [x] Facade-component met `youtube-nocookie.com`, laadt pas na klik
- [x] Toegankelijk (toetsenbord, label)
- [x] Geen cookies vóór de klik

## Scope

**Wel:**

- `src/components/video/VideoFacade.astro`. Accepteert een YouTube-link of -ID (via de gedeelde `youtubeId` uit #15).
- Zonder JavaScript is de facade een gewone link naar YouTube, met als naam "Video afspelen: …".
- Met JavaScript vervangt een klik de link door de speler van `youtube-nocookie.com` (`autoplay=1&rel=0`), met de videotitel als `title` van het iframe. De focus gaat naar de speler.
- Een korte privacymelding onder de video, in NL en EN.
- Een demo op `/styleguide/`.
- Tests:
  - unit: link, label, geen externe bronnen in de HTML, ongeldige ID;
  - e2e: geen verzoeken en geen cookies van YouTube of Google vóór de klik, de speler na de klik, bediening met het toetsenbord.

**Niet:** `VideoObject` structured data (#32) en het koppelen van video's aan projecten (#26).

## Keuzes

- **Geen YouTube-thumbnail:** ook een afbeelding van `i.ytimg.com` geeft het IP-adres van de bezoeker al door aan Google. De poster is daarom een eigen beeld (de projectfoto uit Sanity, `posterBeeld`, of vooraf berekende `poster`) of een poster in de huisstijl (houtverloop met een schaafkrul).
- **Geen YouTube-iframe-API** of extra script van YouTube: alleen het iframe na de klik.
- **Modifier-klik** (nieuw tabblad) gaat gewoon naar YouTube.
