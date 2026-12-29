import { describe, it, expect } from 'vitest';
import { bezoekersIp } from './ip';

const ip = (waarde?: string) =>
  bezoekersIp(new Headers(waarde === undefined ? {} : { 'x-forwarded-for': waarde }));

describe('bezoekersIp', () => {
  it('het eerste adres uit x-forwarded-for (de bezoeker, niet de proxy)', () => {
    expect(ip('203.0.113.7')).toBe('203.0.113.7');
    expect(ip(' 203.0.113.7 , 198.51.100.2')).toBe('203.0.113.7');
    expect(ip('2001:db8::1')).toBe('2001:db8::1');
  });
  it('geen of geen geldig adres: undefined, zodat bezoekers nooit samen één limiet delen', () => {
    for (const waarde of [undefined, '', 'unknown', 'x'.repeat(5000), '127.0.0.1', '::1']) {
      expect(ip(waarde)).toBeUndefined();
    }
  });
});
