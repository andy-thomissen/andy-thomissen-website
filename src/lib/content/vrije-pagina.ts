// Inhoud van 'Over Andy' en 'Werkwijze' per taal. Eén regel voor elke taal:
// heeft het Sanity-document (op vast webadres) geen tekst in die taal, dan geen stille
// terugval naar een andere taal. Over Andy toont dan een eerlijke melding (noindex, geen
// hreflang naar die taal); Werkwijze toont voorlopige, neutrale stappen met een melding.
import { TALEN, type Taal } from '../i18n/talen';
import { rijkeTekstHtml } from './rijke-tekst';
import type { Pagina } from './inhoud';

export type VrijeSoort = 'overAndy' | 'werkwijze';

export const VRIJE_SLUG: Record<VrijeSoort, string> = {
  overAndy: 'over-andy',
  werkwijze: 'werkwijze',
};

export interface VrijePaginaInhoud {
  doc: Pagina | undefined;
  /** Opgemaakte tekst in deze taal, of '' als die er niet is. */
  html: string;
  /** Over Andy zonder tekst in deze taal: toon de melding en indexeer niet. */
  melding: boolean;
  /** Werkwijze zonder eigen tekst: toon de neutrale stappen, als voorlopig gemarkeerd. */
  voorlopigeStappen: boolean;
  /** Talen waarin de pagina echte inhoud heeft (voor hreflang). */
  talenMetInhoud: Taal[];
}

export function vrijePagina(paginas: Pagina[], soort: VrijeSoort, taal: Taal): VrijePaginaInhoud {
  const doc = paginas.find((p) => p.slug?.nl?.current === VRIJE_SLUG[soort]);
  const htmlIn = (t: Taal) => rijkeTekstHtml(doc?.inhoud?.[t]);
  const html = htmlIn(taal);
  const talenMetInhoud = TALEN.filter((t) => htmlIn(t) !== '');
  return {
    doc,
    html,
    melding: soort === 'overAndy' && html === '',
    voorlopigeStappen: soort === 'werkwijze' && html === '',
    talenMetInhoud,
  };
}
