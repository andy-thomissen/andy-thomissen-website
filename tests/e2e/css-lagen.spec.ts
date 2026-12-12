import { test, expect } from '@playwright/test';
import { PAGINAS } from './paginas';

test.describe('cascade layers', () => {
  test.skip(
    ({ browserName, isMobile }) => browserName !== 'chromium' || isMobile,
    'eenmaal volstaat',
  );

  for (const pad of PAGINAS) {
    test(`${pad}: eerste laagregel is de volgorde-declaratie`, async ({ page }) => {
      await page.goto(pad);
      const eerste = await page.evaluate(() => {
        for (const blad of Array.from(document.styleSheets)) {
          for (const regel of Array.from(blad.cssRules)) {
            if (regel instanceof CSSLayerStatementRule) return regel.nameList.join(',');
            if (regel instanceof CSSLayerBlockRule) return `blok:${regel.name}`;
          }
        }
        return null;
      });
      expect(eerste).toBe('reset,tokens,basis,componenten,hulpmiddelen');
    });
  }
});
