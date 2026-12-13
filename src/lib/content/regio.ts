// Regiopagina's: alleen met unieke inhoud. Een regio krijgt in een taal alleen een
// pagina als ze daar een eigen tekst heeft (VEREIST.regio: titel en intro) én
// minstens één project of gemeente. Zo ontstaan geen doorgeefluik-pagina's.
import type { Taal } from '../i18n/talen';
import type { Regio } from './inhoud';
import { detailOpties } from './routes';
import { taalPaden } from '../sanity/taal';

const heeftLokaleInhoud = (r: Regio) =>
  (r.projecten?.length ?? 0) > 0 || (r.gemeenten?.filter((g) => g.trim()).length ?? 0) > 0;

export function regioPaden(regios: Regio[], taal: Taal) {
  return taalPaden(regios.filter(heeftLokaleInhoud), taal, detailOpties<Regio>('regios'));
}
