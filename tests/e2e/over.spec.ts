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
    // Een pagina met alleen de melding wordt niet geïndexeerd.
    if (melding > 0)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });
}

test('leeftijd: staat in de HTML en wordt ververst door de server', async ({ page, request }) => {
  const antwoord = await request.get('/leeftijd.json');
  expect(antwoord.status()).toBe(200);
  // Deze header zet alleen de route zelf: het is dus geen bestand van de laatste build.
  expect(antwoord.headers()['x-robots-tag']).toBe('noindex');
  const gegevens = await antwoord.json();
  // Alleen het getal: de geboortedatum mag nooit naar buiten.
  expect(Object.keys(gegevens)).toEqual(['leeftijd']);
  const html = await (await request.get('/over-andy/')).text();
  expect(html).toContain(`<span data-leeftijd>${gegevens.leeftijd}</span>`);
  expect(html).not.toContain('{leeftijd}');
  await page.route('**/leeftijd.json', (r) => r.fulfill({ json: { leeftijd: 77 } }));
  for (const pad of ['/over-andy/', '/en/about/']) {
    await page.goto(pad);
    await expect(page.locator('[data-leeftijd]')).toHaveText('77');
  }
});

test('geen Nederlandse tekst op de Engelse Over-pagina', async ({ page }) => {
  await page.goto('/en/about/');
  await expect(page.locator('main')).not.toContainText('Dit is voorbeeldtekst');
  await expect(page.locator('main')).not.toContainText('schrijnwerker');
});

for (const pad of ['/werkwijze/', '/en/how-we-work/']) {
  test(`${pad}: stappen of eigen tekst, en de verzendregel`, async ({ page }) => {
    await page.goto(pad);
    await expect(page.locator('h1')).toHaveCount(1);
    const stappen = await page.locator('.stappen li').count();
    const proza = await page.locator('.proza').count();
    expect(stappen + proza).toBeGreaterThan(0);
    // Voorlopige stappen zijn gemarkeerd; de verzendregel staat er precies één keer.
    if (stappen > 0) await expect(page.locator('.melding')).toBeVisible();
    expect(
      await page
        .locator('main')
        .getByText(/transport/i)
        .count(),
    ).toBe(1);
  });
}

test('voetlink naar de werkwijze werkt', async ({ page }) => {
  await page.goto('/');
  const href = await page.locator('.voetmenu a[href="/werkwijze/"]').getAttribute('href');
  const antwoord = await page.goto(href!);
  expect(antwoord?.status()).toBe(200);
});
