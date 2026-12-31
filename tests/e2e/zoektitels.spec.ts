// De titels voor zoekmachines (#106) staan echt op de pagina's, en de kop blijft kort.
import { expect, test } from '@playwright/test';

const PAGINAS = [
  ['/', 'Schrijnwerker en meubelmaker in Lanaken'],
  ['/diensten/', 'Schrijnwerk en maatwerk in Lanaken'],
  ['/projecten/', 'Meubels en interieurs op maat: projecten'],
  ['/veelgestelde-vragen/', 'Vragen over meubels en kasten op maat'],
  ['/contact/', 'Contact: schrijnwerker in Lanaken'],
  ['/en/services/', 'Joinery services in Lanaken, Belgium'],
] as const;

for (const [pad, titel] of PAGINAS) {
  test(`${pad} heeft de zoektitel`, async ({ page }) => {
    await page.goto(pad);
    await expect(page).toHaveTitle(`${titel} | Atelier Thomissen`);
  });
}

test('dienst en Over Andy: zoektitel in de titel, korte titel als kop', async ({ page }) => {
  // De titel van een dienst komt uit Sanity en mag daar veranderen, zolang de zoekterm erin staat.
  await page.goto('/diensten/kasten-en-inbouwmeubelen/');
  await expect(page).toHaveTitle(/^Kast(en)? op maat .*inbouwkasten.* \| Atelier Thomissen$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kasten en inbouwmeubelen');
  await page.goto('/over-andy/');
  await expect(page).toHaveTitle('Andy Thomissen, schrijnwerker in Lanaken | Atelier Thomissen');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Over Andy');
});
