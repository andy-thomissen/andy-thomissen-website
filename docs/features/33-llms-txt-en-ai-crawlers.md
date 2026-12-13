# #33 llms.txt en AI-crawlers

- Issue: https://github.com/andy-thomissen/andy-thomissen-website/issues/33
- Epic: geo
- Ontwerp: `docs/superpowers/specs/2026-12-12-andy-thomissen-website-design.md`, sectie 5.8
- Status: in uitvoering

## User story

Als AI-assistent wil ik de site mogen lezen en een overzichtelijke samenvatting vinden, zodat ik Atelier Thomissen correct kan aanbevelen.

## Acceptatiecriteria

- [x] `llms.txt` en `llms-full.txt` automatisch gegenereerd uit de content
- [x] `robots.txt` met expliciete toegang voor GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended e.d.
- [x] Gecontroleerd dat Cloudflare deze crawlers niet blokkeert (op workers.dev; voor het eigen domein bij #40)

## Scope

**Wel:**

- `src/lib/seo/llms.ts` (getest) met `robotsTxt`, `llmsTxt` en `llmsFullTxt`.
- `/robots.txt` laat iedereen toe en noemt 15 crawlers (AI-assistenten en Bingbot) expliciet, plus de sitemap.
- `/llms.txt` volgt het formaat van llmstxt.org:
  - een titel, een samenvatting en de bedrijfsgegevens;
  - de belangrijkste pagina's;
  - de echte diensten en projecten met link en korte tekst;
  - "Optional" met de Engelse versie en `llms-full.txt`.
- `/llms-full.txt`: de bedrijfsgegevens, de echte diensten (met de volledige tekst als platte tekst en de verzending) en de echte veelgestelde vragen.
- E2e-tests op de gebouwde bestanden.

## Keuzes

- **Geen voorbeeldinhoud in `llms.txt`:** AI-assistenten zouden voorbeeldprojecten en -diensten als feit overnemen. Zolang alles voorbeeld is, bevat `llms.txt` alleen de vaste gegevens en de paginastructuur.
- **Tekst uit het CMS wordt veilig gemaakt** (uit de review): titels als één regel met ge-escapete haken, alinea's met onschadelijke markdowntekens aan het begin van een regel.
- **De crawlerlijst** bevat ook Bingbot (de zoekfunctie van ChatGPT leunt op Bing) en CCBot (Common Crawl, trainingsdata). Dat laatste is een bewuste keuze: zichtbaar zijn in AI-assistenten is het doel van GEO. Wil Andy dat niet, dan haalt men CCBot uit de lijst.
- **De samenvattingszin bovenaan** komt uit het ontwerp en de intake. Andy leest hem na (#17).
- **Alleen het Nederlands in `llms.txt`,** met een link naar de Engelse site: één bron, geen dubbele inhoud.
- **Gecontroleerd op 2026-12-13:** de live site op workers.dev antwoordt met 200 op GPTBot, ClaudeBot, PerplexityBot en OAI-SearchBot. "Block AI bots" is een instelling per domein. Bij het eigen domein (#40) moet die expliciet uit; dat staat in de hostinghandleiding en in #40.
