// Teksten van de startpagina. NL in de u-vorm; EN vertaald door Claude, Andy leest na.
// Geen verzonnen feiten: geen jaartallen, aantallen of beloftes die niet kloppen.
import type { Taal } from './talen';

const nl = {
  titel: 'Schrijnwerker en meubelmaker in Lanaken',
  beschrijving:
    'Andy Thomissen, ambachtelijke meubelmaker in Lanaken (Limburg): meubels op maat, massief eiken, traditioneel schrijnwerk en restauratie.',
  kicker: 'Schrijnwerker & meubelmaker in Lanaken',
  kop: 'Meubels en interieurs op maat, uit Veldwezelt',
  /** Deel van de kop dat in goud staat; moet letterlijk in `kop` voorkomen. */
  kopAccent: 'op maat',
  uitgelicht: 'Uit de werkplaats',
  intro:
    'Bij Atelier Thomissen in Veldwezelt (Lanaken), vlak bij Maastricht, maakt Andy handgemaakte meubels en kasten op maat, met traditionele houtverbindingen en oog voor massief hout.',
  bekijkProjecten: 'Bekijk projecten',
  dienstenKicker: 'Wat Andy maakt',
  dienstenTitel: 'Diensten',
  alleDiensten: 'Alle diensten',
  projectenKicker: 'Uit de werkplaats',
  projectenTitel: 'Projecten',
  alleProjecten: 'Alle projecten',
  videoKicker: 'Op YouTube',
  videoTitel: 'Nieuwste video',
  alleVideos: 'Alle video’s',
  werkwijzeKicker: 'Zo werkt het',
  werkwijzeTitel: 'Van idee tot meubel',
  stappen: [
    ['Aanvraag', 'U beschrijft wat u zoekt, eventueel met foto’s of een schets.'],
    ['Ontwerp', 'Vorm, hout en budget worden samen afgestemd.'],
    ['Maken', 'Het meubel wordt op maat gemaakt.'],
    [
      'Levering',
      'In de regio levert Andy zelf; verder weg wordt het verzonden. De transportkosten zijn dan voor de klant.',
    ],
  ] as [string, string][],
  meerOverWerkwijze: 'Meer over de werkwijze',
  reviewsKicker: 'Klanten aan het woord',
  reviewsTitel: 'Reviews',
  ctaTitel: 'Iets op maat laten maken?',
  ctaTekst: 'Vertel wat u zoekt en voeg eventueel foto’s of een schets toe.',
};

export type HomeTeksten = typeof nl;

const en: HomeTeksten = {
  titel: 'Joiner and furniture maker in Belgium',
  beschrijving:
    'Custom furniture in Belgium by Andy Thomissen: solid oak, traditional joinery, fitted cabinets and furniture restoration in Lanaken, Limburg.',
  kicker: 'Joiner & furniture maker in Lanaken',
  kop: 'Bespoke furniture and interiors from Veldwezelt, Belgium',
  kopAccent: 'Bespoke',
  uitgelicht: 'From the workshop',
  intro:
    'At Atelier Thomissen in Veldwezelt, Lanaken (Belgium), near Maastricht, Andy makes handcrafted furniture and fitted cabinets with traditional wood joints and a focus on solid wood.',
  bekijkProjecten: 'View projects',
  dienstenKicker: 'What Andy makes',
  dienstenTitel: 'Services',
  alleDiensten: 'All services',
  projectenKicker: 'From the workshop',
  projectenTitel: 'Projects',
  alleProjecten: 'All projects',
  videoKicker: 'On YouTube',
  videoTitel: 'Latest video',
  alleVideos: 'All videos',
  werkwijzeKicker: 'How it works',
  werkwijzeTitel: 'From idea to finished piece',
  stappen: [
    ['Request', 'You describe what you are looking for, with photos or a sketch if you like.'],
    ['Design', 'Shape, wood and budget are agreed together.'],
    ['Making', 'The piece is made to measure.'],
    [
      'Delivery',
      'In the region Andy delivers it himself; further away it is shipped, with transport costs paid by the customer.',
    ],
  ],
  meerOverWerkwijze: 'More about Andy’s way of working',
  reviewsKicker: 'What customers say',
  reviewsTitel: 'Reviews',
  ctaTitel: 'Want something made to measure?',
  ctaTekst: 'Tell Andy what you are looking for and add photos or a sketch if you like.',
};

export const HOME: Record<Taal, HomeTeksten> = { nl, en };
