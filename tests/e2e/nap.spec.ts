import { test, expect } from '@playwright/test';

// NAP (naam, adres, telefoon) moet overal identiek zijn: voet, contactpagina en
// structured data. Zoekmachines en AI-assistenten vergelijken die.
test.describe('NAP overal gelijk', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');

  for (const pad of ['/contact/', '/en/contact/']) {
    test(`${pad}: voet, contactpagina en JSON-LD noemen exact hetzelfde adres`, async ({
      page,
    }) => {
      await page.goto(pad);
      const voet = (await page.locator('footer address').innerText())
        .replace(/^(Adres|Address):\s*/, '')
        .trim();
      const contact = (await page.locator('main address .regel').allInnerTexts())
        .slice(1)
        .join(', ');
      expect(contact).toBe(voet);
      const ld = (await page.locator('script[type="application/ld+json"]').allTextContents())
        .map((t) => JSON.parse(t))
        .find((s) => Array.isArray(s['@type']) && s['@type'].includes('LocalBusiness'));
      expect(voet.startsWith(`${ld.address.streetAddress}, ${ld.address.postalCode} `)).toBe(true);
      expect(voet).toContain(ld.address.addressLocality);
      expect(ld.name).toBe('Atelier Thomissen');
    });
  }
});
