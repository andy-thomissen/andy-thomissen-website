// Leest SEO-gegevens uit gebouwde HTML. Gebruikt door de build-integratie
// (sitemaps, OG-afbeeldingen), zodat de HTML de enige bron van waarheid is.

export interface PaginaInfo {
  noindex: boolean;
  taal?: string;
  titel: string;
  ogTitel?: string;
  canonical?: string;
  alternatieven: { hreflang: string; href: string }[];
}

const ENTITEITEN: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&#x27;': "'",
};

const decodeer = (tekst: string) =>
  tekst.replace(/&(amp|lt|gt|quot|#39|#x27);/g, (e) => ENTITEITEN[e] ?? e);

/** Attributen van alle tags met deze naam, als objecten. */
function tags(html: string, naam: string): Record<string, string>[] {
  const uit: Record<string, string>[] = [];
  for (const tag of html.matchAll(new RegExp(`<${naam}\\b([^>]*)>`, 'gi'))) {
    const attrs: Record<string, string> = {};
    for (const a of tag[1].matchAll(/([\w:-]+)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      attrs[a[1].toLowerCase()] = decodeer(a[3] ?? a[4] ?? a[5] ?? '');
    }
    uit.push(attrs);
  }
  return uit;
}

export function leesPagina(html: string): PaginaInfo {
  const metas = tags(html, 'meta');
  const links = tags(html, 'link');
  const robots = metas.find((m) => m.name?.toLowerCase() === 'robots')?.content ?? '';
  const titel = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1].trim() ?? '';
  const taal = tags(html, 'html')[0]?.lang;
  const ogTitel = metas.find((m) => m.property === 'og:title')?.content;
  const canonical = links.find((l) => l.rel === 'canonical')?.href;
  const alternatieven = links
    .filter((l) => l.rel === 'alternate' && l.hreflang && l.hreflang !== 'x-default')
    .map((l) => ({ hreflang: l.hreflang, href: l.href }));
  return {
    noindex: /\bnoindex\b/i.test(robots),
    ...(taal ? { taal } : {}),
    titel: decodeer(titel),
    ...(ogTitel ? { ogTitel } : {}),
    ...(canonical ? { canonical } : {}),
    alternatieven,
  };
}
