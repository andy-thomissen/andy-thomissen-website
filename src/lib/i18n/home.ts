// Teksten van de startpagina. NL in de u-vorm; EN vertaald door Claude, Andy leest na.
// Geen verzonnen feiten: geen jaartallen, aantallen of beloftes die niet kloppen.
import type { Taal } from './talen';

const nl = {
  titel: 'Schrijnwerker en meubelmaker in Lanaken',
  beschrijving:
    'Schrijnwerker en meubelmaker Andy Thomissen uit Veldwezelt (Lanaken) maakt tafels, kasten, trappen en interieurs op maat. Verzending is mogelijk.',
  kicker: 'Schrijnwerker & meubelmaker in Lanaken',
  kop: 'Meubels en interieurs op maat, uit Veldwezelt',
  /** Deel van de kop dat in goud staat; moet letterlijk in `kop` voorkomen. */
  kopAccent: 'op maat',
  uitgelicht: 'Uit de werkplaats',
  intro:
    'Atelier Thomissen is het bedrijf van schrijnwerker en meubelmaker Andy Thomissen uit Lanaken, vlak bij Maastricht. Van eettafel tot inbouwkast: ontworpen en gemaakt voor uw ruimte.',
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
    'Joiner and furniture maker Andy Thomissen from Lanaken, Belgium, makes custom tables, cabinets, staircases and interiors. Shipping is available.',
  kicker: 'Joiner & furniture maker in Lanaken',
  kop: 'Bespoke furniture and interiors from Veldwezelt, Belgium',
  kopAccent: 'Bespoke',
  uitgelicht: 'From the workshop',
  intro:
    'Atelier Thomissen is the business of joiner and furniture maker Andy Thomissen from Lanaken, Belgium, close to Maastricht. From dining table to built-in wardrobe: designed and made for your space.',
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
