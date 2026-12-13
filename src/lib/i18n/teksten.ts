// UI-teksten per taal. NL in de u-vorm. EN vertaald door Claude; Andy leest na.
import type { Taal } from './talen';

const nl = {
  naarInhoud: 'Naar de inhoud',
  ondertitel: 'Schrijnwerk & maatmeubelen',
  naarHome: 'Atelier Thomissen, naar de startpagina',
  taalKiezen: 'Taal',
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
  hoofdmenu: 'Hoofdmenu',
  voetmenu: 'Meer over Atelier Thomissen',
  menu: 'Menu',
  menuSluiten: 'Menu sluiten',
  navDiensten: 'Diensten',
  navProjecten: 'Projecten',
  navVideos: 'Video’s',
  navOverAndy: 'Over Andy',
  navWerkwijze: 'Werkwijze',
  navFaq: 'Vragen',
  navContact: 'Contact',
  ctaAanvraag: 'Laat iets op maat maken',
  inOpbouwMelding:
    'Deze website is in opbouw. Teksten, beelden en projecten zijn voorlopig voorbeelden en worden binnenkort vervangen door het echte werk en de eigen woorden van Andy.',
};

export type UiTeksten = typeof nl;

const en: UiTeksten = {
  naarInhoud: 'Skip to content',
  ondertitel: 'Joinery & bespoke furniture',
  naarHome: 'Atelier Thomissen, to the home page',
  taalKiezen: 'Language',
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
  hoofdmenu: 'Main menu',
  voetmenu: 'More about Atelier Thomissen',
  menu: 'Menu',
  menuSluiten: 'Close menu',
  navDiensten: 'Services',
  navProjecten: 'Projects',
  navVideos: 'Videos',
  navOverAndy: 'About Andy',
  navWerkwijze: 'How Andy works',
  navFaq: 'FAQ',
  navContact: 'Contact',
  ctaAanvraag: 'Request a bespoke piece',
  inOpbouwMelding:
    'This website is under construction. Texts, images and projects are examples for now and will soon be replaced by Andy’s real work and his own words.',
};

export const TEKSTEN: Record<Taal, UiTeksten> = { nl, en };

export const t = (taal: Taal): UiTeksten => TEKSTEN[taal];
