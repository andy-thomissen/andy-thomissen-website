import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { FOUTPAGINAS, PAGINAS } from './paginas';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const pad of [...PAGINAS, ...FOUTPAGINAS]) {
  test(`geen WCAG 2.2 AA-overtredingen op ${pad}`, async ({ page }) => {
    await page.goto(pad);
    const resultaat = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(resultaat.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}
