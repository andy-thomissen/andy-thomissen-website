// Teksten van de startpagina. NL in de u-vorm; EN vertaald door Claude, Andy leest na.
// Geen verzonnen feiten: geen jaartallen, aantallen of beloftes die niet kloppen.
import type { Taal } from './talen';

const nl = {
  titel: 'Schrijnwerker en maatmeubelen in Lanaken',
  beschrijving:
    'Atelier Thomissen: schrijnwerk en maatmeubelen van Andy Thomissen uit Veldwezelt (Lanaken). Tafels, kasten en interieurs op maat; verzending mogelijk.',
  kicker: 'Schrijnwerk & maatmeubelen',
  kop: 'Meubels en interieurs op maat, uit de werkplaats in Veldwezelt',
  intro:
    'Atelier Thomissen is de werkplaats van schrijnwerker Andy Thomissen in Lanaken. Van eettafel tot inbouwkast: ontworpen en gemaakt voor uw ruimte.',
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
    ['Kennismaking', 'U vertelt wat u zoekt. Andy denkt mee over vorm, hout en budget.'],
    ['Ontwerp en offerte', 'U krijgt een voorstel en een duidelijke offerte.'],
    ['Maken', 'Het meubel wordt gemaakt in de werkplaats in Veldwezelt.'],
    [
      'Levering',
      'Andy plaatst het bij u thuis, of het wordt verzonden. De transportkosten zijn voor de klant.',
    ],
  ] as [string, string][],
  meerOverWerkwijze: 'Meer over de werkwijze',
  reviewsKicker: 'Klanten aan het woord',
  reviewsTitel: 'Reviews',
  ctaTitel: 'Iets op maat laten maken?',
  ctaTekst:
    'Vertel wat u zoekt, voeg eventueel foto’s of een schets toe, en u krijgt een antwoord van Andy.',
};

export type HomeTeksten = typeof nl;

const en: HomeTeksten = {
  titel: 'Joiner and bespoke furniture in Lanaken, Belgium',
  beschrijving:
    'Atelier Thomissen: joinery and bespoke furniture by Andy Thomissen from Veldwezelt (Lanaken), Belgium. Custom tables, cabinets and interiors; shipping available.',
  kicker: 'Joinery & bespoke furniture',
  kop: 'Bespoke furniture and interiors from the workshop in Veldwezelt',
  intro:
    'Atelier Thomissen is the workshop of joiner Andy Thomissen in Lanaken, Belgium. From dining table to built-in wardrobe: designed and made for your space.',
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
    [
      'Getting acquainted',
      'You tell what you are looking for. Andy thinks along about shape, wood and budget.',
    ],
    ['Design and quote', 'You receive a proposal and a clear quote.'],
    ['Making', 'The piece is made in the workshop in Veldwezelt.'],
    [
      'Delivery',
      'Andy installs it at your home, or it is shipped. Transport costs are paid by the customer.',
    ],
  ],
  meerOverWerkwijze: 'More about how we work',
  reviewsKicker: 'What customers say',
  reviewsTitel: 'Reviews',
  ctaTitel: 'Want something made to measure?',
  ctaTekst:
    'Tell us what you are looking for, add photos or a sketch if you like, and Andy will get back to you.',
};

export const HOME: Record<Taal, HomeTeksten> = { nl, en };
