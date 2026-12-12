// XML voor sitemaps (per taal, met hreflang-alternatieven) en de sitemap-index.

export interface SitemapUrl {
  loc: string;
  alternatieven: { hreflang: string; href: string }[];
}

const xml = (tekst: string) =>
  tekst
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export function sitemapXml(urls: SitemapUrl[]): string {
  const items = urls
    .map(
      (u) =>
        `  <url><loc>${xml(u.loc)}</loc>` +
        u.alternatieven
          .map(
            (a) =>
              `<xhtml:link rel="alternate" hreflang="${xml(a.hreflang)}" href="${xml(a.href)}"/>`,
          )
          .join('') +
        `</url>`,
    )
    .join('\n');
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    (items ? `${items}\n` : '') +
    '</urlset>\n'
  );
}

export function sitemapIndexXml(sitemaps: string[]): string {
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sitemaps.map((s) => `  <sitemap><loc>${xml(s)}</loc></sitemap>`).join('\n') +
    '\n</sitemapindex>\n'
  );
}
