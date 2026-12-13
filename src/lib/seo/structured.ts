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

type Schema = Record<string, unknown>;

const url = (pad: string) => new URL(pad, SITE_URL).href;
const metWaarde = (o: Schema): Schema =>
  Object.fromEntries(
    Object.entries(o).filter(
      ([, v]) => v !== undefined && v !== null && !(Array.isArray(v) && v.length === 0),
    ),
  );

const LANDCODE: Record<string, string> = { België: 'BE', Belgie: 'BE', Nederland: 'NL' };

export function bedrijf(instellingen: Instellingen, gemeenten: string[], taal: Taal): Schema {
  const a = instellingen.adres;
  const geo = instellingen.geo;
  const telefoon = instellingen.telefoon ? telefoonLink(instellingen.telefoon) : undefined;
  const sameAs = [instellingen.youtubeKanaal, ...(instellingen.socials ?? [])].filter(
    (u): u is string => typeof u === 'string' && u.startsWith('https://'),
  );
  const steden = [...new Set([a?.gemeente, ...gemeenten].filter((g): g is string => !!g?.trim()))];
  return metWaarde({
    '@context': CONTEXT,
    '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
    '@id': BEDRIJF_ID,
    name: instellingen.bedrijfsnaam || SITE_NAME,
    url: url(taal === 'nl' ? '/' : '/en/'),
    logo: url('/brand/logo/atelier-thomissen-beeldmerk.png'),
    image: url('/og/index.png'),
    founder: { '@id': ANDY_ID },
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
    areaServed: steden.map((name) => ({ '@type': 'City', name })),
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
    publisher: { '@id': BEDRIJF_ID },
  };
}

export function persoon(taal: Taal): Schema {
  return {
    '@context': CONTEXT,
    '@type': 'Person',
    '@id': ANDY_ID,
    name: 'Andy Thomissen',
    jobTitle: taal === 'nl' ? 'Schrijnwerker' : 'Joiner',
    worksFor: { '@id': BEDRIJF_ID },
  };
}

export function dienstSchema(dienst: Dienst, taal: Taal, pad: string): Schema | undefined {
  if (isVoorbeeld(dienst)) return undefined;
  return metWaarde({
    '@context': CONTEXT,
    '@type': 'Service',
    name: inTaal(dienst.titel, taal),
    description: inTaal(dienst.kort, taal),
    url: url(pad),
    serviceType: inTaal(dienst.titel, taal),
    provider: { '@id': BEDRIJF_ID },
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
    creator: { '@id': ANDY_ID },
    publisher: { '@id': BEDRIJF_ID },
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
    description: inTaal(video.beschrijving, taal) ?? naam,
    uploadDate: video.uploaddatum,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    contentUrl: `https://www.youtube.com/watch?v=${id}`,
    duration: video.duurSeconden ? duur(video.duurSeconden) : undefined,
    publisher: { '@id': BEDRIJF_ID },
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
