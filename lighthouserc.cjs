// Lighthouse CI (#37): het performancebudget uit CLAUDE.md, hard afgedwongen per PR.
// Per paginatype één pagina. Detailpagina's worden uit de build gekozen, zodat de lijst
// blijft kloppen als de content (en dus de slugs) verandert.
const fs = require('node:fs');
const path = require('node:path');

const POORT = 4323;

// Vóór de lancering staat alles bewust op noindex. Dan telt de audit is-crawlable niet
// mee; zodra VOOR_LANCERING op false staat (#42) weer wel, zonder handwerk.
const VOOR_LANCERING = /^export const VOOR_LANCERING = true;?$/m.test(
  fs.readFileSync(path.join(__dirname, 'src/lib/site.ts'), 'utf8'),
);
const ASSETS = path.join(__dirname, '.cloudflare/output/v1/workers/default/assets');

/** De eerste gebouwde detailpagina onder een overzicht, of niets. */
function eersteDetail(overzicht, uitgesloten = []) {
  const map = path.join(ASSETS, overzicht);
  if (!fs.existsSync(map)) return [];
  const sub = fs
    .readdirSync(map, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !uitgesloten.includes(d.name))
    .filter((d) => fs.existsSync(path.join(map, d.name, 'index.html')))
    .map((d) => d.name)
    .sort();
  return sub.length ? [`/${overzicht}/${sub[0]}/`] : [];
}

const PADEN = [
  '/',
  '/en/',
  '/diensten/',
  ...eersteDetail('diensten'),
  '/projecten/',
  // /projecten/dienst/<dienst>/ is een gefilterd overzicht, geen projectdetail.
  ...eersteDetail('projecten', ['dienst']),
  '/videos/',
  '/over-andy/',
  '/werkwijze/',
  '/veelgestelde-vragen/',
  '/contact/',
  '/aanvraag/',
  ...eersteDetail('regio'),
  '/privacy/',
];

const fout = (instelling) => ['error', instelling];

module.exports = {
  ci: {
    collect: {
      startServerCommand: `pnpm preview --port ${POORT}`,
      startServerReadyPattern: `localhost:${POORT}`,
      url: PADEN.map((p) => `http://localhost:${POORT}${p}`),
      numberOfRuns: 3,
      settings: {
        chromeFlags: '--no-sandbox --headless=new',
        ...(VOOR_LANCERING ? { skipAudits: ['is-crawlable'] } : {}),
      },
    },
    assert: {
      aggregationMethod: 'median-run',
      assertions: {
        'categories:performance': fout({ minScore: 0.95 }),
        'categories:accessibility': fout({ minScore: 0.95 }),
        'categories:best-practices': fout({ minScore: 0.95 }),
        'categories:seo': fout({ minScore: 0.95 }),
        'largest-contentful-paint': fout({ maxNumericValue: 2500 }),
        'cumulative-layout-shift': fout({ maxNumericValue: 0.1 }),
        // INP is niet in een labtest te meten; Total Blocking Time is de gangbare
        // labvervanger. Echte INP-cijfers komen uit Cloudflare Web Analytics (#36).
        'total-blocking-time': fout({ maxNumericValue: 200 }),
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: 'lighthouse-rapport',
    },
  },
};
