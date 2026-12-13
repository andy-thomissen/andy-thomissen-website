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

test('abonneerknop alleen als het kanaal bekend is (geen dode link)', async ({ page }) => {
  await page.goto('/videos/');
  const knop = page.locator('#cta-titel');
  if (await knop.count()) {
    await expect(page.locator('section.cta a.knop')).toHaveAttribute('href', /youtube\.com/);
  }
});
