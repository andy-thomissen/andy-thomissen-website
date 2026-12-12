import { describe, it, expect } from 'vitest';
import { ICONEN, type IcoonNaam } from './iconen';

const VERPLICHT: IcoonNaam[] = [
  'schaaf',
  'beitel',
  'zaag',
  'winkelhaak',
  'duimstok',
  'lijmklem',
  'zwaluwstaart',
  'pen-en-gat',
  'houtnerf',
  'schaafkrul',
];

describe('iconset', () => {
  it('bevat minimaal 16 iconen', () => {
    expect(Object.keys(ICONEN).length).toBeGreaterThanOrEqual(16);
  });

  it.each(VERPLICHT)('bevat het verplichte icoon "%s"', (naam) => {
    expect(ICONEN[naam]).toBeDefined();
  });

  it.each(Object.entries(ICONEN))(
    '%s heeft een geldige naam en padsyntaxis (raster: zie tests/e2e/iconen.spec.ts)',
    (naam, paden) => {
      expect(naam).toMatch(/^[a-z]+(-[a-z]+)*$/);
      expect(paden.length).toBeGreaterThan(0);
      for (const d of paden) {
        expect(d).toMatch(/^M[\d.\s,MmLlHhVvCcSsQqTtAaZz-]+$/);
        // Absolute coördinaten na M/L moeten binnen het raster vallen (met 1px marge voor lijndikte).
        for (const m of d.matchAll(/[ML]\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/g)) {
          const [x, y] = [Number(m[1]), Number(m[2])];
          expect(x, `${naam}: x=${x}`).toBeGreaterThanOrEqual(1);
          expect(x, `${naam}: x=${x}`).toBeLessThanOrEqual(23);
          expect(y, `${naam}: y=${y}`).toBeGreaterThanOrEqual(1);
          expect(y, `${naam}: y=${y}`).toBeLessThanOrEqual(23);
        }
      }
    },
  );
});
