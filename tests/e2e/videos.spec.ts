import { test, expect } from '@playwright/test';

for (const pad of ['/videos/', '/en/videos/']) {
  test(`video-overzicht ${pad}: video's of een nette melding, geen verzoek aan YouTube vooraf`, async ({
    page,
  }) => {
    const extern: string[] = [];
    page.on('request', (r) => {
      if (/youtube|ytimg|google/.test(r.url())) extern.push(r.url());
    });
    await page.goto(pad);
    await expect(page.locator('h1')).toHaveCount(1);
    const aantal = await page.locator('[data-video]').count();
    if (aantal === 0) {
      await expect(page.locator('.leeg')).toBeVisible();
    } else {
      // Elke video heeft een eigen kop; een gekoppeld project heeft een link.
      expect(await page.locator('.video-item h2').count()).toBe(aantal);
    }
    expect(extern).toEqual([]);
  });
}

for (const pad of ['/videos/', '/en/videos/']) {
  test(`abonneerknop ${pad}: alleen met een echt kanaal, anders geen CTA`, async ({ page }) => {
    await page.goto(pad);
    const cta = page.locator('section.cta a.knop');
    if ((await cta.count()) > 0) {
      await expect(cta).toHaveAttribute('href', /^https:\/\/(www\.|m\.)?youtube\.com\//);
    } else {
      await expect(page.locator('#cta-titel')).toHaveCount(0);
    }
  });
}
