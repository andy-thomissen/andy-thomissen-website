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
  projecten: {
    titel: 'Projecten',
    beschrijving:
      'Projecten van Atelier Thomissen: meubels en interieurs op maat, met foto’s en het verhaal erachter.',
    kicker: 'Uit de werkplaats',
    intro: 'Een greep uit het werk van Andy, met foto’s en het verhaal erachter.',
    filterLabel: 'Toon projecten per dienst',
    alle: 'Alle projecten',
    gefilterdTitel: (dienst: string) => `Projecten: ${dienst}`,
    gefilterdBeschrijving: (dienst: string) =>
      `Projecten van Atelier Thomissen in de categorie ${dienst.toLowerCase()}.`,
    geen: 'Er zijn nog geen projecten in deze categorie.',
  },
  project: {
    inHetKort: 'In het kort',
    fotos: 'Foto’s',
    verhaal: 'Het verhaal',
    gegevens: 'Gegevens',
    materialen: 'Materialen',
    afmetingen: 'Afmetingen',
    plaats: 'Plaats',
    opgeleverd: 'Opgeleverd',
    diensten: 'Dienst',
    video: 'Video',
    gerelateerd: 'Andere projecten',
    ctaTitel: 'Zoiets ook laten maken?',
    ctaTekst: 'Vertel wat u voor ogen hebt; elk meubel wordt op maat gemaakt.',
    alleProjecten: 'Alle projecten',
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
  projecten: {
    titel: 'Projects',
    beschrijving:
      'Projects by Atelier Thomissen: bespoke furniture and interiors, with photos and the story behind them.',
    kicker: 'From the workshop',
    intro: 'A selection of Andy’s work, with photos and the story behind it.',
    filterLabel: 'Show projects by service',
    alle: 'All projects',
    gefilterdTitel: (dienst: string) => `Projects: ${dienst}`,
    gefilterdBeschrijving: (dienst: string) =>
      `Projects by Atelier Thomissen in the category ${dienst.toLowerCase()}.`,
    geen: 'There are no projects in this category yet.',
  },
  project: {
    inHetKort: 'In short',
    fotos: 'Photos',
    verhaal: 'The story',
    gegevens: 'Details',
    materialen: 'Materials',
    afmetingen: 'Dimensions',
    plaats: 'Location',
    opgeleverd: 'Completed',
    diensten: 'Service',
    video: 'Video',
    gerelateerd: 'Other projects',
    ctaTitel: 'Want something like this?',
    ctaTekst: 'Tell Andy what you have in mind; every piece is made to measure.',
    alleProjecten: 'All projects',
  },
};

export const PAGINAS: Record<Taal, PaginaTeksten> = { nl, en };
