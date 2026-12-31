import { test, expect, type Page } from '@playwright/test';

for (const pad of ['/contact/', '/en/contact/']) {
  test(`${pad}: adres, aanvraagknop en geen kaartverzoek vooraf`, async ({ page }) => {
    const extern: string[] = [];
    page.on('request', (r) => {
      if (/openstreetmap|tile/.test(r.url())) extern.push(r.url());
    });
    await page.goto(pad);
    await expect(page.locator('main address')).toContainText('Kiezelweg 216');
    await expect(page.locator('main address')).toContainText('3620');
    await expect(page.locator('.aanvraag a.knop')).toHaveAttribute(
      'href',
      /\/(aanvraag|en\/request)\/$/,
    );
    await expect(page.locator('a[href^="https://www.openstreetmap.org/?mlat=50.86"]')).toHaveCount(
      1,
    );
    await expect(page.locator('a[href="https://www.openstreetmap.org/copyright"]')).toHaveCount(1);
    // Ook met de kaart in beeld gaat er niets naar een kaartdienst.
    await page.locator('[data-eigenkaart]').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-eigenkaart]')).toHaveAttribute('data-klaar', '');
    expect(extern).toEqual([]);
  });
}

test('telefoon en e-mail: link als ze er zijn, anders een eerlijke melding', async ({ page }) => {
  await page.goto('/contact/');
  const tel = await page.locator('a[href^="tel:"]').count();
  const mail = await page.locator('a[href^="mailto:"]').count();
  if (tel + mail === 0) await expect(page.locator('.volgt')).toBeVisible();
  else await expect(page.locator('.volgt')).toHaveCount(0);
});

for (const pad of ['/veelgestelde-vragen/', '/en/faq/']) {
  test(`${pad}: vragen uit het CMS als accordion`, async ({ page }) => {
    await page.goto(pad);
    expect(await page.locator('.faq details').count()).toBeGreaterThan(0);
    await page.locator('.faq summary').first().click();
    await expect(page.locator('.faq details').first()).toHaveAttribute('open', '');
  });
}

test.describe('eigen kaart', () => {
  const beeld = (page: Page) =>
    page.locator('[data-vlak]').evaluate((el: HTMLCanvasElement) => el.toDataURL());

  test('zoomknoppen en toetsenbord veranderen het beeld, terug herstelt het', async ({
    browser,
  }) => {
    // Zonder beweging springt de kaart meteen naar het doel: dan zijn beelden vergelijkbaar.
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/contact/');
    const kaart = page.locator('[data-eigenkaart]');
    await kaart.scrollIntoViewIfNeeded();
    await expect(kaart).toHaveAttribute('data-klaar', '');
    const begin = await beeld(page);
    await kaart.getByRole('button', { name: 'Inzoomen' }).click();
    await expect.poll(() => beeld(page)).not.toBe(begin);
    await kaart.getByRole('button', { name: 'Terug naar het atelier' }).click();
    await expect.poll(() => beeld(page)).toBe(begin);
    await page.locator('[data-vlak]').focus();
    await page.keyboard.press('-');
    await expect.poll(() => beeld(page)).not.toBe(begin);
    for (let i = 0; i < 8; i++) await page.keyboard.press('-');
    await expect(kaart.getByRole('button', { name: 'Uitzoomen' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
    await context.close();
  });

  test('zonder JavaScript een vaste kaart, zonder knoppen die niets doen', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/contact/');
    const kaart = page.locator('[data-eigenkaart]');
    await kaart.scrollIntoViewIfNeeded();
    await expect(kaart.getByRole('img')).toBeVisible();
    await expect(kaart.getByRole('button')).toHaveCount(0);
    await context.close();
  });
});
