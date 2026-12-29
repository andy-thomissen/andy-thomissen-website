// Voorbeeldinhoud zolang Andy nog geen echte content in Sanity heeft gepubliceerd.
// Regels (CLAUDE.md): geen verzonnen feiten, cijfers, reviews of video's. Alles is
// algemeen, herkenbaar als voorbeeld (de site toont een melding "in opbouw") en wordt
// per type automatisch vervangen zodra er echte content in Sanity staat.
import type {
  DIENSTEN_QUERY_RESULT,
  FAQ_QUERY_RESULT,
  PAGINAS_QUERY_RESULT,
  PROJECTEN_QUERY_RESULT,
  SITE_INSTELLINGEN_QUERY_RESULT,
} from '../sanity/sanity.types';
import type { Voorbeeld } from '../voorbeeld';

type Dienst = DIENSTEN_QUERY_RESULT[number];
type Project = PROJECTEN_QUERY_RESULT[number];
type Pagina = PAGINAS_QUERY_RESULT[number];
type FaqItem = FAQ_QUERY_RESULT[number];
type Instellingen = NonNullable<SITE_INSTELLINGEN_QUERY_RESULT>;

const tekst = (nl: string, en: string) => ({ _type: 'tekstNlEn' as const, nl, en });
const langeTekst = (nl: string, en: string) => ({ _type: 'langeTekstNlEn' as const, nl, en });
const slug = (nl: string, en: string) => ({
  _type: 'slugNlEn' as const,
  nl: { _type: 'slug' as const, current: nl },
  en: { _type: 'slug' as const, current: en },
});

let sleutel = 0;
const blokken = (alineas: string[]) =>
  alineas.map((t) => ({
    _type: 'block' as const,
    _key: `vb${++sleutel}`,
    style: 'normal' as const,
    markDefs: [],
    children: [{ _type: 'span' as const, _key: `vs${sleutel}`, text: t, marks: [] }],
  }));
const rijk = (nl: string[], en: string[]) => ({
  _type: 'rijkeTekstNlEn' as const,
  nl: blokken(nl),
  en: blokken(en),
});

/** Een voorbeeldbeeld in de vorm van een Sanity-afbeelding (zonder asset). */
const beeld = (voorbeeld: Voorbeeld, altNl: string, altEn: string) => ({
  asset: null,
  hotspot: null,
  crop: null,
  alt: tekst(altNl, altEn),
  bijschrift: null,
  voorbeeld,
});

