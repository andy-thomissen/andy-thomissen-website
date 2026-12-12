// UI-teksten per taal. NL in de u-vorm. EN vertaald door Claude; Andy leest na.
import type { Taal } from './talen';

const nl = {
  naarInhoud: 'Naar de inhoud',
  ondertitel: 'Schrijnwerk & maatmeubelen',
  naarHome: 'Atelier Thomissen, naar de startpagina',
  taalKiezen: 'Taal',
  inOpbouw: 'Website in opbouw.',
  adresLabel: 'Adres',
  nietGevondenTitel: 'Pagina niet gevonden',
  nietGevondenTekst: 'Deze pagina bestaat niet (meer). Misschien is ze verhuisd.',
  naarStart: 'Naar de startpagina',
  land: 'België',
  kruimelpad: 'Kruimelpad',
  start: 'Start',
};

export type UiTeksten = typeof nl;

const en: UiTeksten = {
  naarInhoud: 'Skip to content',
  ondertitel: 'Joinery & bespoke furniture',
  naarHome: 'Atelier Thomissen, to the home page',
  taalKiezen: 'Language',
  inOpbouw: 'Website under construction.',
  adresLabel: 'Address',
  nietGevondenTitel: 'Page not found',
  nietGevondenTekst: 'This page does not exist (anymore). It may have moved.',
  naarStart: 'Go to the home page',
  land: 'Belgium',
  kruimelpad: 'Breadcrumb',
  start: 'Home',
};

export const TEKSTEN: Record<Taal, UiTeksten> = { nl, en };

export const t = (taal: Taal): UiTeksten => TEKSTEN[taal];
