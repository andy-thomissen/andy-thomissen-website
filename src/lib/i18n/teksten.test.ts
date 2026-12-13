import { describe, it, expect } from 'vitest';
import { TEKSTEN, t } from './teksten';
import { TALEN } from './talen';

describe('UI-teksten', () => {
  it('alle talen hebben exact dezelfde sleutels', () => {
    const sleutels = Object.keys(TEKSTEN.nl).sort();
    for (const taal of TALEN) expect(Object.keys(TEKSTEN[taal]).sort()).toEqual(sleutels);
  });
  it('geen lege teksten', () => {
    for (const taal of TALEN) {
      for (const [sleutel, waarde] of Object.entries(TEKSTEN[taal])) {
        const tekst =
          typeof waarde === 'function'
            ? String((waarde as (...a: unknown[]) => string)(1, 2))
            : waarde;
        expect(tekst.trim(), `${taal}.${sleutel}`).not.toBe('');
      }
    }
  });
  it('teksten met een getal vullen dat getal in', () => {
    expect(t('nl').fotoVan(2, 5)).toBe('Foto 2 van 5');
    expect(t('en').sterren(4)).toBe('4 out of 5 stars');
  });
  it('t() geeft de teksten van de taal', () => {
    expect(t('en').naarInhoud).toBe('Skip to content');
    expect(t('nl').naarInhoud).toBe('Naar de inhoud');
  });
});
