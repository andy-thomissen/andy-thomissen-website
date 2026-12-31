// Privacyverklaring en colofon (#35). Andy is eindverantwoordelijk; juridisch
// laten nalezen is aangeraden. Wijzigingen in gegevensverwerking vereisen een tekstupdate.
// `{adres}` en `{email}` worden vervangen door de bedrijfsgegevens.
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
    concept: '',
    secties: [
      {
        kop: 'Wie is verantwoordelijk?',
        alineas: [
          'Atelier Thomissen (Andy Thomissen), {adres}, is verantwoordelijk voor de verwerking van uw persoonsgegevens via deze website. In deze verklaring betekent "wij" Atelier Thomissen. Voor privacyvragen en de uitoefening van uw rechten kunt u ons bereiken via {email}. De overige contactgegevens staan in het colofon. Deze verklaring is bijgewerkt op 31 december 2026.',
        ],
      },
      {
        kop: 'Welke gegevens, waarom en op welke grond?',
        alineas: [
          'Als u het aanvraagformulier gebruikt, verwerken wij wat u invult: uw naam, e-mailadres, eventueel uw telefoonnummer, uw plaats en land, de soort opdracht, de omschrijving, eventuele afmetingen, uw budget en gewenste termijn, en de foto’s of schetsen die u meestuurt. Wij gebruiken deze gegevens, en de gegevens die u ons rechtstreeks per e-mail of telefoon verstrekt, om uw aanvraag te beantwoorden, een offerte op te stellen en een eventuele opdracht uit te voeren (artikel 6, lid 1, b AVG). Voor andere contactvragen en voor het behandelen van klachten is ons gerechtvaardigd belang het beantwoorden en afhandelen van uw bericht (artikel 6, lid 1, f AVG).',
          'Om het formulier tegen spam te beschermen, verwerken wij bij het versturen ook technische gegevens, zoals uw IP-adres. Dat gebeurt op grond van ons gerechtvaardigd belang om misbruik te voorkomen (artikel 6, lid 1, f AVG). De website houdt voor de aanvraagbeperking IP-adressen en verzendtijden tijdelijk in het servergeheugen bij; de gegevens verdwijnen bij opruiming of een serverherstart. De website bewaart de aanvragen niet in een databank. Bij uw bezoek verwerken de hosting- en beeldleveranciers ook technische gegevens voor de levering, veiligheid en beschikbaarheid van de website (artikel 6, lid 1, f AVG).',
          'Het invullen van het formulier is vrijwillig. Zonder naam, e-mailadres, plaats, soort opdracht en omschrijving kunt u het online formulier niet versturen; u kunt ons ook rechtstreeks bereiken. Wij nemen geen beslissingen op basis van geautomatiseerde verwerking of profilering.',
        ],
      },
      {
        kop: 'Hoe lang bewaren wij ze?',
        alineas: [
          'Wanneer het formulier actief is, wordt uw aanvraag rechtstreeks per e-mail naar ons gestuurd. Aanvragen die niet tot een opdracht leiden, verwijderen wij uiterlijk 12 maanden na het laatste contact, tenzij langer bewaren nodig is voor een wettelijke verplichting of een concreet geschil. Bij een opdracht bewaren wij gegevens zolang dat nodig is voor de uitvoering, wettelijke garantie, administratie en eventuele rechtsvorderingen. Wettelijk verplichte administratie bewaren wij gedurende de toepasselijke wettelijke termijnen (artikel 6, lid 1, c AVG). Technische loggegevens worden bewaard volgens de instellingen en noodzakelijke termijnen van de betrokken dienstverleners.',
        ],
      },
      {
        kop: 'Wie verwerkt gegevens voor ons?',
        alineas: ['Voor deze website werken wij met de volgende dienstverleners:'],
        lijst: [
          'Hostinger: hosting van de website. Daarbij verwerkt Hostinger technische gegevens zoals uw IP-adres.',
          'Sanity: beheer en levering van websitebeelden via een CDN; daarbij kan Sanity technische gegevens zoals uw IP-adres ontvangen.',
          'Cloudflare: wanneer de spambescherming Turnstile is ingeschakeld, ontvangt Cloudflare op de formulierpagina technische gegevens zoals uw IP-adres.',
          'Resend: zodra de formuliermail is geconfigureerd, verzendt deze dienst uw aanvraag en, indien mogelijk, de ontvangstbevestiging. Resend houdt verzendlogs bij.',
          'Onze e-maildienst en, bij opdrachten, onze boekhouder of andere noodzakelijke dienstverleners: uitsluitend voor communicatie, uitvoering, administratie of wettelijke verplichtingen.',
          'OpenStreetMap: de kaart op de contactpagina staat op onze eigen website en stuurt niets door. Pas als u zelf doorklikt naar openstreetmap.org, ontvangt de OpenStreetMap Foundation uw IP-adres.',
        ],
      },
      {
        kop: 'Gegevens buiten de Europese Unie',
        alineas: [
          'Dienstverleners zoals Cloudflare, Sanity en Resend kunnen gegevens buiten de Europese Economische Ruimte verwerken. Bij dergelijke doorgiften gelden de waarborgen van de AVG, bijvoorbeeld een toepasselijk adequaatheidsbesluit of standaardcontractbepalingen van de Europese Commissie. U kunt bij ons informatie en een kopie van de toepasselijke waarborgen opvragen via {email}.',
        ],
      },
      {
        kop: 'Cookies',
        alineas: [
          'De website plaatst zelf geen cookies en gebruikt geen advertentietrackers. Indien de spambescherming is ingeschakeld, kan deze strikt noodzakelijke beveiligingstechnologie gebruiken om misbruik te voorkomen. Niet-noodzakelijke cookies of vergelijkbare tracering mogen alleen na voorafgaande toestemming worden ingeschakeld.',
        ],
      },
      {
        kop: 'Uw rechten',
        alineas: [
          'U hebt het recht om uw gegevens in te zien, te laten verbeteren of te laten verwijderen, de verwerking te laten beperken, bezwaar te maken tegen de verwerking en uw gegevens over te laten dragen. Deze rechten gelden onder de voorwaarden van de AVG. Neem contact op via {email}. Wij antwoorden binnen een maand; bij een complexe aanvraag kan de wettelijke verlenging gelden, waarover wij u tijdig informeren.',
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
    concept: '',
    secties: [
      {
        kop: 'Who is responsible?',
        alineas: [
          'Atelier Thomissen (Andy Thomissen), {adres}, is responsible for processing your personal data through this website. In this statement, "we" means Atelier Thomissen. For privacy enquiries and to exercise your rights, contact us at {email}. Other contact details are in the legal notice. This statement was updated on 31 December 2026.',
        ],
      },
      {
        kop: 'Which data, why and on what basis?',
        alineas: [
          'If you use the request form, we process what you enter: your name, email address, optionally your phone number, your town and country, the type of project, the description, any dimensions, your budget and preferred timeframe, and any photos or sketches you send. We use this data, and information you provide directly by email or telephone, to answer your request, prepare a quote and carry out any resulting commission (Article 6(1)(b) GDPR). For other enquiries and complaints, our legitimate interest is responding to and handling your message (Article 6(1)(f) GDPR).',
          'To protect the form against spam, we also process technical data when you send it, such as your IP address. We do this on the basis of our legitimate interest in preventing abuse (Article 6(1)(f) GDPR). For rate limiting, the website keeps IP addresses and request times temporarily in server memory; the data is removed during cleanup or a server restart. The website does not store requests in a database. Hosting and image providers also process technical data when you visit, to deliver, secure and maintain the website (Article 6(1)(f) GDPR).',
          'Filling in the form is voluntary. Without a name, email address, location, project type and description you cannot submit the online form; you can also contact us directly. We do not take decisions based on automated processing or profiling.',
        ],
      },
      {
        kop: 'How long do we keep it?',
        alineas: [
          'When the form is active, your request is sent directly to us by email. Requests that do not lead to a commission are deleted no later than 12 months after the last contact, unless longer retention is needed for a legal obligation or a specific dispute. For commissioned work, data is kept as long as necessary for performance, statutory warranties, administration and potential legal claims. Records required by law are kept for the applicable statutory periods (Article 6(1)(c) GDPR). Technical logs are retained according to the settings and necessary retention periods of the relevant service providers.',
        ],
      },
      {
        kop: 'Who processes data for us?',
        alineas: ['For this website we work with the following service providers:'],
        lijst: [
          'Hostinger: hosting of the website. Hostinger processes technical data such as your IP address for this.',
          'Sanity: management and delivery of website images via a CDN; Sanity may receive technical data such as your IP address.',
          'Cloudflare: when Turnstile spam protection is enabled, Cloudflare receives technical data such as your IP address on the form page.',
          'Resend: once form email is configured, this service sends your request and, where possible, the receipt confirmation. Resend keeps sending logs.',
          'Our email service and, for commissioned work, our accountant or other necessary service providers: solely for communication, performance, administration or legal obligations.',
          'OpenStreetMap: the map on the contact page is hosted on our own website and passes nothing on. Only when you click through to openstreetmap.org yourself does the OpenStreetMap Foundation receive your IP address.',
        ],
      },
      {
        kop: 'Data outside the European Union',
        alineas: [
          'Providers such as Cloudflare, Sanity and Resend may process data outside the European Economic Area. Such transfers are subject to GDPR safeguards, for example an applicable adequacy decision or European Commission standard contractual clauses. You may request details and a copy of the applicable safeguards at {email}.',
        ],
      },
      {
        kop: 'Cookies',
        alineas: [
          'The website sets no cookies of its own and uses no advertising trackers. If spam protection is enabled, it may use strictly necessary security technology to prevent abuse. Non-essential cookies or similar tracking may only be enabled with prior consent.',
        ],
      },
      {
        kop: 'Your rights',
        alineas: [
          'You have the right to access your data, have it corrected or deleted, have its processing restricted, object to its processing and have it transferred. These rights apply under the conditions of the GDPR. Contact us at {email}. We respond within one month; a statutory extension may apply to complex requests and we will inform you in time.',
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