const DIENSTEN: Dienst[] = [
  {
    _id: 'voorbeeld-dienst-meubels',
    titel: tekst('Meubels op maat', 'Bespoke furniture'),
    slug: slug('meubels-op-maat', 'bespoke-furniture'),
    kort: langeTekst(
      'Tafels, dressoirs, bureaus en kasten, ontworpen en gemaakt voor uw interieur. Woont u verder weg, dan wordt het meubel verzonden; de transportkosten zijn voor de klant.',
      'Tables, sideboards, desks and cabinets, designed and made for your interior. If you live further away, the piece is shipped; transport costs are paid by the customer.',
    ),
    omschrijving: rijk(
      [
        'Een meubel op maat begint bij uw ruimte en uw manier van leven. Samen bekijken we wat u nodig hebt, welk hout past en hoe het meubel gebruikt zal worden.',
        'Dit is voorbeeldtekst. Hier komt de eigen uitleg van Andy over zijn meubels op maat.',
      ],
      [
        'A bespoke piece starts with your space and the way you live. Together we look at what you need, which wood suits it and how the piece will be used.',
        'This is example text. Andy’s own description of his bespoke furniture will appear here.',
      ],
    ),
    verzending: true,
    icoon: 'tafel',
    afbeelding: beeld('tafel', 'Voorbeeldbeeld van een tafel', 'Example image of a table'),
    projecten: null,
    faq: null,
    seo: null,
  },
  {
    _id: 'voorbeeld-dienst-kasten',
    titel: tekst('Kasten en inbouwmeubelen', 'Cabinets and built-in furniture'),
    slug: slug('kasten-en-inbouwmeubelen', 'cabinets-and-built-ins'),
    kort: langeTekst(
      'Inbouwkasten en kasten, precies op maat van de ruimte.',
      'Built-in wardrobes and cabinets, made to fit the space exactly.',
    ),
    omschrijving: null,
    verzending: false,
    icoon: 'kast',
    afbeelding: beeld('kast', 'Voorbeeldbeeld van een kast', 'Example image of a cabinet'),
    projecten: null,
    faq: null,
    seo: null,
  },
  {
    _id: 'voorbeeld-dienst-interieur',
    titel: tekst('Interieurbouw', 'Interior joinery'),
    slug: slug('interieurbouw', 'interior-joinery'),
    kort: langeTekst(
      'Badkamermeubels, tv-meubels, boekenkasten en wandbekleding in hout, als één geheel met uw interieur.',
      'Bathroom units, TV units, bookcases and wooden wall panelling that blend in with your interior.',
    ),
    omschrijving: null,
    verzending: false,
    icoon: 'winkelhaak',
    afbeelding: beeld(
      'dressoir',
      'Voorbeeldbeeld van een interieur',
      'Example image of an interior',
    ),
    projecten: null,
    faq: null,
    seo: null,
  },
  {
    _id: 'voorbeeld-dienst-trappen',
    titel: tekst('Trappen', 'Staircases'),
    slug: slug('trappen', 'staircases'),
    kort: langeTekst(
      'Houten trappen op maat en het bekleden of vernieuwen van een bestaande trap.',
      'Bespoke wooden staircases and cladding or renewing an existing staircase.',
    ),
    omschrijving: null,
    verzending: false,
    icoon: 'trap',
    afbeelding: beeld('trap', 'Voorbeeldbeeld van een trap', 'Example image of a staircase'),
    projecten: null,
    faq: null,
    seo: null,
  },
  {
    _id: 'voorbeeld-dienst-timmerwerk',
    titel: tekst('Timmerwerk', 'Carpentry'),
    slug: slug('timmerwerk', 'carpentry'),
    kort: langeTekst(
      'Timmerwerk binnenshuis, zoals wandbekleding.',
      'Indoor carpentry, such as wall panelling.',
    ),
    omschrijving: null,
    verzending: false,
    icoon: 'schaaf',
    afbeelding: beeld(
      'werkplaats',
      'Voorbeeldbeeld van de werkplaats',
      'Example image of the workshop',
    ),
    projecten: null,
    faq: null,
    seo: null,
  },
];

const dienstLink = (d: Dienst) => ({
  _id: d._id,
  titel: d.titel,
  slug: d.slug,
  kort: d.kort,
  afbeelding: d.afbeelding ? { alt: d.afbeelding.alt } : null,
});

const VOORBEELD_SAMENVATTING = langeTekst(
  'Voorbeeldtekst. Hier komt een korte beschrijving van het project: wat het is, welk hout en welke verbindingen, en voor welke ruimte.',
  'Example text. A short description of the project will appear here: what it is, which wood and joints, and for which space.',
);
const VOORBEELD_VERHAAL = rijk(
  [
    'Dit is voorbeeldtekst voor het bouwverhaal. Hier vertelt Andy hoe het project tot stand kwam: de vraag van de klant, de keuze voor het hout, het maken en de levering.',
  ],
  [
    'This is example text for the making-of story. Here Andy will tell how the project came about: the customer’s question, the choice of wood, the making and the delivery.',
  ],
);

const project = (
  id: string,
  titel: [string, string],
  slugs: [string, string],
  fotos: ReturnType<typeof beeld>[],
  dienst: Dienst,
  datum: string,
  uitgelicht: boolean,
): Project => ({
  _id: `voorbeeld-project-${id}`,
  titel: tekst(...titel),
  slug: slug(...slugs),
  samenvatting: VOORBEELD_SAMENVATTING,
  verhaal: VOORBEELD_VERHAAL,
  fotos,
  diensten: [dienstLink(dienst)],
  materialen: null,
  afmetingen: null,
  plaats: null,
  datum,
  opAanvraag: true,
  uitgelicht,
  video: null,
  seo: null,
});

