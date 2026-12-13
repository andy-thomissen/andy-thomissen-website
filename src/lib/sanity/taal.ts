// Vertaalde Sanity-velden lezen. Regel: nooit stil terugvallen op het Nederlands.
// Ontbreekt een vertaling, dan bestaat de pagina in die taal niet (geen pagina, geen
// hreflang, niet in de sitemap).
import type { Alternatieven } from '../i18n/alternatieven';
import { TALEN, type Taal } from '../i18n/talen';

type Waarde<T> = T | null | undefined;
type Vertaald<T> = Waarde<{ nl?: Waarde<T>; en?: Waarde<T> }>;
type SlugVeld = Vertaald<{ current?: Waarde<string> }>;

/** Een niet-lege string, een niet-lege lijst of een slug met inhoud. */
function heeftWaarde(waarde: unknown): boolean {
  if (typeof waarde === 'string') return waarde.trim().length > 0;
  if (Array.isArray(waarde)) return waarde.length > 0;
  if (waarde && typeof waarde === 'object' && 'current' in waarde) {
    return heeftWaarde((waarde as { current?: unknown }).current);
  }
  return false;
}

/** De tekst in de gevraagde taal, of undefined als die ontbreekt of leeg is. */
export function inTaal(veld: Vertaald<string>, taal: Taal): string | undefined {
  const tekst = veld?.[taal];
  return typeof tekst === 'string' && heeftWaarde(tekst) ? tekst.trim() : undefined;
}

/** De slug in de gevraagde taal, of undefined. */
export function slugIn(slug: SlugVeld, taal: Taal): string | undefined {
  const waarde = slug?.[taal]?.current;
  return typeof waarde === 'string' && heeftWaarde(waarde) ? waarde.trim() : undefined;
}

export interface TaalOpties<T> {
  /** Pad van het overzicht per taal, met slash aan het eind, bv. { nl: '/projecten/', en: '/en/projects/' }. */
  basis: Record<Taal, string>;
  slug: (doc: T) => SlugVeld;
  /** De vertaalde velden die in elke gepubliceerde taal gevuld moeten zijn. */
  vereist: (doc: T) => Vertaald<unknown>[];
}

/** Waar als het document een slug en alle vereiste velden in deze taal heeft. */
export function isVertaald<T>(doc: T, taal: Taal, opties: TaalOpties<T>): boolean {
  return (
    slugIn(opties.slug(doc), taal) !== undefined &&
    opties.vereist(doc).every((veld) => heeftWaarde(veld?.[taal]))
  );
}

/** Pad van een document in een taal, of undefined als het in die taal niet bestaat. */
function pad<T>(doc: T, taal: Taal, opties: TaalOpties<T>): string | undefined {
  return isVertaald(doc, taal, opties)
    ? `${opties.basis[taal]}${slugIn(opties.slug(doc), taal)}/`
    : undefined;
}

export interface TaalPad<T> {
  params: { slug: string };
  props: { doc: T; taal: Taal; alternatieven: Alternatieven };
}

/** getStaticPaths-items voor één taal: alleen documenten die in die taal volledig zijn. */
export function taalPaden<T>(docs: T[], taal: Taal, opties: TaalOpties<T>): TaalPad<T>[] {
  return docs.flatMap((doc) => {
    if (!isVertaald(doc, taal, opties)) return [];
    const alternatieven: Alternatieven = {};
    for (const t of TALEN) {
      const p = pad(doc, t, opties);
      if (p) alternatieven[t] = p;
    }
    return [
      { params: { slug: slugIn(opties.slug(doc), taal)! }, props: { doc, taal, alternatieven } },
    ];
  });
}
