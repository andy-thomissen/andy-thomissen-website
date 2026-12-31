import { test, expect, type Page } from '@playwright/test';
import { geenAxeFouten } from './hulp';

test.use({ javaScriptEnabled: false });

async function vulIn(page: Page, extra: Record<string, string> = {}) {
  await page.getByLabel('Een meubel (tafel, dressoir, bureau …)').check();
  await page
    .getByLabel('Omschrijving')
    .fill(extra.omschrijving ?? 'Een eiken eettafel voor acht personen, met een massief blad.');
  await page.getByLabel('Plaats en land').fill('Maastricht, Nederland');
  await page.getByLabel('Naam').fill('Voorbeeldnaam');
  await page.getByLabel('E-mailadres').fill(extra.email ?? 'dev@example.com');
  if (extra.toestemming !== 'nee') {
    await page.getByLabel(/Ik heb kennisgenomen/).check();
  }
}

test.describe('aanvraagformulier (zonder JavaScript)', () => {
  test('alle velden, met labels, en de transportmelding', async ({ page }) => {
    await page.goto('/aanvraag/');
    for (const label of [
      'Omschrijving',
      'Afmetingen',
      'Budgetindicatie',
      'Gewenste termijn',
      'Plaats en land',
      'Naam',
      'E-mailadres',
      'Telefoon',
    ]) {
      await expect(page.getByLabel(label, { exact: false }).first()).toBeVisible();
    }
    await expect(page.locator('input[type="file"][name="bijlagen"]')).toHaveCount(1);
    await expect(page.locator('form')).toContainText('transportkosten zijn voor de klant');
  });

  test('zonder mailconfiguratie zegt het formulier eerlijk dat het nog niet actief is', async ({
    page,
  }) => {
    await page.goto('/aanvraag/');
    await expect(page.locator('.melding')).toContainText('nog geen aanvragen');
    await expect(page.locator('.in-opbouw')).toHaveCount(0);
  });

  test('fouten: pagina komt terug met overzicht, meldingen per veld en ingevulde waarden', async ({
    page,
  }) => {
    await page.goto('/aanvraag/');
    await vulIn(page, { email: 'geen-adres', omschrijving: 'kort', toestemming: 'nee' });
    // Browservalidatie uitschakelen: we testen de server.
    await page.locator('form').evaluate((f) => f.setAttribute('novalidate', ''));
    const [antwoord] = await Promise.all([
      page.waitForResponse(
        (r) => r.url().endsWith('/aanvraag/') && r.request().method() === 'POST',
      ),
      page.getByRole('button', { name: 'Aanvraag versturen' }).click(),
    ]);
    expect(antwoord.status()).toBe(422);
    const overzicht = page.locator('.foutoverzicht');
    await expect(overzicht).toBeVisible();
    await expect(overzicht.locator('li')).toHaveCount(3);
    await expect(page.getByLabel('E-mailadres')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.getByLabel('E-mailadres')).toHaveValue('geen-adres');
    await expect(page.getByLabel('Naam')).toHaveValue('Voorbeeldnaam');
  });

  test('honeypot ingevuld: bot krijgt de bedankpagina, er wordt niets verstuurd', async ({
    page,
  }) => {
    await page.goto('/aanvraag/');
    await vulIn(page);
    await page.locator('#veld-hp').evaluate((el: HTMLInputElement) => (el.value = 'spam'));
    await page
      .locator('input[name="t"]')
      .evaluate((el: HTMLInputElement) => (el.value = String(Date.now() - 60_000)));
    await page.getByRole('button', { name: 'Aanvraag versturen' }).click();
    await expect(page).toHaveURL(/\/aanvraag\/bedankt\/$/);
  });

  test('Engelse versie', async ({ page }) => {
    await page.goto('/en/request/');
    await expect(page.locator('h1')).toHaveText('Request a bespoke piece');
    await expect(page.getByRole('button', { name: 'Send request' })).toBeVisible();
  });
});

test.describe('aanvraagformulier: toegankelijkheid', () => {
  test.use({ javaScriptEnabled: true });

  test('leeg formulier en formulier met fouten zijn toegankelijk', async ({ page }) => {
    // Twee volledige axe-scans plus invullen: op WebKit onder volle belasting soms > 30 s.
    test.slow();
    await page.goto('/aanvraag/');
    await geenAxeFouten(page);
    await vulIn(page, { email: 'geen-adres', toestemming: 'nee' });
    await page.locator('form').evaluate((f) => f.setAttribute('novalidate', ''));
    await page.getByRole('button', { name: 'Aanvraag versturen' }).click();
    await expect(page.locator('.foutoverzicht')).toBeVisible();
    await geenAxeFouten(page);
  });
});

test.describe('aanvraagformulier: gedrag', () => {
  test.use({ javaScriptEnabled: true });

  test('na een fout: focus op het overzicht, vinkje toestemming blijft aan', async ({ page }) => {
    await page.goto('/aanvraag/');
    await vulIn(page, { email: 'geen-adres' });
    await page.locator('form').evaluate((f) => f.setAttribute('novalidate', ''));
    await page.getByRole('button', { name: 'Aanvraag versturen' }).click();
    await expect(page.locator('#fouten')).toBeFocused();
    await expect(page.getByLabel(/Ik heb kennisgenomen/)).toBeChecked();
  });

  test('nooit gecachet en ook bereikbaar zonder slash', async ({ page, request }) => {
    const antwoord = await request.get('/aanvraag/');
    expect(antwoord.headers()['cache-control']).toContain('no-store');
    await page.goto('/aanvraag');
    await expect(page.locator('h1')).toHaveText('Iets op maat laten maken');
  });
});