const PROJECTEN: Project[] = [
  project(
    'tafel',
    ['Voorbeeldproject: eettafel', 'Example project: dining table'],
    ['voorbeeld-eettafel', 'example-dining-table'],
    [
      beeld('tafel', 'Voorbeeldbeeld van een eettafel', 'Example image of a dining table'),
      beeld('verbinding', 'Voorbeeldbeeld van een houtverbinding', 'Example image of a wood joint'),
      beeld('werkplaats', 'Voorbeeldbeeld van de werkplaats', 'Example image of the workshop'),
    ],
    DIENSTEN[0]!,
    '2026-11-01',
    true,
  ),
  project(
    'inbouwkast',
    ['Voorbeeldproject: inbouwkast', 'Example project: built-in wardrobe'],
    ['voorbeeld-inbouwkast', 'example-built-in-wardrobe'],
    [
      beeld('kast', 'Voorbeeldbeeld van een inbouwkast', 'Example image of a built-in wardrobe'),
      beeld('verbinding', 'Voorbeeldbeeld van een detail', 'Example image of a detail'),
    ],
    DIENSTEN[1]!,
    '2026-10-01',
    true,
  ),
  project(
    'dressoir',
    ['Voorbeeldproject: dressoir', 'Example project: sideboard'],
    ['voorbeeld-dressoir', 'example-sideboard'],
    [
      beeld('dressoir', 'Voorbeeldbeeld van een dressoir', 'Example image of a sideboard'),
      beeld('werkplaats', 'Voorbeeldbeeld van de werkplaats', 'Example image of the workshop'),
    ],
    DIENSTEN[0]!,
    '2026-09-01',
    true,
  ),
  project(
    'trap',
    ['Voorbeeldproject: trap', 'Example project: staircase'],
    ['voorbeeld-trap', 'example-staircase'],
    [beeld('trap', 'Voorbeeldbeeld van een trap', 'Example image of a staircase')],
    DIENSTEN[3]!,
    '2026-08-01',
    false,
  ),
];

const FAQ: FaqItem[] = [
  {
    _id: 'voorbeeld-faq-prijs',
    vraag: tekst('Wat kost een meubel op maat?', 'How much does a bespoke piece cost?'),
    antwoord: langeTekst(
      'Dat hangt af van de afmetingen, de houtsoort, de afwerking en de hoeveelheid werk. Andy bespreekt dat graag met u.',
      'That depends on the size, the type of wood, the finish and the amount of work. Andy is happy to discuss it with you.',
    ),
  },
  {
    _id: 'voorbeeld-faq-duur',
    vraag: tekst(
      'Hoe lang duurt het maken van een meubel?',
      'How long does it take to make a piece?',
    ),
    antwoord: langeTekst(
      'Dat verschilt per opdracht. De verwachte termijn wordt per opdracht afgesproken.',
      'It differs per commission. The expected lead time is agreed per commission.',
    ),
  },
  {
    _id: 'voorbeeld-faq-verzending',
    vraag: tekst(
      'Kunt u ook leveren als ik verder weg woon?',
      'Can you deliver if I live further away?',
    ),
    antwoord: langeTekst(
      'Ja. Meubels op maat kunnen worden verzonden, ook naar klanten verder weg. De transportkosten zijn voor de klant.',
      'Yes. Bespoke furniture can be shipped, also to customers further away. Transport costs are paid by the customer.',
    ),
  },
  {
    _id: 'voorbeeld-faq-aanvraag',
    vraag: tekst('Hoe vraag ik iets op maat aan?', 'How do I request a bespoke piece?'),
    antwoord: langeTekst(
      'Via het aanvraagformulier op deze site. Beschrijf wat u zoekt en voeg eventueel foto’s of een schets toe.',
      'Through the request form on this site. Describe what you are looking for and add photos or a sketch if you like.',
    ),
  },
];

