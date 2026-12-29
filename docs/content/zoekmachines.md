# Aanmelden bij Google en Bing (checklist voor Andy)

Voor #41. Doe dit **na** de verhuizing naar het eigen domein (#40) en **na** de lancering (#42): zolang de site op noindex staat, heeft aanmelden geen zin. Alles is gratis.

## 1. Google Search Console

Hier ziet u hoe Google de site vindt: op welke zoekwoorden, welke pagina's, en of er fouten zijn.

1. Ga naar https://search.google.com/search-console en log in met het Google-account van het bedrijf.
2. Kies **Domein** (niet "URL-voorvoegsel") en vul `atelierthomissen.be` in.
3. Google toont een TXT-record. Voeg dat toe in hPanel → Domains → DNS: type TXT, naam `@`, waarde zoals Google toont.
4. Klik op **Verifiëren**.
5. Menu **Sitemaps** → vul `sitemap-index.xml` in → **Indienen**.
6. **URL-inspectie** → de homepage → **Live-URL testen**. Dit is ook de controle of Hostinger de echte Googlebot doorlaat (zie `docs/handleidingen/hosting.md`). Lukt dat, kies dan **Indexering aanvragen**.

## 2. Bing Webmaster Tools

Bing is ook de bron voor een deel van de AI-zoekfuncties, dus dit is de moeite waard.

1. Ga naar https://www.bing.com/webmasters en log in.
2. Kies **Importeren uit Google Search Console**: de site en de sitemap komen dan mee.
3. Geen Google-koppeling? Voeg de site handmatig toe, verifieer via DNS (zoals bij Google) en dien `https://atelierthomissen.be/sitemap-index.xml` in.

## 3. Google Bedrijfsprofiel

Hiermee verschijnt Atelier Thomissen op Google Maps en in het kaartblok bij zoekopdrachten als "schrijnwerker Lanaken".

1. Ga naar https://business.google.com en kies **Bedrijf toevoegen**.
2. Gebruik exact de gegevens uit de checklist [entiteit.md](entiteit.md): naam, adres, telefoon en website.
3. Categorie: kies de best passende uit de keuzelijst van Google (bijvoorbeeld "Schrijnwerker" of "Meubelmaker").
4. Werkt u vooral bij klanten thuis of in het atelier op afspraak? Dan kunt u het adres verbergen en een servicegebied opgeven (de gemeenten waar u werkt).
5. Google verifieert het bedrijf (per video, telefoon of post; Google kiest de methode).
6. Daarna: echte foto's van het atelier en van projecten, een korte beschrijving, en de link naar de aanvraagpagina.
7. Zet de link naar het profiel in de Studio bij **Bedrijfsgegevens → Andere profielen**: dan verwijst de site ernaar.

## 4. Na een week of twee

- In Search Console: **Pagina's**. Zijn de belangrijkste pagina's geïndexeerd? Staan er fouten?
- **Prestaties**: op welke zoekopdrachten verschijnt de site?
- Vraag tevreden klanten om een review op het Google Bedrijfsprofiel. Echte reviews kunnen later ook op de site (Studio → Reviews).
