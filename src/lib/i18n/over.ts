// Teksten van 'Over Andy' en 'Werkwijze'. NL in de u-vorm; EN door Claude, Andy leest na.
import type { Taal } from './talen';

const nl = {
  over: {
    titel: 'Over Andy',
    beschrijving:
      'Andy Thomissen is schrijnwerker in Veldwezelt (Lanaken) en maakt onder de naam Atelier Thomissen meubels en interieurs op maat.',
    kicker: 'Atelier Thomissen',
    nietVertaald: 'Deze pagina is nog niet beschikbaar in het Nederlands.',
    volgt: 'Deze pagina wordt binnenkort aangevuld.',
  },
  werkwijze: {
    titel: 'Werkwijze',
    beschrijving:
      'Zo werkt Atelier Thomissen: van uw aanvraag tot levering of verzending van uw meubel op maat.',
    kicker: 'Van aanvraag tot levering',
    intro: 'Van de eerste vraag tot het meubel bij u thuis staat: zo verloopt een opdracht.',
    voorlopig: 'Voorlopige beschrijving: Andy vult deze pagina binnenkort aan.',
    verzendingTitel: 'Verzending',
    verzending:
      'Woont u verder weg, dan kan een meubel op maat verzonden worden. De transportkosten zijn voor de klant.',
  },
  ctaTitel: 'Iets op maat laten maken?',
  ctaTekst: 'Vertel wat u zoekt en voeg eventueel foto’s of een schets toe.',
};

export type OverTeksten = typeof nl;

const en: OverTeksten = {
  over: {
    titel: 'About Andy',
    beschrijving:
      'Andy Thomissen is a joiner in Veldwezelt (Lanaken), Belgium, making bespoke furniture and interiors under the name Atelier Thomissen.',
    kicker: 'Atelier Thomissen',
    nietVertaald: 'This page is not yet available in English.',
    volgt: 'This page will be completed soon.',
  },
  werkwijze: {
    titel: 'How Andy works',
    beschrijving:
      'How Atelier Thomissen works: from your request to delivery or shipping of your bespoke piece.',
    kicker: 'From request to delivery',
    intro: 'From the first question to the piece in your home: this is how a commission goes.',
    voorlopig: 'Provisional description: Andy will complete this page soon.',
    verzendingTitel: 'Shipping',
    verzending:
      'If you live further away, a bespoke piece can be shipped. Transport costs are paid by the customer.',
  },
  ctaTitel: 'Want something made to measure?',
  ctaTekst: 'Tell Andy what you are looking for and add photos or a sketch if you like.',
};

export const OVER: Record<Taal, OverTeksten> = { nl, en };
