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
      'Inbouwkasten, dressings en kasten onder een schuin dak, precies op maat van de ruimte.',
      'Built-in wardrobes, walk-in closets and cabinets under sloping ceilings, made to fit the space exactly.',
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
      'Timmerwerk binnenshuis, van wandbekleding en vensterbanken tot de afwerking van een verbouwing.',
      'Indoor carpentry, from wall panelling and window sills to the finishing of a renovation.',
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
    'Dit is voorbeeldtekst voor het bouwverhaal. Hier vertelt Andy hoe het project tot stand kwam: de vraag van de klant, de keuze voor het hout, het maken in de werkplaats en de plaatsing.',
  ],
  [
    'This is example text for the making-of story. Here Andy will tell how the project came about: the customer’s question, the choice of wood, the work in the workshop and the installation.',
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
      'Dat hangt af van de afmetingen, de houtsoort, de afwerking en de hoeveelheid werk. Na een eerste gesprek krijgt u een offerte op maat.',
      'That depends on the size, the type of wood, the finish and the amount of work. After a first conversation you receive a tailored quote.',
    ),
  },
  {
    _id: 'voorbeeld-faq-duur',
    vraag: tekst(
      'Hoe lang duurt het maken van een meubel?',
      'How long does it take to make a piece?',
    ),
    antwoord: langeTekst(
      'Dat verschilt per opdracht en hangt af van de planning in de werkplaats. U hoort de verwachte termijn bij de offerte.',
      'It differs per commission and depends on the workshop schedule. You will hear the expected lead time with the quote.',
    ),
  },
  {
    _id: 'voorbeeld-faq-verzending',
    vraag: tekst(
      'Kunt u ook leveren als ik verder weg woon?',
      'Can you deliver if I live further away?',
    ),
    antwoord: langeTekst(
      'Ja. Meubels op maat kunnen worden verzonden, ook naar Nederland en verder. De transportkosten zijn voor de klant.',
      'Yes. Bespoke furniture can be shipped, also to the Netherlands and beyond. Transport costs are paid by the customer.',
    ),
  },
  {
    _id: 'voorbeeld-faq-aanvraag',
    vraag: tekst('Hoe vraag ik iets op maat aan?', 'How do I request a bespoke piece?'),
    antwoord: langeTekst(
      'Via het aanvraagformulier op deze site. Beschrijf wat u zoekt, voeg eventueel foto’s of een schets toe, en u krijgt een antwoord.',
      'Through the request form on this site. Describe what you are looking for, add photos or a sketch if you like, and you will get a reply.',
    ),
  },
];

const PAGINAS: Pagina[] = [
  {
    _id: 'voorbeeld-pagina-over-andy',
    titel: tekst('Over Andy', 'About Andy'),
    slug: slug('over-andy', 'about'),
    kort: langeTekst(
      'Andy Thomissen is schrijnwerker in Veldwezelt (Lanaken). Onder de naam Atelier Thomissen maakt hij meubels en interieurs op maat.',
      'Andy Thomissen is a joiner in Veldwezelt (Lanaken), Belgium. Under the name Atelier Thomissen he makes bespoke furniture and interiors.',
    ),
    inhoud: rijk(
      [
        'Dit is voorbeeldtekst. Hier komt het eigen verhaal van Andy: hoe hij het vak leerde, waarom hij voor zichzelf begon en wat hij het liefst maakt.',
      ],
      [
        'This is example text. Andy’s own story will appear here: how he learned the craft, why he started his own business and what he likes to make most.',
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
    straat: 'Kiezelweg 116',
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

export const VOORBEELD = {
  instellingen: INSTELLINGEN,
  diensten: DIENSTEN,
  projecten: PROJECTEN,
  faq: FAQ,
  paginas: PAGINAS,
};
