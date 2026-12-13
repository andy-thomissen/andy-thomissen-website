// Zet het Lighthouse-rapport om in een tabel voor de samenvatting van de CI-run (#37).
// Gebruik: node scripts/lighthouse/samenvatting.mjs >> "$GITHUB_STEP_SUMMARY"
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const CATEGORIEEN = [
  ['performance', 'Performance'],
  ['accessibility', 'Toegankelijkheid'],
  ['best-practices', 'Best practices'],
  ['seo', 'SEO'],
];

const MINIMUM = 0.95;

/** Eén regel per pagina (de representatieve run), met de scores als percentage. */
export function samenvatting(manifest) {
  const runs = manifest.filter((r) => r.isRepresentativeRun);
  if (runs.length === 0) return 'Geen Lighthouse-resultaten gevonden.\n';
  const kop = ['Pagina', ...CATEGORIEEN.map(([, naam]) => naam)];
  const regels = runs.map((r) => {
    const pad = new URL(r.url).pathname;
    const scores = CATEGORIEEN.map(([sleutel]) => {
      const score = r.summary?.[sleutel];
      if (typeof score !== 'number') return '-';
      const pct = Math.round(score * 100);
      return score < MINIMUM ? `**${pct}** (onder 95)` : String(pct);
    });
    return [pad, ...scores];
  });
  return [
    '## Lighthouse (mobiel)',
    '',
    `| ${kop.join(' | ')} |`,
    `| ${kop.map(() => '---').join(' | ')} |`,
    ...regels.map((r) => `| ${r.join(' | ')} |`),
    '',
    'Minimum: 95 per categorie. LCP, CLS en TBT staan in het volledige rapport (artefact "lighthouse-rapport").',
    '',
  ].join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const manifest = JSON.parse(readFileSync('lighthouse-rapport/manifest.json', 'utf8'));
  process.stdout.write(samenvatting(manifest));
}
