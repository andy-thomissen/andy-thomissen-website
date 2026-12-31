import { describe, it, expect } from 'vitest';
import { JURIDISCH, privacySecties } from './juridisch';
import { VIDEOS_AAN } from '../site';

const vorm = (secties: { alineas: string[]; lijst?: string[]; link?: unknown }[]) =>
  secties.map((s) => [s.alineas.length, s.lijst?.length ?? 0, Boolean(s.link)]);

describe('juridische teksten', () => {
  it('NL en EN hebben dezelfde opbouw', () => {
    expect(vorm(JURIDISCH.en.privacy.secties)).toEqual(vorm(JURIDISCH.nl.privacy.secties));
    expect(vorm(JURIDISCH.en.colofon.secties)).toEqual(vorm(JURIDISCH.nl.colofon.secties));
  });
  it('de verantwoordelijke krijgt het adres in de tekst zelf', () => {
    for (const taal of ['nl', 'en'] as const) {
      expect(JURIDISCH[taal].privacy.secties[0]!.alineas[0]).toContain('{adres}');
    }
  });
  it('alle AVG-rechten en de rechtsgronden staan erin (NL)', () => {
    const t = JSON.stringify(JURIDISCH.nl.privacy);
    for (const woord of [
      'in te zien',
      'verbeteren',
      'verwijderen',
      'beperken',
      'bezwaar',
      'over te laten dragen',
      'binnen een maand',
      '6, lid 1, b',
      '6, lid 1, f',
      'vrijwillig',
      'geautomatiseerde',
    ]) {
      expect(t).toContain(woord);
    }
  });
  it('privacytekst is definitief met de afgesproken bewaartermijn en privacycontact', () => {
    for (const taal of ['nl', 'en'] as const) {
      expect(JURIDISCH[taal].privacy.concept).toBe('');
      const tekst = JSON.stringify(JURIDISCH[taal].privacy.secties);
      expect(tekst).toMatch(/12 maanden|12 months/);
      expect(tekst).toContain('{email}');
      expect(tekst).not.toMatch(/termijn nog te bepalen|period to be decided/);
    }
  });
  it('noemt Hostinger als host, en Cloudflare alleen nog voor Turnstile', () => {
    for (const taal of ['nl', 'en'] as const) {
      const t = JSON.stringify(JURIDISCH[taal].privacy);
      expect(t).toMatch(/Hostinger: hosting/);
      expect(t).not.toMatch(/Cloudflare: hosting/);
    }
  });
  it('noemt YouTube niet zolang video’s uit staan', () => {
    if (!VIDEOS_AAN) expect(JSON.stringify(JURIDISCH)).not.toMatch(/youtube|google/i);
  });
  it('NL in de u-vorm, nooit je/jij', () => {
    expect(JSON.stringify(JURIDISCH.nl)).not.toMatch(/\b(je|jij|jouw)\b/i);
  });
  it('zonder statistieken noemt de verklaring ze niet', () => {
    for (const taal of ['nl', 'en'] as const) {
      expect(JSON.stringify(privacySecties(taal, false))).not.toMatch(
        /statistiek|statistics|analytics/i,
      );
    }
  });
  it('met statistieken: Cloudflare Web Analytics als verwerker, en zonder cookies', () => {
    for (const taal of ['nl', 'en'] as const) {
      const zonder = privacySecties(taal, false);
      const met = privacySecties(taal, true);
      expect(met).toHaveLength(zonder.length);
      expect(JSON.stringify(met).match(/Cloudflare Web Analytics/g)).toHaveLength(1);
      expect(met[1]!.alineas.join(' ')).toMatch(/statistieken|statistics/);
      const cookies = met.find((s) => s.kop === 'Cookies')!;
      expect(cookies.alineas.join(' ')).toMatch(/zonder cookies|without cookies/);
    }
  });
});
