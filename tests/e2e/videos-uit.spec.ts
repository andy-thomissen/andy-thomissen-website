import { test, expect } from '@playwright/test';

// Video's en YouTube staan voorlopig uit (VIDEOS_AAN in src/lib/site.ts).
test.describe('geen video’s of YouTube op de site', () => {
  test.skip(({ isMobile }) => isMobile, 'apparaatonafhankelijk');

  for (const pad of ['/', '/en/', '/projecten/voorbeeld-eettafel/', '/contact/', '/privacy/']) {
    test(`${pad}: geen link, blok of vermelding`, async ({ page }) => {
      await page.goto(pad);
      await expect(page.locator('a[href*="/videos/"], a[href*="youtu"], [data-video]')).toHaveCount(
        0,
      );
      await expect(page.locator('body')).not.toContainText(/youtube/i);
    });
  }

  test('de videopagina’s bestaan niet', async ({ request }) => {
    for (const pad of ['/videos/', '/en/videos/']) {
      expect((await request.get(pad)).status(), pad).toBe(404);
    }
  });
});
