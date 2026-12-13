// Teksten van de inhoudspagina's. NL in de u-vorm; EN vertaald door Claude, Andy leest na.
import type { Taal } from './talen';

const nl = {
  diensten: {
    titel: 'Diensten',
    beschrijving:
      'De diensten van Atelier Thomissen, schrijnwerker in Lanaken: meubels op maat, kasten en inbouwmeubelen, interieurbouw en meer.',
    kicker: 'Wat Andy maakt',
    intro:
      'Van een losse tafel tot een complete inbouwkast: alles wordt ontworpen en gemaakt voor uw ruimte. Kies een dienst voor meer uitleg, voorbeelden en veelgestelde vragen.',
  },
  dienst: {
    inHetKort: 'In het kort',
    verzending:
      'Woont u verder weg? Dit meubel kan verzonden worden, ook naar het buitenland. De transportkosten zijn voor de klant.',
    projectenTitel: 'Projecten',
    faqTitel: 'Veelgestelde vragen',
    ctaTitel: 'Iets in deze richting laten maken?',
    ctaTekst: 'Beschrijf wat u zoekt; Andy denkt graag met u mee.',
    alleDiensten: 'Alle diensten',
  },
};

export type PaginaTeksten = typeof nl;

const en: PaginaTeksten = {
  diensten: {
    titel: 'Services',
    beschrijving:
      'The services of Atelier Thomissen, joiner in Lanaken, Belgium: bespoke furniture, cabinets and built-ins, interior joinery and more.',
    kicker: 'What Andy makes',
    intro:
      'From a single table to a complete built-in wardrobe: everything is designed and made for your space. Choose a service for more explanation, examples and frequently asked questions.',
  },
  dienst: {
    inHetKort: 'In short',
    verzending:
      'Live further away? This piece can be shipped, also abroad. Transport costs are paid by the customer.',
    projectenTitel: 'Projects',
    faqTitel: 'Frequently asked questions',
    ctaTitel: 'Want something along these lines?',
    ctaTekst: 'Describe what you are looking for; Andy is happy to think along with you.',
    alleDiensten: 'All services',
  },
};

export const PAGINAS: Record<Taal, PaginaTeksten> = { nl, en };
