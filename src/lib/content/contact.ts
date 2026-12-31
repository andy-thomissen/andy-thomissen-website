// Contactgegevens en de link naar OpenStreetMap. De kaart zelf staat in lib/kaart.ts.
import type { Geopoint } from '../sanity/sanity.types';
import type { Taal } from '../i18n/talen';

type Adres = {
  straat: string;
  postcode: string;
  deelgemeente?: string;
  gemeente: string;
  land: string;
};

const geldig = (geo: Geopoint | null | undefined): geo is Geopoint & { lat: number; lng: number } =>
  Number.isFinite(geo?.lat) &&
  Number.isFinite(geo?.lng) &&
  Math.abs(geo!.lat!) <= 90 &&
  Math.abs(geo!.lng!) <= 180;

/** Link naar de kaart: op het punt als de locatie bekend is, anders zoeken op adres. */
export function kaartLink(adres: Adres, geo: Geopoint | null | undefined): string {
  if (geldig(geo)) {
    return `https://www.openstreetmap.org/?mlat=${geo.lat}&mlon=${geo.lng}#map=17/${geo.lat}/${geo.lng}`;
  }
  const query = `${adres.straat}, ${adres.postcode} ${adres.gemeente}, ${adres.land}`;
  return `https://www.openstreetmap.org/search?query=${encodeURIComponent(query)}`;
}

/**
 * tel:-link in internationaal formaat (België als standaard), of undefined als het
 * nummer daarvoor te kort of ongeldig is (dan tonen we het als gewone tekst).
 */
export function telefoonLink(nummer: string): string | undefined {
  // "+32 (0)470 …": de (0) na de landcode valt weg.
  let cijfers = nummer.replace(/\(0\)/g, '').replace(/[^\d+]/g, '');
  if (cijfers.startsWith('00')) cijfers = `+${cijfers.slice(2)}`;
  else if (cijfers.startsWith('0')) cijfers = `+32${cijfers.slice(1)}`;
  return /^\+\d{8,15}$/.test(cijfers) ? `tel:${cijfers}` : undefined;
}

const LANDEN: Record<string, Record<Taal, string>> = {
  België: { nl: 'België', en: 'Belgium' },
  Belgie: { nl: 'België', en: 'Belgium' },
  Nederland: { nl: 'Nederland', en: 'the Netherlands' },
};

/** Land in de taal van de pagina (onbekende landen ongewijzigd). */
export const landIn = (land: string, taal: Taal) => LANDEN[land]?.[taal] ?? land;

/** "3620 Veldwezelt (Lanaken)" of "3620 Lanaken". */
export const plaatsRegel = (adres: Adres) =>
  `${adres.postcode} ${adres.deelgemeente ? `${adres.deelgemeente} (${adres.gemeente})` : adres.gemeente}`;

/** Het adres op één regel, overal hetzelfde (voet, contact, colofon, llms.txt). */
export function adresRegel(adres: Adres, taal: Taal): string {
  return `${adres.straat}, ${plaatsRegel(adres)}, ${landIn(adres.land, taal)}`;
}
