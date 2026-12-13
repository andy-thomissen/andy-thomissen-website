import { describe, it, expect } from 'vitest';
import { sitemapXml, sitemapIndexXml } from './sitemap';

describe('sitemapXml', () => {
  it('geeft een geldige lege urlset', () => {
    const xml = sitemapXml([]);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain('</urlset>');
    expect(xml).not.toContain('<url>');
  });
  it('vermeldt URL en alternatieven, met XML-escaping', () => {
    const xml = sitemapXml([
      {
        loc: 'https://x.be/a?b=1&c=2',
        alternatieven: [
          { hreflang: 'nl-BE', href: 'https://x.be/a?b=1&c=2' },
          { hreflang: 'en', href: 'https://x.be/en/a/' },
        ],
      },
    ]);
    expect(xml).toContain('<loc>https://x.be/a?b=1&amp;c=2</loc>');
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="en" href="https://x.be/en/a/"/>');
    expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
  });
});

describe('sitemapIndexXml', () => {
  it('somt de sitemaps op', () => {
    const xml = sitemapIndexXml(['https://x.be/sitemap-nl.xml', 'https://x.be/sitemap-en.xml']);
    expect(xml).toContain('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain('<sitemap><loc>https://x.be/sitemap-en.xml</loc></sitemap>');
  });
});

describe('on-demand pagina’s in de sitemap (#42)', () => {
  it('het aanvraagformulier in NL en EN, met hreflang naar elkaar', async () => {
    const { onDemandUrls } = await import('./sitemap');
    const urls = onDemandUrls('https://x.be');
    const alt = [
      { hreflang: 'nl-BE', href: 'https://x.be/aanvraag/' },
      { hreflang: 'en', href: 'https://x.be/en/request/' },
    ];
    expect(urls.nl).toEqual([{ loc: 'https://x.be/aanvraag/', alternatieven: alt }]);
    expect(urls.en).toEqual([{ loc: 'https://x.be/en/request/', alternatieven: alt }]);
  });
});

describe('voegOnDemandToe', () => {
  it('vóór de lancering: niets erbij', async () => {
    const { voegOnDemandToe } = await import('./sitemap');
    expect(voegOnDemandToe({ nl: [], en: [] }, 'https://x.be', true)).toEqual({ nl: [], en: [] });
  });
  it('na de lancering: het formulier erbij, zonder dubbels', async () => {
    const { voegOnDemandToe } = await import('./sitemap');
    const al = { loc: 'https://x.be/aanvraag/', alternatieven: [] };
    const r = voegOnDemandToe({ nl: [al], en: [] }, 'https://x.be', false);
    expect(r.nl.map((u) => u.loc)).toEqual(['https://x.be/aanvraag/']);
    expect(r.en.map((u) => u.loc)).toEqual(['https://x.be/en/request/']);
  });
});
