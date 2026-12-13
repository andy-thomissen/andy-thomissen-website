import { test, expect } from '@playwright/test';

test.describe('componenten (styleguide)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/styleguide/');
  });

  test('pagina is noindex', async ({ page }) => {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });

  test('lightbox: openen, bladeren, sluiten met Escape, focus terug', async ({ page }) => {
    const galerij = page.locator('[data-galerij]');
    const miniaturen = galerij.locator('a.miniatuur');
    const dialog = galerij.getByRole('dialog', { name: 'Foto’s' });

    await miniaturen.nth(0).click();
    await expect(dialog).toBeVisible();
    const groot = dialog.locator('img[data-groot]');
    await expect(groot).toHaveAttribute('src', '/voorbeeld/tafel.svg');
    await expect(groot).toHaveAttribute('alt', 'Voorbeeldbeeld: tafel');
    await expect(dialog.locator('[data-lb-teller]')).toHaveText('Foto 1 van 6');

    await dialog.getByRole('button', { name: 'Volgende foto' }).click();
    await expect(groot).toHaveAttribute('src', '/voorbeeld/kast.svg');
    await page.keyboard.press('ArrowLeft');
    await expect(groot).toHaveAttribute('src', '/voorbeeld/tafel.svg');
    await page.keyboard.press('ArrowLeft');
    await expect(dialog.locator('[data-lb-teller]')).toHaveText('Foto 6 van 6');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(miniaturen.nth(5)).toBeFocused();
  });

  test('lightbox: sluitknop en klik op de achtergrond', async ({ page }) => {
    const galerij = page.locator('[data-galerij]');
    const dialog = galerij.getByRole('dialog');
    await galerij.locator('a.miniatuur').nth(1).click();
    await dialog.getByRole('button', { name: 'Sluiten' }).click();
    await expect(dialog).toBeHidden();

    await galerij.locator('a.miniatuur').nth(1).click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(dialog).toBeHidden();
  });

  test('lightbox: kondigt foto en beschrijving aan bij bladeren', async ({ page }) => {
    const galerij = page.locator('[data-galerij]');
    await galerij.locator('a.miniatuur').first().click();
    const dialog = galerij.getByRole('dialog');
    await dialog.getByRole('button', { name: 'Volgende foto' }).click();
    await expect(dialog.locator('[data-lb-aankondiging]')).toHaveText(
      'Foto 2 van 6: Voorbeeldbeeld: kast',
    );
  });

  test('lightbox: klik naast de foto sluit, klik op de foto niet', async ({ page, isMobile }) => {
    test.skip(isMobile, 'op smalle schermen vult de foto de hele breedte');
    const galerij = page.locator('[data-galerij]');
    await galerij.locator('a.miniatuur').first().click();
    const dialog = galerij.getByRole('dialog');
    await dialog.locator('img[data-groot]').click();
    await expect(dialog).toBeVisible();
    const figuur = (await dialog.locator('.lb-figuur').boundingBox())!;
    const foto = (await dialog.locator('img[data-groot]').boundingBox())!;
    // Een punt in de figuur, links van de foto.
    await page.mouse.click((figuur.x + foto.x) / 2, foto.y + foto.height / 2);
    await expect(dialog).toBeHidden();
  });

  test('primaire knop: zichtbare hoverstaat', async ({ page, isMobile }) => {
    test.skip(isMobile, 'geen hover op aanraakschermen');
    const knop = page.locator('.knop--primair').first();
    const voor = await knop.evaluate((el) => getComputedStyle(el).backgroundColor);
    await knop.hover();
    await expect
      .poll(() => knop.evaluate((el) => getComputedStyle(el).backgroundColor))
      .not.toBe(voor);
  });

  test('FAQ: één vraag tegelijk open', async ({ page }) => {
    const vragen = page.locator('.faq details');
    await vragen.nth(0).locator('summary').click();
    await expect(vragen.nth(0)).toHaveAttribute('open', '');
    await vragen.nth(1).locator('summary').click();
    await expect(vragen.nth(1)).toHaveAttribute('open', '');
    await expect(vragen.nth(0)).not.toHaveAttribute('open', '');
  });

  test('kaart: hele kaart klikbaar via de titellink', async ({ page }) => {
    const kaart = page.locator('.kaart').first();
    await kaart.scrollIntoViewIfNeeded();
    const doos = (await kaart.boundingBox())!;
    // Klik onderaan in de kaart (niet op de titel): de uitgerekte link vangt de klik.
    await page.mouse.click(doos.x + doos.width / 2, doos.y + doos.height - 8);
    await expect(page).toHaveURL(/#kaarten$/);
  });

  test('formulier: label hoort bij het veld, fout is gekoppeld', async ({ page }) => {
    await expect(page.getByLabel('Naam')).toHaveAttribute('required', '');
    const plaats = page.getByLabel('Plaats');
    await expect(plaats).toHaveAttribute('aria-invalid', 'true');
    await expect(plaats).toHaveAccessibleDescription('Voorbeeld van een foutmelding.');
  });
});

test.describe('componenten zonder JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('een miniatuur is een gewone link naar het grote beeld', async ({ page }) => {
    await page.goto('/styleguide/');
    await expect(page.locator('a.miniatuur').first()).toHaveAttribute(
      'href',
      '/voorbeeld/tafel.svg',
    );
  });
});
