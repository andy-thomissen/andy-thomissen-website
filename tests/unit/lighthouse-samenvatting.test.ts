import { describe, it, expect } from 'vitest';
import { samenvatting } from '../../scripts/lighthouse/samenvatting.mjs';

const run = (url: string, representatief: boolean, performance: number) => ({
  url,
  isRepresentativeRun: representatief,
  summary: { performance, accessibility: 1, 'best-practices': 0.96, seo: 1 },
});

describe('Lighthouse-samenvatting voor de PR', () => {
  it('één regel per pagina, alleen de representatieve run', () => {
    const t = samenvatting([
      run('http://localhost:4323/', true, 0.99),
      run('http://localhost:4323/', false, 0.5),
      run('http://localhost:4323/contact/', true, 0.97),
    ]);
    expect(t).toContain('| / | 99 | 100 | 96 | 100 |');
    expect(t).toContain('| /contact/ | 97 | 100 | 96 | 100 |');
    expect(t).not.toContain('| 50 |');
  });
  it('scores onder 95 vallen op', () => {
    expect(samenvatting([run('http://localhost:4323/', true, 0.9)])).toContain('**90** (onder 95)');
  });
  it('zonder resultaten een duidelijke melding', () => {
    expect(samenvatting([])).toContain('Geen Lighthouse-resultaten');
  });
});
