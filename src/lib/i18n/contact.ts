// Teksten van de FAQ- en contactpagina. NL in de u-vorm; EN door Claude, Andy leest na.
import type { Taal } from './talen';

const nl = {
  faq: {
    titel: 'Veelgestelde vragen',
    beschrijving:
      'Antwoorden op veelgestelde vragen over meubels en interieurs op maat bij Atelier Thomissen.',
    kicker: 'Vragen',
    intro: 'Korte antwoorden op vragen die vaak gesteld worden.',
    nietGevonden: 'Staat uw vraag er niet bij?',
    nietGevondenTekst: 'Neem gerust contact op.',
    naarContact: 'Naar contact',
  },
  contact: {
    titel: 'Contact',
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
    kaartLaden: 'Kaart laden',
    kaartPrivacy: 'De kaart komt van OpenStreetMap en laadt pas als u op de knop klikt.',
    kaartLink: 'Bekijk het adres op OpenStreetMap',
    kaartIframe: 'Kaart met de ligging van Atelier Thomissen',
    profielen: 'Ook te vinden op',
  },
};

export type ContactTeksten = typeof nl;

const en: ContactTeksten = {
  faq: {
    titel: 'Frequently asked questions',
    beschrijving:
      'Answers to frequently asked questions about bespoke furniture and interiors at Atelier Thomissen.',
    kicker: 'Questions',
    intro: 'Short answers to questions that come up often.',
    nietGevonden: 'Can’t find your question?',
    nietGevondenTekst: 'Feel free to get in touch.',
    naarContact: 'Go to contact',
  },
  contact: {
    titel: 'Contact',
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
    kaartLaden: 'Load map',
    kaartPrivacy: 'The map comes from OpenStreetMap and only loads when you click the button.',
    kaartLink: 'View the address on OpenStreetMap',
    kaartIframe: 'Map showing the location of Atelier Thomissen',
    profielen: 'Also find us on',
  },
};

export const CONTACT: Record<Taal, ContactTeksten> = { nl, en };
