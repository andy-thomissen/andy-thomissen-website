// Cloudflare levert bij een onbekende URL de dichtstbijzijnde `404.html` (assets.notFoundHandling).
// Astro bouwt een 404 in een submap als `<taal>/404/index.html`; deze integratie zet die
// na de build om naar `<taal>/404.html`, zodat /en/... de Engelse 404 krijgt.
import { existsSync, renameSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

/** @param {{ talen: string[] }} opties */
export default function taal404({ talen }) {
  return {
    name: 'taal-404',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        for (const taal of talen) {
          const bron = join(root, taal, '404', 'index.html');
          if (!existsSync(bron)) continue;
          renameSync(bron, join(root, taal, '404.html'));
          rmSync(join(root, taal, '404'), { recursive: true, force: true });
          logger.info(`${taal}/404.html aangemaakt`);
        }
      },
    },
  };
}
