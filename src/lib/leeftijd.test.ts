import { describe, it, expect } from 'vitest';
import { leeftijdAndy, leeftijdOp, metLeeftijd } from './leeftijd';

describe('leeftijd', () => {
  it('verspringt precies op de verjaardag, met de Belgische kalenderdag', () => {
    expect(leeftijdOp('1990-08-15', new Date('2026-08-14T12:00:00Z'))).toBe(35);
    // 23.30 uur in België (zomertijd) is nog de dag ervoor, 00.30 uur is de verjaardag.
    expect(leeftijdOp('1990-08-15', new Date('2026-08-14T21:30:00Z'))).toBe(35);
    expect(leeftijdOp('1990-08-15', new Date('2026-08-14T22:30:00Z'))).toBe(36);
    expect(leeftijdOp('1990-08-15', new Date('2027-01-01T12:00:00Z'))).toBe(36);
  });
  it('de omgevingsvariabele gaat voor; leeg of ongeldig valt terug', () => {
    const nu = new Date('2026-12-29T12:00:00Z');
    expect(leeftijdAndy({ GEBOORTEDATUM: '1990-08-15' }, nu)).toBe(36);
    for (const env of [{}, { GEBOORTEDATUM: '' }, { GEBOORTEDATUM: '15/08/1990' }]) {
      expect(leeftijdAndy(env, nu)).toBe(45);
    }
  });
  it('vervangt de code in de tekst', () => {
    expect(metLeeftijd('<p>Ik ben {leeftijd}.</p>', 45)).toBe(
      '<p>Ik ben <span data-leeftijd>45</span>.</p>',
    );
  });
});
