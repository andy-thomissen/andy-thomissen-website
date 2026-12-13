// Regiopagina's: alleen met unieke inhoud. Een regio krijgt in een taal alleen een
// pagina als ze daar volledig is (VEREIST.regio in sanity/vertaling.ts: titel en intro)
// én in die taal lokale inhoud heeft: minstens één gemeente, of minstens één project
// dat in die taal een pagina heeft. Zo ontstaan geen doorgeefluik-pagina's.
import type { Taal } from '../i18n/talen';
import type { Regio } from './inhoud';
import { detailOpties, detailPad } from './routes';
import { taalPaden, type TaalOpties } from '../sanity/taal';

const heeftGemeenten = (r: Regio) => (r.gemeenten ?? []).some((g) => g.trim() !== '');

const heeftProjectIn = (r: Regio, taal: Taal) =>
  (r.projecten ?? []).some((p) => detailPad('projecten', p, taal) !== undefined);

/** Taalopties: de gewone vereisten plus "lokale inhoud in die taal" als extra veld. */
function opties(): TaalOpties<Regio> {
  const basis = detailOpties<Regio>('regios');
  return {
    ...basis,
    vereist: (r) => [
      ...basis.vereist(r),
      {
        nl: heeftGemeenten(r) || heeftProjectIn(r, 'nl') ? 'ja' : '',
        en: heeftGemeenten(r) || heeftProjectIn(r, 'en') ? 'ja' : '',
      },
    ],
  };
}

export function regioPaden(regios: Regio[], taal: Taal) {
  return taalPaden(regios, taal, opties());
}
