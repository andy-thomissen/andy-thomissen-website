// Alle content voor de build, één keer opgehaald uit Sanity. Is een type in Sanity
// nog leeg, dan valt het terug op voorbeeldinhoud (zie voorbeeld-inhoud.ts) en staat
// het in `voorbeeld`. Reviews en video's krijgen nooit voorbeeldinhoud.
// Een fout bij het ophalen breekt de build: liever geen deploy dan een lege site.
import {
  DIENSTEN_QUERY,
  FAQ_QUERY,
  PAGINAS_QUERY,
  PROJECTEN_QUERY,
  REGIOS_QUERY,
  REVIEWS_QUERY,
  SITE_INSTELLINGEN_QUERY,
  VIDEOS_QUERY,
} from '../sanity/queries';
import type {
  DIENSTEN_QUERY_RESULT,
  FAQ_QUERY_RESULT,
  PAGINAS_QUERY_RESULT,
  PROJECTEN_QUERY_RESULT,
  REGIOS_QUERY_RESULT,
  REVIEWS_QUERY_RESULT,
  SITE_INSTELLINGEN_QUERY_RESULT,
  VIDEOS_QUERY_RESULT,
} from '../sanity/sanity.types';
import { VOORBEELD } from './voorbeeld-inhoud';

export type Instellingen = NonNullable<SITE_INSTELLINGEN_QUERY_RESULT>;
export type Dienst = DIENSTEN_QUERY_RESULT[number];
export type Project = PROJECTEN_QUERY_RESULT[number];
export type Video = VIDEOS_QUERY_RESULT[number];
export type FaqItem = FAQ_QUERY_RESULT[number];
export type Review = REVIEWS_QUERY_RESULT[number];
export type Regio = REGIOS_QUERY_RESULT[number];
export type Pagina = PAGINAS_QUERY_RESULT[number];

export interface Inhoud {
  instellingen: Instellingen;
  diensten: Dienst[];
  projecten: Project[];
  videos: Video[];
  faq: FaqItem[];
  reviews: Review[];
  regios: Regio[];
  paginas: Pagina[];
  /** Types die (nog) voorbeeldinhoud tonen. */
  voorbeeld: ('instellingen' | 'diensten' | 'projecten' | 'faq' | 'paginas')[];
}

type Haal = (query: string) => Promise<unknown>;

export async function laadInhoud(haal: Haal): Promise<Inhoud> {
  const [instellingen, diensten, projecten, videos, faq, reviews, regios, paginas] =
    (await Promise.all(
      [
        SITE_INSTELLINGEN_QUERY,
        DIENSTEN_QUERY,
        PROJECTEN_QUERY,
        VIDEOS_QUERY,
        FAQ_QUERY,
        REVIEWS_QUERY,
        REGIOS_QUERY,
        PAGINAS_QUERY,
      ].map((q) => haal(q)),
    )) as [
      SITE_INSTELLINGEN_QUERY_RESULT,
      Dienst[] | null,
      Project[] | null,
      Video[] | null,
      FaqItem[] | null,
      Review[] | null,
      Regio[] | null,
      Pagina[] | null,
    ];

  const voorbeeld: Inhoud['voorbeeld'] = [];
  const ofVoorbeeld = <T>(lijst: T[] | null, type: Inhoud['voorbeeld'][number], vb: T[]): T[] => {
    if (lijst && lijst.length > 0) return lijst;
    voorbeeld.push(type);
    return vb;
  };

  const echteInstellingen = instellingen?.bedrijfsnaam ? (instellingen as Instellingen) : null;
  if (!echteInstellingen) voorbeeld.push('instellingen');

  return {
    instellingen: echteInstellingen ?? VOORBEELD.instellingen,
    diensten: ofVoorbeeld(diensten, 'diensten', VOORBEELD.diensten),
    projecten: ofVoorbeeld(projecten, 'projecten', VOORBEELD.projecten),
    videos: videos ?? [],
    faq: ofVoorbeeld(faq, 'faq', VOORBEELD.faq),
    reviews: reviews ?? [],
    regios: regios ?? [],
    paginas: ofVoorbeeld(paginas, 'paginas', VOORBEELD.paginas),
    voorbeeld,
  };
}

let cache: Promise<Inhoud> | undefined;

/** De content van deze build (één keer opgehaald, gedeeld door alle pagina's). */
export function inhoud(): Promise<Inhoud> {
  cache ??= import('../sanity/client').then(({ sanity }) =>
    laadInhoud((query) => sanity.fetch(query)),
  );
  return cache;
}
