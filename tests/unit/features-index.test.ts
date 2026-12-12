import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const FEATURES_DIR = join(process.cwd(), 'docs', 'features');
const INDEX = join(FEATURES_DIR, 'INDEX.md');

function featureSpecs(): string[] {
  return readdirSync(FEATURES_DIR).filter(
    (f) => f.endsWith('.md') && f !== 'INDEX.md' && f !== '_TEMPLATE.md' && !f.endsWith('.plan.md'),
  );
}

describe('docs/features/INDEX.md', () => {
  it('elk featuredocument staat in INDEX.md', () => {
    const index = readFileSync(INDEX, 'utf-8');
    for (const file of featureSpecs()) {
      const issue = file.match(/^(\d+)-/)?.[1];
      expect(issue, `bestandsnaam zonder issuenummer: ${file}`).toBeDefined();
      expect(index, `#${issue} ontbreekt in INDEX.md`).toMatch(new RegExp(`#${issue}(?![0-9])`));
      expect(index, `${file} ontbreekt in INDEX.md`).toContain(`(${file})`);
    }
  });

  it('index verwijst niet naar niet-bestaande documenten', () => {
    const index = readFileSync(INDEX, 'utf-8');
    const links = [...index.matchAll(/\(([^)\s]+\.md)\)/g)].map((m) => m[1]);
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(existsSync(join(FEATURES_DIR, link)), `link naar ${link} bestaat niet`).toBe(true);
    }
  });
});
