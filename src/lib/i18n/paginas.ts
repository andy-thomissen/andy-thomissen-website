// Teksten van de inhoudspagina's. NL in de u-vorm; EN vertaald door Claude, Andy leest na.
import type { Taal } from './talen';

const nl = {
  diensten: {
    titel: 'Diensten',
    seoTitel: 'Schrijnwerk en maatwerk in Lanaken',
    beschrijving:
      'Traditioneel schrijnwerk in Limburg: meubels en inbouwkasten op maat, interieurbouw, houten trappen, binnen- en buitenschrijnwerk en restauratie.',
    kicker: 'Wat Andy maakt',
    intro:
      'Van een massief eiken meubel op maat tot een complete inbouwkast: Andy maakt houten meubels, interieurs en trappen voor uw ruimte. Hebt u een vraag over binnen- of buitenschrijnwerk, houten ramen en deuren op maat of de restauratie van antieke meubels? Bespreek de mogelijkheden met Andy in zijn atelier in Veldwezelt (Lanaken), vlak bij Maastricht.',
  },
  dienst: {
    inHetKort: 'In het kort',
    verzending:
      'Woont u verder weg? Dit meubel kan verzonden worden. De transportkosten zijn voor de klant.',
    projectenTitel: 'Projecten',
    faqTitel: 'Veelgestelde vragen',
    ctaTitel: 'Iets in deze richting laten maken?',
    ctaTekst: 'Beschrijf wat u zoekt; Andy denkt graag met u mee.',
    alleDiensten: 'Alle diensten',
  },
  projecten: {
    titel: 'Projecten',
    seoTitel: 'Meubels en interieurs op maat: projecten',
    beschrijving:
      'Projecten van Atelier Thomissen, schrijnwerker in Lanaken: meubels en interieurs op maat, met foto’s en het verhaal erachter.',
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
    ctaTekst: 'Vertel wat u voor ogen hebt; Andy denkt graag met u mee.',
    alleProjecten: 'Alle projecten',
  },
};

export type PaginaTeksten = typeof nl;

const en: PaginaTeksten = {
  diensten: {
    titel: 'Services',
    seoTitel: 'Joinery services in Lanaken, Belgium',
    beschrijving:
      'Traditional joinery in Limburg, Belgium: bespoke furniture, fitted cabinets, interiors, wooden staircases, interior and exterior joinery and restoration.',
    kicker: 'What Andy makes',
    intro:
      'From custom solid oak furniture to a complete fitted cabinet, Andy makes wooden furniture, interiors and stairs for your space. Looking for interior or exterior joinery, custom wooden windows and doors, or antique furniture restoration? Discuss the possibilities with Andy in his workshop in Veldwezelt, near Maastricht.',
  },
  dienst: {
    inHetKort: 'In short',
    verzending:
      'Live further away? This piece can be shipped. Transport costs are paid by the customer.',
    projectenTitel: 'Projects',
    faqTitel: 'Frequently asked questions',
    ctaTitel: 'Want something along these lines?',
    ctaTekst: 'Describe what you are looking for; Andy is happy to think along with you.',
    alleDiensten: 'All services',
  },
  projecten: {
    titel: 'Projects',
    seoTitel: 'Bespoke furniture and interior projects',
    beschrijving:
      'Projects by Atelier Thomissen, joiner in Lanaken, Belgium: bespoke furniture and interiors, with photos and the story behind them.',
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
    ctaTekst: 'Tell Andy what you have in mind; he is happy to think along with you.',
    alleProjecten: 'All projects',
  },
};

export const PAGINAS: Record<Taal, PaginaTeksten> = { nl, en };
