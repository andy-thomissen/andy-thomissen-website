// Structured data (JSON-LD, schema.org) uit het CMS (#32). Alleen wat echt bekend is:
// geen verzonnen velden, en voorbeeldinhoud (zie content/voorbeeld-inhoud.ts) krijgt
// geen schema. Alles verwijst via @id naar één bedrijf en één persoon.
import { SITE_NAME, SITE_URL } from '../site';
import { HTML_LANG, type Taal } from '../i18n/talen';
import { inTaal } from '../sanity/taal';
import { youtubeId } from '../youtube';
import { telefoonLink } from '../content/contact';
import { isVoorbeeld } from '../content/weergave';
import type { Dienst, Instellingen, Project, Video } from '../content/inhoud';

export const BEDRIJF_ID = `${SITE_URL}/#bedrijf`;
export const ANDY_ID = `${SITE_URL}/#andy`;
const CONTEXT = 'https://schema.org';

/** Verwijzingen met type en naam: ook leesbaar op pagina's zonder de volledige entiteit. */
const BEDRIJF_REF = { '@id': BEDRIJF_ID, '@type': 'HomeAndConstructionBusiness', name: SITE_NAME };
const ANDY_REF = { '@id': ANDY_ID, '@type': 'Person', name: 'Andy Thomissen' };

type Schema = Record<string, unknown>;

const url = (pad: string) => new URL(pad, SITE_URL).href;
const metWaarde = (o: Schema): Schema =>
  Object.fromEntries(
    Object.entries(o).filter(
      ([, v]) => v !== undefined && v !== null && !(Array.isArray(v) && v.length === 0),
    ),
  );

const LANDCODE: Record<string, string> = { België: 'BE', Belgie: 'BE', Nederland: 'NL' };

/** De gemeenten van het werkgebied (adres plus regio's), als areaServed. */
export function werkgebied(instellingen: Instellingen, gemeenten: string[]) {
  const steden = [
    ...new Set(
      [instellingen.adres?.gemeente, ...gemeenten].filter((g): g is string => !!g?.trim()),
    ),
  ];
  return steden.map((name) => ({ '@type': 'City', name }));
}

export function bedrijf(instellingen: Instellingen, gemeenten: string[]): Schema {
  const a = instellingen.adres;
  const geo = instellingen.geo;
  const telefoon = instellingen.telefoon ? telefoonLink(instellingen.telefoon) : undefined;
  const sameAs = [instellingen.youtubeKanaal, ...(instellingen.socials ?? [])].filter(
    (u): u is string => typeof u === 'string' && u.startsWith('https://'),
  );
  return metWaarde({
    '@context': CONTEXT,
    '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': BEDRIJF_ID,
    name: instellingen.bedrijfsnaam || SITE_NAME,
    // Eén vaste URL voor dit @id (de taalversies staan op WebSite).
    url: url('/'),
    description:
      'Ambachtelijke schrijnwerker en meubelmaker in Veldwezelt (Lanaken, Limburg): meubels en interieurs op maat, massief eiken, traditionele houtverbindingen, restauratie en keukens op maat.',
    logo: url('/icon-512.png'),
    image: url('/og/index.png'),
    founder: ANDY_REF,
    address: a
      ? metWaarde({
          '@type': 'PostalAddress',
          streetAddress: a.straat,
          postalCode: a.postcode,
          addressLocality: a.gemeente,
          addressRegion: 'Limburg',
          addressCountry: LANDCODE[a.land] ?? a.land,
        })
      : undefined,
    geo:
      Number.isFinite(geo?.lat) && Number.isFinite(geo?.lng)
        ? { '@type': 'GeoCoordinates', latitude: geo!.lat, longitude: geo!.lng }
        : undefined,
    telephone: telefoon?.replace(/^tel:/, ''),
    email: instellingen.email ?? undefined,
    vatID: instellingen.kbo ? `BE${instellingen.kbo.replace(/\D/g, '')}` : undefined,
    sameAs,
    areaServed: werkgebied(instellingen, gemeenten),
  });
}

export function website(taal: Taal): Schema {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website-${taal}`,
    name: SITE_NAME,
    url: url(taal === 'nl' ? '/' : '/en/'),
    inLanguage: HTML_LANG[taal],
    publisher: BEDRIJF_REF,
  };
}

export function persoon(): Schema {
  return {
    '@context': CONTEXT,
    '@type': 'Person',
    '@id': ANDY_ID,
    name: 'Andy Thomissen',
    // Eén vaste waarde voor dit @id (geen tegenstrijdige waarden per taal).
    jobTitle: 'Schrijnwerker',
    knowsAbout: [
      'Schrijnwerk',
      'Meubels op maat',
      'Inbouwkasten',
      'Interieurbouw',
      'Houten trappen',
      'Massief hout en eiken maatwerk',
      'Traditionele houtverbindingen',
      'Binnen- en buitenschrijnwerk',
      'Houten ramen en deuren',
      'Restauratie van houten meubels',
      'Vervaardiging en plaatsing van keukens op maat',
    ],
    worksFor: BEDRIJF_REF,
  };
}

export function dienstSchema(
  dienst: Dienst,
  taal: Taal,
  pad: string,
  gebied: Schema[] = [],
): Schema | undefined {
  if (isVoorbeeld(dienst)) return undefined;
  return metWaarde({
    '@context': CONTEXT,
    '@type': 'Service',
    name: inTaal(dienst.titel, taal),
    description: inTaal(dienst.kort, taal),
    url: url(pad),
    serviceType: inTaal(dienst.titel, taal),
    provider: BEDRIJF_REF,
    areaServed: gebied,
  });
}

export function projectSchema(
  project: Project,
  taal: Taal,
  pad: string,
  beelden: string[],
): Schema | undefined {
  if (isVoorbeeld(project)) return undefined;
  return metWaarde({
    '@context': CONTEXT,
    '@type': 'CreativeWork',
    name: inTaal(project.titel, taal),
    abstract: inTaal(project.samenvatting, taal),
    url: url(pad),
    image: beelden.map((b) => url(b)),
    creator: ANDY_REF,
    publisher: BEDRIJF_REF,
    dateCreated: project.datum,
    material: (project.materialen ?? []).flatMap((m) => inTaal(m, taal) ?? []),
    inLanguage: HTML_LANG[taal],
  });
}

/** ISO 8601-duur, bijvoorbeeld PT2M5S. */
const duur = (s: number) => {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `PT${m ? `${m}M` : ''}${r || !m ? `${r}S` : ''}`;
};

export function videoSchema(video: Video, taal: Taal): Schema | undefined {
  const id = youtubeId(video.youtube);
  const naam = inTaal(video.titel, taal);
  if (!id || !naam) return undefined;
  return metWaarde({
    '@context': CONTEXT,
    '@type': 'VideoObject',
    name: naam,
    description: inTaal(video.beschrijving, taal),
    uploadDate: video.uploaddatum,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    duration: video.duurSeconden ? duur(video.duurSeconden) : undefined,
    publisher: BEDRIJF_REF,
  });
}

export function faqSchema(items: { vraag: string; antwoord: string }[]): Schema | undefined {
  if (items.length === 0) return undefined;
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.vraag,
      acceptedAnswer: { '@type': 'Answer', text: i.antwoord },
    })),
  };
}
