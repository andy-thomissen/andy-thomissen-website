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
  optioneel: '(optioneel)',
  fotos: 'Foto’s',
  vorigeFoto: 'Vorige foto',
  volgendeFoto: 'Volgende foto',
  sluiten: 'Sluiten',
  fotoVan: (n: number, totaal: number) => `Foto ${n} van ${totaal}`,
  sterren: (n: number) => `${n} van 5 sterren`,
  videoAfspelen: (titel: string) => `Video afspelen: ${titel}`,
  videoPrivacy: 'Pas als u op afspelen klikt, laadt de video van YouTube (youtube-nocookie.com).',
  videoOpYoutube: 'Bekijk op YouTube',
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
  optioneel: '(optional)',
  fotos: 'Photos',
  vorigeFoto: 'Previous photo',
  volgendeFoto: 'Next photo',
  sluiten: 'Close',
  fotoVan: (n: number, totaal: number) => `Photo ${n} of ${totaal}`,
  sterren: (n: number) => `${n} out of 5 stars`,
  videoAfspelen: (titel: string) => `Play video: ${titel}`,
  videoPrivacy: 'The video only loads from YouTube (youtube-nocookie.com) when you click play.',
  videoOpYoutube: 'Watch on YouTube',
};

export const TEKSTEN: Record<Taal, UiTeksten> = { nl, en };

export const t = (taal: Taal): UiTeksten => TEKSTEN[taal];
