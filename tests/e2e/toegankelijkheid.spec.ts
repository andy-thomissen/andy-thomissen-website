import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGINAS = ['/', '/brand/logo-concepten/'];
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const pad of PAGINAS) {
  test(`geen WCAG 2.2 AA-overtredingen op ${pad}`, async ({ page }) => {
    await page.goto(pad);
    const resultaat = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(resultaat.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}