const PAGINAS: Pagina[] = [
  {
    _id: 'voorbeeld-pagina-over-andy',
    titel: tekst('Over Andy', 'About Andy'),
    slug: slug('over-andy', 'about'),
    kort: langeTekst(
      'Ik ben Andy Thomissen, schrijnwerker in Veldwezelt. Onder de naam Atelier Thomissen maak ik meubels en interieurs op maat.',
      'I’m Andy Thomissen, a joiner in Veldwezelt, Belgium. Under the name Atelier Thomissen I make bespoke furniture and interiors.',
    ),
    // Verhaal op basis van aangeleverde feiten (#27); Andy leest het nog na. {leeftijd}: zie lib/leeftijd.ts.
    inhoud: rijk(
      [
        'Een ruwe plank op de werkbank, een potlood in de hand en een idee dat langzaam vorm krijgt: daar doe ik het voor. Ik ben {leeftijd} jaar en heb veel ervaring met houtbewerking, in kleine en in grote projecten.',
        'Vroeger werkte ik als aannemer in de bouw. Zo heb ik huizen van binnenuit leren kennen, met muren die niet helemaal recht staan en vloeren die een beetje aflopen. Die kennis neem ik mee naar elk meubel. Een kast past pas echt als ze klopt met de ruimte eromheen.',
        'Van beroep ben ik technieker. Daardoor wil ik eerst begrijpen hoe iets in elkaar zit, en pas daarna begin ik eraan. Met hout werk ik net zo: eerst goed meten en nadenken, dan pas zagen.',
        'Met Atelier Thomissen ben ik als schrijnwerker voor mezelf begonnen. Hier komt alles samen: het inzicht van de bouw, de precisie van de techniek en het plezier van werken met hout. U praat rechtstreeks met mij, en ik maak ook wat we samen bedenken.',
        'Hebt u een schets, een foto of alleen een lege hoek waar iets moet komen? Vertel het me gerust. Ik denk graag met u mee.',
      ],
      [
        'A rough plank on the workbench, a pencil in my hand and an idea slowly taking shape: that is what I do it for. I’m {leeftijd} years old and have a lot of experience in woodworking, on projects both small and large.',
        'I used to work as a contractor in the building trade. That is how I got to know houses from the inside, with walls that aren’t quite straight and floors that slope a little. I bring that knowledge to every piece. A cabinet only really fits when it works with the room around it.',
        'I’m a technician by profession. It makes me want to understand how something fits together before I start on it. I work with wood in the same way: measure and think first, and only then pick up the saw.',
        'With Atelier Thomissen I’ve set up on my own as a joiner. Everything comes together here: the insight from the building trade, the precision of technical work and the pleasure of working with wood. You talk directly to me, and I also make what we come up with together.',
        'Do you have a sketch, a photo or just an empty corner that needs something? Feel free to tell me about it. I’m happy to think along with you.',
      ],
    ),
    afbeelding: beeld(
      'werkplaats',
      'Voorbeeldbeeld van de werkplaats',
      'Example image of the workshop',
    ),
    seo: null,
  },
];

const INSTELLINGEN: Instellingen = {
  bedrijfsnaam: 'Atelier Thomissen',
  ondertitel: null,
  adres: {
    straat: 'Kiezelweg 216',
    postcode: '3620',
    deelgemeente: 'Veldwezelt',
    gemeente: 'Lanaken',
    land: 'België',
  },
  geo: null,
  telefoon: null,
  email: null,
  kbo: null,
  werkgebied: null,
  openingstijden: null,
  youtubeKanaal: null,
  socials: null,
};

// Meubels op maat: met veelgestelde vragen en een kenmerkend project, zodat ook die
// onderdelen van de dienstpagina zichtbaar (en getest) zijn.
DIENSTEN[0]!.faq = [FAQ[0]!, FAQ[2]!];
DIENSTEN[0]!.projecten = [PROJECTEN[2]!].map((p) => ({
  _id: p._id,
  titel: p.titel,
  slug: p.slug,
  samenvatting: p.samenvatting,
  fotos: p.fotos.map((f) => ({ alt: f.alt })),
}));

export const VOORBEELD = {
  instellingen: INSTELLINGEN,
  diensten: DIENSTEN,
  projecten: PROJECTEN,
  faq: FAQ,
  paginas: PAGINAS,
};
