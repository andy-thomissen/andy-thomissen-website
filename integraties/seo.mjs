// Na de build: leest alle gebouwde HTML-pagina's en maakt
//  - sitemap-nl.xml, sitemap-en.xml en sitemap-index.xml (zonder noindex-pagina's);
//  - per pagina een Open Graph-afbeelding (1200x630) in de huisstijl.
// Draait in Node (astro:build:done), omdat prerendering op workerd geen sharp kan gebruiken.
import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { leesPagina } from '../src/lib/seo/html.ts';
import { onDemandUrls, sitemapXml, sitemapIndexXml } from '../src/lib/seo/sitemap.ts';
import { VOOR_LANCERING } from '../src/lib/site.ts';
import { ogPad, titelRegels } from '../src/lib/seo/og.ts';
import {
  KLEUREN,
  merkGroep,
  FRAUNCES,
  INTER,
  tekstPad,
  NAAM,
  ONDERTITEL,
  svg,
  houtnerf,
  r,
} from '../scripts/brand/merk-svg.mjs';

const TAAL_VAN = (lang = 'nl') => (lang.toLowerCase().startsWith('en') ? 'en' : 'nl');

function htmlBestanden(map) {
  return readdirSync(map).flatMap((naam) => {
    const pad = join(map, naam);
    if (statSync(pad).isDirectory()) return htmlBestanden(pad);
    return naam.endsWith('.html') ? [pad] : [];
  });
}

/** Paginapad uit een bestandspad: .../brand/index.html → /brand/ */
function paginaPad(root, bestand) {
  const rel = relative(root, bestand).split(sep).join('/');
  return '/' + rel.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '/');
}

function ogSvg(titel) {
  const B = 1200;
  const H = 630;
  const marge = 80;
  const grootte = 76;
  const meet = (tekst) => tekstPad(FRAUNCES, tekst, grootte, { spatiering: -0.01 }).breedte;
  const regels = titelRegels(titel, B - 2 * marge, 3, meet);
  const regelHoogte = 88;
  const merkH = 90;
  let inhoud =
    `<rect width="${B}" height="${H}" fill="${KLEUREN.antraciet}"/>` +
    houtnerf(B + 80, H, '#ffffff0d') +
    merkGroep({ x: marge, y: marge, hoogte: merkH, kleurA: KLEUREN.creme, kleurT: KLEUREN.hout });
  const startY = H - marge - 70 - (regels.length - 1) * regelHoogte;
  regels.forEach((regel, i) => {
    const { d } = tekstPad(FRAUNCES, regel, grootte, { spatiering: -0.01 });
    inhoud += `<path fill="${KLEUREN.creme}" transform="translate(${marge} ${r(startY + i * regelHoogte)})" d="${d}"/>`;
  });
  const naam = tekstPad(INTER, `${NAAM.toUpperCase()}  ·  ${ONDERTITEL}`, 20, { spatiering: 0.16 });
  inhoud += `<path fill="${KLEUREN.hout}" transform="translate(${marge} ${H - marge + 10})" d="${naam.d}"/>`;
  return svg({ breedte: B, hoogte: H, inhoud, titel });
}

/** @param {{ site: string }} opties */
export default function seo({ site }) {
  return {
    name: 'seo',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const perTaal = { nl: [], en: [] };
        let ogAantal = 0;
        for (const bestand of htmlBestanden(root)) {
          if (/(^|[\\/])404(\.html|[\\/]index\.html)$/.test(bestand)) continue;
          const pad = paginaPad(root, bestand);
          if (pad.startsWith('/og/')) continue;
          const info = leesPagina(readFileSync(bestand, 'utf-8'));
          if (!info.noindex && info.canonical) {
            perTaal[TAAL_VAN(info.taal)].push({
              loc: info.canonical,
              alternatieven: info.alternatieven,
            });
          }
          const titel = info.ogTitel ?? info.titel.replace(/\s*\|\s*Atelier Thomissen$/, '');
          const doel = join(root, ...ogPad(pad).split('/').filter(Boolean));
          mkdirSync(dirname(doel), { recursive: true });
          await sharp(Buffer.from(ogSvg(titel)), { density: 144 })
            .resize(1200, 630)
            .png({ compressionLevel: 9 })
            .toFile(doel);
          ogAantal++;
        }
        // On-demand pagina's (het formulier) hebben geen HTML-bestand. Vóór de lancering
        // staan ze, net als de rest, op noindex en dus niet in de sitemap.
        if (!VOOR_LANCERING) {
          const extra = onDemandUrls(site);
          for (const taal of Object.keys(perTaal)) perTaal[taal].push(...extra[taal]);
        }
        for (const taal of Object.keys(perTaal)) {
          writeFileSync(join(root, `sitemap-${taal}.xml`), sitemapXml(perTaal[taal]));
        }
        writeFileSync(
          join(root, 'sitemap-index.xml'),
          sitemapIndexXml(Object.keys(perTaal).map((t) => new URL(`/sitemap-${t}.xml`, site).href)),
        );
        logger.info(
          `sitemaps: nl ${perTaal.nl.length}, en ${perTaal.en.length} pagina's; ${ogAantal} OG-afbeeldingen`,
        );
      },
    },
  };
}
