import { describe, it, expect } from 'vitest';
import {
  bedrijf,
  dienstSchema,
  faqSchema,
  persoon,
  projectSchema,
  videoSchema,
  website,
  BEDRIJF_ID,
} from './structured';
import { VOORBEELD } from '../content/voorbeeld-inhoud';
import { SITE_URL } from '../site';

const instellingen = {
  ...VOORBEELD.instellingen,
  telefoon: '0470 12 34 56',
  youtubeKanaal: 'https://www.youtube.com/@voorbeeld',
  socials: ['https://www.instagram.com/voorbeeld'],
  geo: { _type: 'geopoint' as const, lat: 50.9, lng: 5.6 },
};

describe('bedrijf (HomeAndConstructionBusiness)', () => {
  const b = bedrijf(instellingen, ['Lanaken', 'Maasmechelen']);
  it('vast @id en type', () => {
    expect(b['@id']).toBe(BEDRIJF_ID);
    expect(b['@type']).toEqual(['HomeAndConstructionBusiness', 'LocalBusiness']);
  });
  it('volledig adres, geo, telefoon en sameAs', () => {
    expect(b.address).toMatchObject({
      '@type': 'PostalAddress',
      streetAddress: 'Kiezelweg 216',
      postalCode: '3620',
      addressLocality: 'Lanaken',
      addressCountry: 'BE',
    });
    expect(b.geo).toEqual({ '@type': 'GeoCoordinates', latitude: 50.9, longitude: 5.6 });
    expect(b.telephone).toBe('+32470123456');
    expect(b.sameAs).toEqual([
      'https://www.youtube.com/@voorbeeld',
      'https://www.instagram.com/voorbeeld',
    ]);
  });
  it('areaServed: de gemeenten van het werkgebied', () => {
    expect(b.areaServed).toEqual([
      { '@type': 'City', name: 'Lanaken' },
      { '@type': 'City', name: 'Maasmechelen' },
    ]);
  });
  it('geen velden die niet bekend zijn (geen verzonnen gegevens)', () => {
    const kaal = bedrijf(VOORBEELD.instellingen, []);
    expect(kaal).not.toHaveProperty('telephone');
    expect(kaal).not.toHaveProperty('email');
    expect(kaal).not.toHaveProperty('geo');
    expect(kaal).not.toHaveProperty('sameAs');
    expect(kaal.areaServed).toEqual([{ '@type': 'City', name: 'Lanaken' }]);
  });
});

describe('website en persoon', () => {
  it('WebSite in de taal, uitgever is het bedrijf', () => {
    expect(website('en')).toMatchObject({
      '@type': 'WebSite',
      url: `${SITE_URL}/en/`,
      inLanguage: 'en',
      publisher: { '@id': BEDRIJF_ID },
    });
  });
  it('Andy als Person die voor het bedrijf werkt', () => {
    expect(persoon()).toMatchObject({
      '@type': 'Person',
      name: 'Andy Thomissen',
      worksFor: { '@id': BEDRIJF_ID },
    });
  });
});

describe('dienst, project, video en FAQ', () => {
  const echteDienst = { ...VOORBEELD.diensten[0]!, _id: 'echt' };
  it('Service met aanbieder; voorbeeldinhoud krijgt geen schema', () => {
    expect(dienstSchema(echteDienst, 'nl', '/diensten/x/')).toMatchObject({
      '@type': 'Service',
      name: 'Meubels op maat',
      provider: { '@id': BEDRIJF_ID },
      url: `${SITE_URL}/diensten/x/`,
    });
    expect(dienstSchema(VOORBEELD.diensten[0]!, 'nl', '/x/')).toBeUndefined();
  });
  it('CreativeWork met maker en datum; voorbeeldproject geen schema', () => {
    const p = { ...VOORBEELD.projecten[0]!, _id: 'echt' };
    expect(projectSchema(p, 'nl', '/projecten/x/', [`${SITE_URL}/foto.jpg`])).toMatchObject({
      '@type': 'CreativeWork',
      name: 'Voorbeeldproject: eettafel',
      creator: { '@id': `${SITE_URL}/#andy` },
      dateCreated: '2026-11-01',
      image: [`${SITE_URL}/foto.jpg`],
    });
    expect(projectSchema(VOORBEELD.projecten[0]!, 'nl', '/x/', [])).toBeUndefined();
  });
  it('VideoObject met embedUrl (nocookie), miniatuur en uploaddatum', () => {
    const v = videoSchema(
      {
        _id: 'v',
        titel: { _type: 'tekstNlEn', nl: 'Tafel maken' },
        youtube: 'https://youtu.be/dQw4w9WgXcQ',
        beschrijving: null,
        duurSeconden: 125,
        uploaddatum: '2026-10-02',
        project: null,
      },
      'nl',
    )!;
    expect(v).toMatchObject({
      '@type': 'VideoObject',
      name: 'Tafel maken',
      uploadDate: '2026-10-02',
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
      thumbnailUrl: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
      duration: 'PT2M5S',
    });
    expect(v).not.toHaveProperty('description');
    expect(v).not.toHaveProperty('contentUrl');
  });
  it('FAQPage; leeg zonder vragen', () => {
    expect(faqSchema([{ vraag: 'V?', antwoord: 'A.' }])).toEqual({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'V?', acceptedAnswer: { '@type': 'Answer', text: 'A.' } },
      ],
    });
    expect(faqSchema([])).toBeUndefined();
  });
});
