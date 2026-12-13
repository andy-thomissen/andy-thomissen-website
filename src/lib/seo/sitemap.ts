// XML voor sitemaps (per taal, met hreflang-alternatieven) en de sitemap-index.
import { ROUTES } from '../content/routes';
import { HTML_LANG, type Taal } from '../i18n/talen';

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

/**
 * On-demand pagina's hebben geen HTML-bestand in de build en vallen dus buiten de
 * automatische sitemap. Het aanvraagformulier hoort er wel in (#42).
 */
export function onDemandUrls(site: string): Record<Taal, SitemapUrl[]> {
  const url = (taal: Taal) => new URL(ROUTES.aanvraag[taal], site).href;
  const alternatieven = (['nl', 'en'] as const).map((taal) => ({
    hreflang: HTML_LANG[taal],
    href: url(taal),
  }));
  return {
    nl: [{ loc: url('nl'), alternatieven }],
    en: [{ loc: url('en'), alternatieven }],
  };
}

/** Na de lancering de on-demand pagina's toevoegen aan de sitemaps, zonder dubbels. */
export function voegOnDemandToe(
  perTaal: Record<Taal, SitemapUrl[]>,
  site: string,
  voorLancering: boolean,
): Record<Taal, SitemapUrl[]> {
  if (voorLancering) return perTaal;
  const extra = onDemandUrls(site);
  const voeg = (taal: Taal) => {
    const bekend = new Set(perTaal[taal].map((u) => u.loc));
    return [...perTaal[taal], ...extra[taal].filter((u) => !bekend.has(u.loc))];
  };
  return { nl: voeg('nl'), en: voeg('en') };
}
