import { describe, it, expect } from 'vitest';
import { absoluteUrl, hreflangLinks } from './alternatieven';

const SITE = 'https://voorbeeld.be';

describe('absoluteUrl', () => {
  it('maakt een absolute URL', () => {
    expect(absoluteUrl('/en/', SITE)).toBe('https://voorbeeld.be/en/');
    expect(absoluteUrl('/', new URL('https://voorbeeld.be/'))).toBe('https://voorbeeld.be/');
  });
});

describe('hreflangLinks', () => {
  it('geeft per taal een link plus x-default naar Nederlands', () => {
    expect(hreflangLinks({ nl: '/', en: '/en/' }, SITE)).toEqual([
      { hreflang: 'nl-BE', href: 'https://voorbeeld.be/' },
      { hreflang: 'en', href: 'https://voorbeeld.be/en/' },
      { hreflang: 'x-default', href: 'https://voorbeeld.be/' },
    ]);
  });
  it('slaat een ontbrekende vertaling over', () => {
    expect(hreflangLinks({ nl: '/brand/' }, SITE)).toEqual([
      { hreflang: 'nl-BE', href: 'https://voorbeeld.be/brand/' },
      { hreflang: 'x-default', href: 'https://voorbeeld.be/brand/' },
    ]);
  });
  it('geen x-default zonder Nederlandse versie', () => {
    expect(hreflangLinks({ en: '/en/only/' }, SITE)).toEqual([
      { hreflang: 'en', href: 'https://voorbeeld.be/en/only/' },
    ]);
  });
});
