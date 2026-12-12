import { test, expect } from '@playwright/test';
import { FOUTPAGINAS, PAGINAS } from './paginas';

// Breedtes: kleinste telefoon (WCAG reflow), tablet staand en desktop.
const BREEDTES = [320, 768, 1280];

test.describe('geen horizontaal scrollen', () => {
  // Breedtes worden hier zelf ingesteld; één project volstaat.
  test.skip(
    ({ browserName, isMobile }) => browserName !== 'chromium' || isMobile,
    'alleen desktop-chromium',
  );

  for (const pad of [...PAGINAS, ...FOUTPAGINAS]) {
    for (const breedte of BREEDTES) {
      test(`${pad} op ${breedte} px`, async ({ page }) => {
        await page.setViewportSize({ width: breedte, height: 900 });
        await page.goto(pad);
        const { scroll, zicht } = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          zicht: document.documentElement.clientWidth,
        }));
        expect(scroll, `inhoud steekt ${scroll - zicht}px uit`).toBeLessThanOrEqual(zicht);
      });
    }
  }
});
