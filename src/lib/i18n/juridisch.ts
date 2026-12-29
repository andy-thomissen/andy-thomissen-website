// Privacyverklaring en colofon (#35). CONCEPT: Andy is eindverantwoordelijk; juridisch
// laten nalezen is aangeraden. Alleen verwerkingen die de site echt doet: komt er iets
// bij (zoals statistieken in #36), dan moet deze tekst mee.
// `{adres}` in een alinea wordt vervangen door het adres uit de bedrijfsgegevens.
import type { Taal } from './talen';

export interface Sectie {
  kop: string;
  alineas: string[];
  lijst?: string[];
  link?: { tekst: string; href: string };
}

interface Juridisch {
  privacy: {
    titel: string;
    beschrijving: string;
    /** Conceptmelding bovenaan; leeg maken als de tekst definitief is (lanceringspoort, #42). */
    concept: string;
    secties: Sectie[];
  };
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
          'Atelier Thomissen (Andy Thomissen), {adres}, is verantwoordelijk voor de verwerking van uw persoonsgegevens via deze website. In deze verklaring betekent "wij" Atelier Thomissen. Onze contactgegevens staan op de contactpagina en in het colofon.',
        ],
      },
      {
        kop: 'Welke gegevens, waarom en op welke grond?',
        alineas: [
          'Als u het aanvraagformulier gebruikt, verwerken wij wat u invult: uw naam, e-mailadres, eventueel uw telefoonnummer, uw plaats en land, de soort opdracht, de omschrijving, eventuele afmetingen, uw budget en gewenste termijn, en de foto’s of schetsen die u meestuurt. Wij gebruiken die gegevens alleen om uw aanvraag te beantwoorden en, als u dat wenst, een offerte te maken. De grond daarvoor is dat u ons zelf vraagt om stappen te zetten vóór een eventuele overeenkomst (artikel 6, lid 1, b AVG).',
          'Om het formulier tegen spam te beschermen, verwerken wij bij het versturen ook technische gegevens, zoals uw IP-adres. Dat gebeurt op grond van ons gerechtvaardigd belang om misbruik te voorkomen (artikel 6, lid 1, f AVG). Het IP-adres wordt alleen kort in het geheugen gehouden en niet opgeslagen.',
          'Het invullen van het formulier is vrijwillig. Zonder naam, e-mailadres en omschrijving kunnen wij uw aanvraag niet beantwoorden. Wij nemen geen beslissingen op basis van geautomatiseerde verwerking of profilering.',
        ],
      },
      {
        kop: 'Hoe lang bewaren wij ze?',
        alineas: [
          'De website zelf slaat uw aanvraag niet op: die wordt rechtstreeks per e-mail naar ons gestuurd. Wij bewaren die e-mail zolang dat nodig is om uw aanvraag en een eventuele opdracht af te handelen, en daarna alleen zolang de wet dat vraagt (bijvoorbeeld de boekhoudplicht). Aanvragen die niet tot een opdracht leiden, verwijderen wij uiterlijk na [termijn nog te bepalen].',
        ],
      },
      {
        kop: 'Wie verwerkt gegevens voor ons?',
        alineas: ['Voor deze website werken wij met de volgende dienstverleners:'],
        lijst: [
          'Hostinger: hosting van de website. Daarbij verwerkt Hostinger technische gegevens zoals uw IP-adres.',
          'Cloudflare: op de pagina van het aanvraagformulier laadt de spambescherming Turnstile van Cloudflare; daarbij ontvangt Cloudflare technische gegevens zoals uw IP-adres.',
          'Resend: het versturen van uw aanvraag per e-mail naar ons, en eventueel van een ontvangstbevestiging naar u. Resend bewaart verzonden e-mails een beperkte tijd in zijn eigen logboek.',
          'YouTube (Google): pas als u zelf op een video klikt, laadt de speler van youtube-nocookie.com en ontvangt Google gegevens zoals uw IP-adres. Vóór die klik wordt er niets van YouTube geladen.',
          'OpenStreetMap: pas als u zelf op “kaart laden” klikt, laadt de kaart van de OpenStreetMap Foundation en ontvangt die uw IP-adres.',
        ],
      },
      {
        kop: 'Gegevens buiten de Europese Unie',
        alineas: [
          'Cloudflare, Resend en Google zijn Amerikaanse bedrijven. Waar uw gegevens buiten de Europese Economische Ruimte worden verwerkt, gebeurt dat met de waarborgen die de AVG daarvoor voorziet, zoals het EU-VS Data Privacy Framework of de standaardcontractbepalingen van de Europese Commissie.',
        ],
      },
      {
        kop: 'Cookies',
        alineas: [
          'Deze website plaatst zelf geen cookies en gebruikt geen tracking of advertentienetwerken. Daarom is er geen cookiemelding.',
        ],
      },
      {
        kop: 'Uw rechten',
        alineas: [
          'U hebt het recht om uw gegevens in te zien, te laten verbeteren of te laten verwijderen, de verwerking te laten beperken, bezwaar te maken tegen de verwerking en uw gegevens over te laten dragen. Neem daarvoor contact op via de gegevens op de contactpagina. Wij antwoorden binnen een maand.',
          'Bent u het niet eens met hoe wij met uw gegevens omgaan, dan kunt u een klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel.',
        ],
        link: {
          tekst: 'Website van de Gegevensbeschermingsautoriteit',
          href: 'https://www.gegevensbeschermingsautoriteit.be',
        },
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
          'Het logo, de iconen en de huisstijl zijn eigen ontwerpen van Atelier Thomissen. Beelden die als voorbeeld gemarkeerd zijn, zijn tijdelijke illustraties en tonen geen echt werk.',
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
          'Atelier Thomissen (Andy Thomissen), {adres}, is responsible for processing your personal data through this website. In this statement, "we" means Atelier Thomissen. Our contact details are on the contact page and in the legal notice.',
        ],
      },
      {
        kop: 'Which data, why and on what basis?',
        alineas: [
          'If you use the request form, we process what you enter: your name, email address, optionally your phone number, your town and country, the type of project, the description, any dimensions, your budget and preferred timeframe, and any photos or sketches you send. We use this data only to respond to your request and, if you wish, to prepare a quote. The legal basis is that you ask us to take steps before a possible agreement (Article 6(1)(b) GDPR).',
          'To protect the form against spam, we also process technical data when you send it, such as your IP address. We do this on the basis of our legitimate interest in preventing abuse (Article 6(1)(f) GDPR). The IP address is only held briefly in memory and is not stored.',
          'Filling in the form is voluntary. Without a name, email address and description we cannot answer your request. We do not take decisions based on automated processing or profiling.',
        ],
      },
      {
        kop: 'How long do we keep it?',
        alineas: [
          'The website itself does not store your request: it is sent directly to us by email. We keep that email as long as needed to handle your request and any resulting commission, and after that only as long as required by law (for example accounting obligations). Requests that do not lead to a commission are deleted after no more than [period to be decided].',
        ],
      },
      {
        kop: 'Who processes data for us?',
        alineas: ['For this website we work with the following service providers:'],
        lijst: [
          'Hostinger: hosting of the website. Hostinger processes technical data such as your IP address for this.',
          'Cloudflare: on the request form page, Cloudflare’s Turnstile spam protection loads; Cloudflare then receives technical data such as your IP address.',
          'Resend: sending your request to us by email, and possibly a confirmation of receipt to you. Resend keeps sent emails in its own log for a limited time.',
          'YouTube (Google): only when you click a video yourself does the player load from youtube-nocookie.com, and Google then receives data such as your IP address. Nothing is loaded from YouTube before that click.',
          'OpenStreetMap: only when you click “load map” yourself does the map load from the OpenStreetMap Foundation, which then receives your IP address.',
        ],
      },
      {
        kop: 'Data outside the European Union',
        alineas: [
          'Cloudflare, Resend and Google are American companies. Where your data is processed outside the European Economic Area, this is done with the safeguards provided by the GDPR, such as the EU-US Data Privacy Framework or the European Commission’s standard contractual clauses.',
        ],
      },
      {
        kop: 'Cookies',
        alineas: [
          'This website sets no cookies of its own and uses no tracking or advertising networks. That is why there is no cookie notice.',
        ],
      },
      {
        kop: 'Your rights',
        alineas: [
          'You have the right to access your data, have it corrected or deleted, have its processing restricted, object to its processing and have it transferred. Please get in touch using the details on the contact page. We respond within one month.',
          'If you disagree with how we handle your data, you can lodge a complaint with the Belgian Data Protection Authority, Rue de la Presse 35, 1000 Brussels.',
        ],
        link: {
          tekst: 'Website of the Data Protection Authority',
          href: 'https://www.dataprotectionauthority.be',
        },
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
          'The logo, icons and visual identity are Atelier Thomissen’s own designs. Images marked as examples are temporary illustrations and do not show real work.',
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

/** Tekst over Cloudflare Web Analytics (#36), alleen als die aanstaat. */
const STATISTIEKEN: Record<Taal, { gegevens: string; verwerker: string; cookies: string }> = {
  nl: {
    gegevens:
      'Om de website te verbeteren, houden wij anonieme bezoekersstatistieken bij met Cloudflare (zie hieronder). Daarbij ontvangt Cloudflare technische gegevens zoals uw IP-adres, maar wij krijgen alleen samengevatte cijfers te zien. Dat gebeurt op grond van ons gerechtvaardigd belang om de website te verbeteren (artikel 6, lid 1, f AVG).',
    verwerker:
      'Cloudflare Web Analytics: anonieme bezoekersstatistieken (welke pagina’s bekeken worden, hoe snel ze laden, van welke website bezoekers komen). Volgens Cloudflare gebeurt dat zonder cookies en zonder u als persoon te volgen.',
    cookies:
      'De bezoekersstatistieken van Cloudflare werken zonder cookies en zonder gegevens op uw toestel op te slaan.',
  },
  en: {
    gegevens:
      'To improve the website, we keep anonymous visitor statistics with Cloudflare (see below). Cloudflare receives technical data such as your IP address, but we only see aggregated figures. This is based on our legitimate interest in improving the website (Article 6(1)(f) GDPR).',
    verwerker:
      'Cloudflare Web Analytics: anonymous visitor statistics (which pages are viewed, how fast they load, which website visitors come from). According to Cloudflare, this is done without cookies and without following you as a person.',
    cookies:
      'Cloudflare’s visitor statistics work without cookies and without storing anything on your device.',
  },
};

/** De secties van de privacyverklaring, met of zonder statistieken. */
export function privacySecties(taal: Taal, metStatistieken: boolean): Sectie[] {
  const secties = JURIDISCH[taal].privacy.secties;
  if (!metStatistieken) return secties;
  const s = STATISTIEKEN[taal];
  return secties.map((sectie, i) => {
    // Sectie 1: welke gegevens en waarom.
    if (i === 1) return { ...sectie, alineas: [...sectie.alineas, s.gegevens] };
    if (sectie.lijst) return { ...sectie, lijst: [...sectie.lijst, s.verwerker] };
    if (sectie.kop === 'Cookies') return { ...sectie, alineas: [...sectie.alineas, s.cookies] };
    return sectie;
  });
}
