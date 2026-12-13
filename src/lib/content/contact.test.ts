import { describe, it, expect } from 'vitest';
import { adresRegel, kaartEmbed, kaartLink, telefoonLink } from './contact';

const adres = {
  straat: 'Kiezelweg 216',
  postcode: '3620',
  deelgemeente: 'Veldwezelt',
  gemeente: 'Lanaken',
  land: 'België',
};

describe('kaart', () => {
  it('zonder locatie geen embed, wel een zoeklink op het adres', () => {
    expect(kaartEmbed(null)).toBeUndefined();
    expect(kaartLink(adres, null)).toBe(
      'https://www.openstreetmap.org/search?query=Kiezelweg%20216%2C%203620%20Lanaken%2C%20Belgi%C3%AB',
    );
  });
  it('met locatie een embed rond het punt, met marker', () => {
    const url = new URL(kaartEmbed({ _type: 'geopoint', lat: 50.9, lng: 5.6 })!);
    expect(url.origin + url.pathname).toBe('https://www.openstreetmap.org/export/embed.html');
    expect(url.searchParams.get('marker')).toBe('50.9,5.6');
    expect(url.searchParams.get('bbox')).toBe('5.595,50.897,5.605,50.903');
    expect(kaartLink(adres, { _type: 'geopoint', lat: 50.9, lng: 5.6 })).toBe(
      'https://www.openstreetmap.org/?mlat=50.9&mlon=5.6#map=17/50.9/5.6',
    );
  });
  it('onvolledige locatie telt als geen locatie', () => {
    expect(kaartEmbed({ _type: 'geopoint', lat: 50.9 })).toBeUndefined();
    expect(kaartEmbed({ _type: 'geopoint', lng: 5.6 })).toBeUndefined();
    expect(kaartEmbed({ _type: 'geopoint', lat: Number.NaN, lng: 5.6 })).toBeUndefined();
    expect(kaartEmbed({ _type: 'geopoint', lat: 120, lng: 5.6 })).toBeUndefined();
  });
});

describe('telefoonLink', () => {
  it('tel:-link zonder spaties en met landcode', () => {
    expect(telefoonLink('0470 12 34 56')).toBe('tel:+32470123456');
    expect(telefoonLink('+32 470 12 34 56')).toBe('tel:+32470123456');
    expect(telefoonLink('0032 470 12 34 56')).toBe('tel:+32470123456');
  });
  it('Belgische schrijfwijze met (0) na de landcode', () => {
    expect(telefoonLink('+32 (0)470 12 34 56')).toBe('tel:+32470123456');
  });
  it('te kort of ongeldig: geen link', () => {
    expect(telefoonLink('0')).toBeUndefined();
    expect(telefoonLink('')).toBeUndefined();
    expect(telefoonLink('+32 470 +12')).toBeUndefined();
  });
});

describe('adresRegel (NAP overal gelijk)', () => {
  it('NL: straat, postcode, deelgemeente (gemeente), land', () => {
    expect(adresRegel(adres, 'nl')).toBe('Kiezelweg 216, 3620 Veldwezelt (Lanaken), België');
  });
  it('EN: land in het Engels', () => {
    expect(adresRegel(adres, 'en')).toBe('Kiezelweg 216, 3620 Veldwezelt (Lanaken), Belgium');
  });
  it('zonder deelgemeente', () => {
    expect(adresRegel({ ...adres, deelgemeente: undefined }, 'nl')).toBe(
      'Kiezelweg 216, 3620 Lanaken, België',
    );
  });
});

describe('landIn', () => {
  it('België ook zonder trema; onbekend land ongewijzigd', async () => {
    const { landIn } = await import('./contact');
    expect(landIn('Belgie', 'en')).toBe('Belgium');
    expect(landIn('Duitsland', 'en')).toBe('Duitsland');
  });
});
