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
        expect(waarde.trim(), `${taal}.${sleutel}`).not.toBe('');
      }
    }
  });
  it('t() geeft de teksten van de taal', () => {
    expect(t('en').naarInhoud).toBe('Skip to content');
    expect(t('nl').naarInhoud).toBe('Naar de inhoud');
  });
});
