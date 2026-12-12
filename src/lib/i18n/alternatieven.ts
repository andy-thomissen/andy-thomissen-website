import { HTML_LANG, STANDAARDTAAL, TALEN, type Taal } from './talen';

/** Pad van dezelfde pagina per taal, bijvoorbeeld { nl: '/', en: '/en/' }. */
export type Alternatieven = Partial<Record<Taal, string>>;

export function absoluteUrl(pad: string, site: string | URL): string {
  return new URL(pad, site).href;
}

/** hreflang-links voor alle beschikbare talen, plus x-default naar de standaardtaal. */
export function hreflangLinks(
  alternatieven: Alternatieven,
  site: string | URL,
): { hreflang: string; href: string }[] {
  const links = TALEN.filter((taal) => alternatieven[taal]).map((taal) => ({
    hreflang: HTML_LANG[taal],
    href: absoluteUrl(alternatieven[taal]!, site),
  }));
  const standaard = alternatieven[STANDAARDTAAL];
  if (standaard) links.push({ hreflang: 'x-default', href: absoluteUrl(standaard, site) });
  return links;
}
