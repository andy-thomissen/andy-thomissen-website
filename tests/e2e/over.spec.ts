import { test, expect } from '@playwright/test';

for (const [pad, titel] of [
  ['/over-andy/', 'Over Andy'],
  ['/en/about/', 'About Andy'],
] as const) {
  test(`${pad}: verhaal uit het CMS, met CTA`, async ({ page }) => {
    await page.goto(pad);
    await expect(page.locator('h1')).toHaveText(titel);
    // Inhoud in deze taal, of een eerlijke melding: nooit stil Nederlands op de Engelse pagina.
    const proza = await page.locator('.proza').count();
    const melding = await page.locator('.melding').count();
    expect(proza + melding).toBeGreaterThan(0);
    await expect(page.locator('#cta-titel')).toHaveCount(1);
  });
}

for (const pad of ['/werkwijze/', '/en/how-we-work/']) {
  test(`${pad}: stappen of eigen tekst, en de verzendregel`, async ({ page }) => {
    await page.goto(pad);
    await expect(page.locator('h1')).toHaveCount(1);
    const stappen = await page.locator('.stappen li').count();
    const proza = await page.locator('.proza').count();
    expect(stappen + proza).toBeGreaterThan(0);
    await expect(page.locator('.verzending')).toContainText(/transport/i);
  });
}

test('voetlink naar de werkwijze werkt', async ({ page }) => {
  await page.goto('/');
  const href = await page.locator('.voetmenu a[href="/werkwijze/"]').getAttribute('href');
  const antwoord = await page.goto(href!);
  expect(antwoord?.status()).toBe(200);
});
