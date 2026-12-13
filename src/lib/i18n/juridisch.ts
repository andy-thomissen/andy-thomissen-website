// Privacyverklaring en colofon (#35). CONCEPT: Andy is eindverantwoordelijk; juridisch
// laten nalezen is aangeraden. Alleen verwerkingen die de site echt doet.
import type { Taal } from './talen';

export interface Sectie {
  kop: string;
  alineas: string[];
  lijst?: string[];
}

interface Juridisch {
  privacy: { titel: string; beschrijving: string; concept: string; secties: Sectie[] };
  colofon: { titel: string; beschrijving: string; secties: Sectie[] };
}

const nl: Juridisch = {
  privacy: {
    titel: 'Privacyverklaring',
    beschrijving: 'Hoe Atelier Thomissen omgaat met uw persoonsgegevens.',
    concept: 'Concept van 13 december 2026. Deze tekst wordt nog nagelezen en kan wijzigen.',
    secties: [
      {
        kop: 'Wie is verantwoordelijk?',
        alineas: [
          'Atelier Thomissen (Andy Thomissen) is verantwoordelijk voor de verwerking van uw persoonsgegevens via deze website. De contactgegevens staan op de contactpagina en in het colofon.',
        ],
      },
      {
        kop: 'Welke gegevens en waarom?',
        alineas: [
          'Als u het aanvraagformulier gebruikt, verwerken we de gegevens die u invult: uw naam, e-mailadres, eventueel uw telefoonnummer, uw plaats en land, de omschrijving van uw opdracht en de foto’s of schetsen die u meestuurt. We gebruiken ze uitsluitend om uw aanvraag te beantwoorden en, als u dat wenst, een offerte te maken.',
          'De rechtsgrond is uw toestemming en de stappen die u vóór een eventuele overeenkomst zelf vraagt.',
        ],
      },
      {
        kop: 'Hoe lang bewaren we ze?',
        alineas: [
          'De website zelf bewaart uw aanvraag niet: ze wordt rechtstreeks per e-mail naar Andy gestuurd. Andy bewaart die e-mail zolang dat nodig is om uw aanvraag en een eventuele opdracht af te handelen, en daarna alleen zolang de wet dat vraagt (bijvoorbeeld voor de boekhouding).',
        ],
      },
      {
        kop: 'Wie verwerkt gegevens voor ons?',
        alineas: ['Voor deze website werken we met de volgende dienstverleners:'],
        lijst: [
          'Cloudflare: hosting van de website, spambescherming van het formulier (Turnstile) en anonieme bezoekersstatistieken zonder cookies.',
          'Resend: het versturen van uw aanvraag per e-mail naar Andy. Resend is gevestigd in de Verenigde Staten.',
          'YouTube (Google): alleen als u zelf op een video klikt, laadt de speler van youtube-nocookie.com. Vóór die klik wordt er niets van YouTube geladen.',
          'OpenStreetMap: alleen als u zelf op “kaart laden” klikt, laadt de kaart.',
        ],
      },
      {
        kop: 'Cookies en statistieken',
        alineas: [
          'Deze website plaatst geen cookies en gebruikt geen tracking. De bezoekersstatistieken van Cloudflare werken zonder cookies en zonder u als persoon te volgen. Daarom is er geen cookiemelding.',
        ],
      },
      {
        kop: 'Uw rechten',
        alineas: [
          'U kunt vragen welke gegevens we van u hebben, ze laten verbeteren of verwijderen, of de verwerking laten beperken. U kunt ook uw toestemming intrekken. Neem daarvoor contact op via de gegevens op de contactpagina.',
          'Bent u het niet eens met hoe we met uw gegevens omgaan, dan kunt u een klacht indienen bij de Gegevensbeschermingsautoriteit (www.gegevensbeschermingsautoriteit.be).',
        ],
      },
    ],
  },
  colofon: {
    titel: 'Colofon',
    beschrijving: 'Bedrijfsgegevens en verantwoording van de website van Atelier Thomissen.',
    secties: [
      {
        kop: 'Bedrijfsgegevens',
        alineas: [],
      },
      {
        kop: 'Beelden en lettertypen',
        alineas: [
          'Het logo, de iconen en de huisstijl zijn eigen ontwerpen van Atelier Thomissen. De foto’s zijn van eigen werk; beelden met het label “Voorbeeldbeeld” zijn tijdelijke voorbeelden.',
          'De lettertypen zijn Fraunces en Inter, beide vrij te gebruiken onder de SIL Open Font License.',
        ],
      },
      {
        kop: 'Auteursrecht',
        alineas: [
          'De teksten en beelden op deze website mogen niet zonder toestemming worden overgenomen.',
        ],
      },
    ],
  },
};

const en: Juridisch = {
  privacy: {
    titel: 'Privacy statement',
    beschrijving: 'How Atelier Thomissen handles your personal data.',
    concept: 'Draft of 13 December 2026. This text is still being reviewed and may change.',
    secties: [
      {
        kop: 'Who is responsible?',
        alineas: [
          'Atelier Thomissen (Andy Thomissen) is responsible for processing your personal data through this website. The contact details are on the contact page and in the legal notice.',
        ],
      },
      {
        kop: 'Which data and why?',
        alineas: [
          'If you use the request form, we process the data you enter: your name, email address, optionally your phone number, your town and country, the description of your project and any photos or sketches you send. We use them only to respond to your request and, if you wish, to prepare a quote.',
          'The legal basis is your consent and the steps you request yourself before a possible agreement.',
        ],
      },
      {
        kop: 'How long do we keep it?',
        alineas: [
          'The website itself does not store your request: it is sent directly to Andy by email. Andy keeps that email as long as needed to handle your request and any resulting commission, and after that only as long as required by law (for example for accounting).',
        ],
      },
      {
        kop: 'Who processes data for us?',
        alineas: ['For this website we work with the following service providers:'],
        lijst: [
          'Cloudflare: hosting of the website, spam protection of the form (Turnstile) and anonymous visitor statistics without cookies.',
          'Resend: sending your request to Andy by email. Resend is based in the United States.',
          'YouTube (Google): only when you click a video yourself does the player load from youtube-nocookie.com. Nothing is loaded from YouTube before that click.',
          'OpenStreetMap: the map only loads when you click “load map” yourself.',
        ],
      },
      {
        kop: 'Cookies and statistics',
        alineas: [
          'This website sets no cookies and uses no tracking. Cloudflare’s visitor statistics work without cookies and without following you as a person. That is why there is no cookie notice.',
        ],
      },
      {
        kop: 'Your rights',
        alineas: [
          'You can ask which data we hold about you, have it corrected or deleted, or have its processing restricted. You can also withdraw your consent. Please get in touch using the details on the contact page.',
          'If you disagree with how we handle your data, you can lodge a complaint with the Belgian Data Protection Authority (www.dataprotectionauthority.be).',
        ],
      },
    ],
  },
  colofon: {
    titel: 'Legal notice',
    beschrijving: 'Company details and credits of the Atelier Thomissen website.',
    secties: [
      {
        kop: 'Company details',
        alineas: [],
      },
      {
        kop: 'Images and fonts',
        alineas: [
          'The logo, icons and visual identity are Atelier Thomissen’s own designs. The photos show our own work; images labelled “Example image” are temporary examples.',
          'The fonts are Fraunces and Inter, both free to use under the SIL Open Font License.',
        ],
      },
      {
        kop: 'Copyright',
        alineas: ['The texts and images on this website may not be reused without permission.'],
      },
    ],
  },
};

export const JURIDISCH: Record<Taal, Juridisch> = { nl, en };
