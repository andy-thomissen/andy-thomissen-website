import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/** Axe in rusttoestand (zie toegankelijkheid.spec.ts). */
export async function geenAxeFouten(page: Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const resultaat = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(resultaat.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
}

/** Geen horizontaal scrollen. */
export async function geenHorizontaalScrollen(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    ),
  ).toBe(true);
}

/** Alle hrefs van links in een container. */
export async function links(page: Page, selector: string): Promise<string[]> {
  return page
    .locator(selector)
    .evaluateAll((els) => els.map((el) => el.getAttribute('href') ?? ''));
}
