import { describe, it, expect } from 'vitest';
import { beaconConfig, beaconToken } from './statistieken';

const TOKEN = '0123456789abcdef0123456789abcdef';

describe('Cloudflare Web Analytics', () => {
  it('geen token, geen statistieken', () => {
    expect(beaconToken(undefined)).toBeUndefined();
    expect(beaconToken('')).toBeUndefined();
    expect(beaconToken('   ')).toBeUndefined();
  });
  it('een token van 16 tot 64 letters, cijfers, - of _ wordt gebruikt', () => {
    expect(beaconToken(` ${TOKEN} `)).toBe(TOKEN);
    expect(beaconToken('Ab_cd-0123456789xyz')).toBe('Ab_cd-0123456789xyz');
    expect(beaconToken('abc')).toBeUndefined();
    expect(beaconToken(`${TOKEN}"}<script>`)).toBeUndefined();
    expect(beaconToken('x'.repeat(65))).toBeUndefined();
  });
  it('de beaconconfiguratie is geldige JSON met alleen het token', () => {
    expect(JSON.parse(beaconConfig(TOKEN))).toEqual({ token: TOKEN });
  });
});
