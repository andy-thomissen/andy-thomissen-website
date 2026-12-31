// Teksten van de FAQ- en contactpagina. NL in de u-vorm; EN door Claude, Andy leest na.
import type { Taal } from './talen';

const nl = {
  faq: {
    titel: 'Veelgestelde vragen',
    seoTitel: 'Vragen over meubels en kasten op maat',
    beschrijving:
      'Korte antwoorden op vragen over meubels op maat: prijs, houtsoort, massief hout of fineer, onderhoud en verzending.',
    kicker: 'Vragen',
    intro: 'Korte antwoorden op vragen die vaak gesteld worden.',
    nietGevonden: 'Staat uw vraag er niet bij?',
    nietGevondenTekst: 'Neem gerust contact op.',
    naarContact: 'Naar contact',
  },
  contact: {
    titel: 'Contact',
    seoTitel: 'Contact: schrijnwerker in Lanaken',
    beschrijving:
      'Contactgegevens van Atelier Thomissen, schrijnwerker in Veldwezelt (Lanaken): adres, werkgebied en aanvraagformulier.',
    kicker: 'Atelier Thomissen',
    intro: 'Voor een vraag of een aanvraag op maat.',
    aanvraagTitel: 'Iets op maat laten maken?',
    aanvraagTekst: 'Gebruik het aanvraagformulier: zo heeft Andy meteen alle informatie.',
    gegevensTitel: 'Gegevens',
    adres: 'Adres',
    telefoon: 'Telefoon',
    email: 'E-mail',
    kbo: 'Ondernemingsnummer',
    werkgebied: 'Werkgebied',
    bereikbaarheid: 'Bereikbaarheid',
    volgt: 'Telefoon en e-mail volgen binnenkort. Gebruik voorlopig het aanvraagformulier.',
    kaartTitel: 'Kaart',
    kaart: {
      beschrijving: 'Kaart met de ligging van Atelier Thomissen in Veldwezelt',
      uitleg:
        'Zoom met de knoppen of met plus en min, verschuif met de pijltjestoetsen en ga met 0 terug naar het atelier.',
      inzoomen: 'Inzoomen',
      uitzoomen: 'Uitzoomen',
      terug: 'Terug naar het atelier',
      hintMuis: 'Houd Ctrl ingedrukt om te zoomen',
      hintVinger: 'Gebruik twee vingers op de kaart',
      bron: '© OpenStreetMap-bijdragers',
    },
    kaartLink: 'Bekijk het adres op OpenStreetMap',
    profielen: 'Ook te vinden op',
  },
};

export type ContactTeksten = typeof nl;

const en: ContactTeksten = {
  faq: {
    titel: 'Frequently asked questions',
    seoTitel: 'Questions about bespoke furniture',
    beschrijving:
      'Short answers to questions about bespoke furniture: price, types of wood, solid wood or veneer, maintenance and shipping.',
    kicker: 'Questions',
    intro: 'Short answers to questions that come up often.',
    nietGevonden: 'Can’t find your question?',
    nietGevondenTekst: 'Feel free to get in touch.',
    naarContact: 'Go to contact',
  },
  contact: {
    titel: 'Contact',
    seoTitel: 'Contact: joiner in Lanaken, Belgium',
    beschrijving:
      'Contact details of Atelier Thomissen, joiner in Veldwezelt (Lanaken), Belgium: address, service area and request form.',
    kicker: 'Atelier Thomissen',
    intro: 'For a question or a bespoke request.',
    aanvraagTitel: 'Want something made to measure?',
    aanvraagTekst: 'Use the request form, so Andy has all the information at once.',
    gegevensTitel: 'Details',
    adres: 'Address',
    telefoon: 'Phone',
    email: 'Email',
    kbo: 'Company number',
    werkgebied: 'Service area',
    bereikbaarheid: 'Availability',
    volgt: 'Phone and email will follow soon. For now, please use the request form.',
    kaartTitel: 'Map',
    kaart: {
      beschrijving: 'Map showing the location of Atelier Thomissen in Veldwezelt',
      uitleg:
        'Zoom with the buttons or with plus and minus, move with the arrow keys and press 0 to return to the workshop.',
      inzoomen: 'Zoom in',
      uitzoomen: 'Zoom out',
      terug: 'Back to the workshop',
      hintMuis: 'Hold Ctrl to zoom',
      hintVinger: 'Use two fingers on the map',
      bron: '© OpenStreetMap contributors',
    },
    kaartLink: 'View the address on OpenStreetMap',
    profielen: 'Also find us on',
  },
};

export const CONTACT: Record<Taal, ContactTeksten> = { nl, en };
