// Vaste routes per taal en paden naar detailpagina's. Een detailpad bestaat alleen
// als het document in die taal volledig is (zie sanity/taal.ts en sanity/vertaling.ts).
import type { Taal } from '../i18n/talen';
import { padIn, taalPaden, type TaalOpties } from '../sanity/taal';
import { VEREIST } from '../sanity/vertaling';

export const ROUTES = {
  home: { nl: '/', en: '/en/' },
  diensten: { nl: '/diensten/', en: '/en/services/' },
  projecten: { nl: '/projecten/', en: '/en/projects/' },
  projectenPerDienst: { nl: '/projecten/dienst/', en: '/en/projects/service/' },
  videos: { nl: '/videos/', en: '/en/videos/' },
  overAndy: { nl: '/over-andy/', en: '/en/about/' },
  werkwijze: { nl: '/werkwijze/', en: '/en/how-we-work/' },
  faq: { nl: '/veelgestelde-vragen/', en: '/en/faq/' },
  contact: { nl: '/contact/', en: '/en/contact/' },
  aanvraag: { nl: '/aanvraag/', en: '/en/request/' },
  regios: { nl: '/regio/', en: '/en/region/' },
  privacy: { nl: '/privacy/', en: '/en/privacy/' },
  colofon: { nl: '/colofon/', en: '/en/legal/' },
} as const satisfies Record<string, Record<Taal, string>>;

export type Route = keyof typeof ROUTES;

export const pagina = (route: Route, taal: Taal): string => ROUTES[route][taal];

/** Beide talen van een vaste pagina, voor hreflang en de taalwisselaar. */
export const alternatievenVan = (route: Route) => ({ ...ROUTES[route] });

const VEREIST_PER_TYPE = {
  diensten: VEREIST.dienst,
  projecten: VEREIST.project,
  regios: VEREIST.regio,
} as const;

type DetailType = keyof typeof VEREIST_PER_TYPE;
type MetSlug = object;

/** Taalopties voor de detailpagina's van een type. */
export function detailOpties<T extends MetSlug>(type: DetailType): TaalOpties<T> {
  return {
    basis: { nl: ROUTES[type].nl, en: ROUTES[type].en },
    slug: (doc) => (doc as { slug?: never }).slug,
    vereist: (doc) => VEREIST_PER_TYPE[type](doc as never),
  };
}

/** Pad naar een detailpagina, of undefined als die in deze taal niet bestaat. */
export function detailPad<T extends MetSlug>(
  type: DetailType,
  doc: T,
  taal: Taal,
): string | undefined {
  return padIn(doc, taal, detailOpties<T>(type));
}

/** getStaticPaths voor de detailpagina's van een type in één taal. */
export function detailPaden<T extends MetSlug>(type: DetailType, docs: T[], taal: Taal) {
  return taalPaden(docs, taal, detailOpties<T>(type));
}
