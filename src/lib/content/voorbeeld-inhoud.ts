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

/** Titel en beschrijving voor zoekmachines (#106); de zichtbare titel blijft kort. */
const seo = (titel: [string, string], beschrijving: [string, string]) => ({
  _type: 'seo' as const,
  titel: tekst(...titel),
  beschrijving: langeTekst(...beschrijving),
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
        'Een meubel op maat begint bij uw ruimte en bij hoe u leeft. Met hoeveel zit u aan tafel? Hoe breed is de muur, en waar valt het licht? Pas daarna kiezen we samen de vorm, het hout en de afwerking.',
        'Ik maak tafels, dressoirs, bureaus en losse kasten. In Nederland heet zo iemand een meubelmaker, bij ons in Belgisch Limburg een schrijnwerker. U krijgt een stuk dat niet uit een catalogus komt, met de maten die u nodig hebt.',
        'Hebt u al een schets of een foto van iets wat u mooi vindt? Stuur die mee met uw aanvraag. Een paar ruwe maten zijn genoeg om te beginnen.',
      ],
      [
        'A bespoke piece starts with your space and the way you live. How many people sit at the table? How wide is the wall, and where does the light come in? Only then do we choose the shape, the wood and the finish together.',
        'I make tables, sideboards, desks and freestanding cabinets. You get a piece that doesn’t come from a catalogue, in the dimensions you need.',
        'Do you already have a sketch, or a photo of something you like? Send it along with your request. A few rough measurements are enough to get started.',
      ],
    ),
    verzending: true,
    icoon: 'tafel',
    afbeelding: beeld('tafel', 'Voorbeeldbeeld van een tafel', 'Example image of a table'),
    projecten: null,
    faq: null,
    seo: seo(
      ['Meubels en tafels op maat laten maken', 'Bespoke furniture and custom tables'],
      [
        'Een tafel, dressoir, bureau of kast op maat laten maken? Schrijnwerker Andy Thomissen uit Lanaken ontwerpt en maakt uw meubel. Verzending is mogelijk.',
        'Have a table, sideboard, desk or cabinet made to measure? Joiner Andy Thomissen from Lanaken, Belgium, designs and makes it. Shipping is available.',
      ],
    ),
  },
  {
    _id: 'voorbeeld-dienst-kasten',
    titel: tekst('Kasten en inbouwmeubelen', 'Cabinets and built-in furniture'),
    slug: slug('kasten-en-inbouwmeubelen', 'cabinets-and-built-ins'),
    kort: langeTekst(
      'Inbouwkasten en kasten, precies op maat van de ruimte.',
      'Built-in wardrobes and cabinets, made to fit the space exactly.',
    ),
    omschrijving: rijk(
      [
        'Een inbouwkast gebruikt de ruimte die een gewone kast laat liggen: tot tegen het plafond, onder een schuin dak of in een nis naast de schouw. Zo krijgt u meer bergruimte zonder dat de kamer kleiner lijkt.',
        'Muren staan zelden helemaal recht. Daarom meet ik eerst goed op en maak ik de kast voor die ene plek. Ook de binnenkant stemmen we af op wat erin moet: hangruimte, legplanken, laden of een plek voor de stofzuiger.',
        'Denk aan een dressing in de slaapkamer, een boekenkast, een kast in de hal of een wand vol bergruimte in de woonkamer.',
      ],
      [
        'A built-in cabinet uses the space an ordinary one leaves empty: right up to the ceiling, under a sloping roof or in an alcove beside the chimney. You gain storage without making the room feel smaller.',
        'Walls are rarely perfectly straight. That is why I measure carefully first and make the cabinet for that one spot. We also match the inside to what goes in it: hanging space, shelves, drawers or room for the vacuum cleaner.',
        'Think of a dressing room, a bookcase, a hallway cabinet or a full wall of storage in the living room.',
      ],
    ),
    verzending: false,
    icoon: 'kast',
    afbeelding: beeld('kast', 'Voorbeeldbeeld van een kast', 'Example image of a cabinet'),
    projecten: null,
    faq: null,
    seo: seo(
      ['Kast op maat en inbouwkasten', 'Fitted wardrobes and custom cabinets'],
      [
        'Een kast op maat, ook onder een schuin dak of in een lastige hoek. Schrijnwerker Andy Thomissen uit Lanaken maakt inbouwkasten en dressings die passen.',
        'A cabinet made to measure, also under a sloping roof or in an awkward corner. Andy Thomissen from Lanaken, Belgium, makes fitted wardrobes.',
      ],
    ),
  },
  {
    _id: 'voorbeeld-dienst-interieur',
    titel: tekst('Interieurbouw', 'Interior joinery'),
    slug: slug('interieurbouw', 'interior-joinery'),
    kort: langeTekst(
      'Badkamermeubels, tv-meubels, boekenkasten en wandbekleding in hout, als één geheel met uw interieur.',
      'Bathroom units, TV units, bookcases and wooden wall panelling that blend in with your interior.',
    ),
    omschrijving: rijk(
      [
        'Bij interieurbouw gaat het om het geheel. Een tv-meubel, een boekenkast en een houten wand worden samen ontworpen, zodat lijnen doorlopen en de kleur van het hout overal klopt.',
        'Ik maak onder meer badkamermeubels, tv-meubels, boekenkasten en wandbekleding. Kabels, stopcontacten en leidingen neem ik van in het begin mee in het ontwerp, want achteraf vallen die altijd op de verkeerde plek.',
        'Wilt u één kamer aanpakken of meerdere tegelijk? Beschrijf kort wat u wilt veranderen en stuur een paar foto’s van de ruimte mee. Dan kunnen we gericht overleggen.',
      ],
      [
        'Interior joinery is about the whole. A TV unit, a bookcase and a wooden wall are designed together, so that lines run through and the colour of the wood matches everywhere.',
        'I make bathroom units, TV units, bookcases and wall panelling, among other things. I include cables, sockets and pipes in the design from the start, because afterwards they always end up in the wrong place.',
        'Would you like to change one room, or several at once? Briefly describe what you have in mind and add a few photos of the space, so we can discuss it properly.',
      ],
    ),
    verzending: false,
    icoon: 'winkelhaak',
    afbeelding: beeld(
      'dressoir',
      'Voorbeeldbeeld van een interieur',
      'Example image of an interior',
    ),
    projecten: null,
    faq: null,
    seo: seo(
      ['Interieurbouw en maatwerk in hout', 'Interior joinery and custom woodwork'],
      [
        'Interieurbouw op maat: badkamermeubels, tv-meubels, boekenkasten en wandbekleding in hout, door schrijnwerker Andy Thomissen uit Lanaken.',
        'Bespoke interiors: bathroom units, TV units, bookcases and wooden wall panelling by joiner Andy Thomissen from Lanaken, Belgium.',
      ],
    ),
  },
  {
    _id: 'voorbeeld-dienst-trappen',
    titel: tekst('Trappen', 'Staircases'),
    slug: slug('trappen', 'staircases'),
    kort: langeTekst(
      'Houten trappen op maat en het bekleden of vernieuwen van een bestaande trap.',
      'Bespoke wooden staircases and cladding or renewing an existing staircase.',
    ),
    omschrijving: rijk(
      [
        'Een trap gebruikt u elke dag, dus die moet vooral goed lopen. De hoogte en de diepte van de treden bepalen of een trap prettig aanvoelt. Dat reken ik uit voordat er iets gezaagd wordt.',
        'Een nieuwe trap is niet altijd nodig. Is de bestaande trap nog stevig, dan kan ze vaak met hout bekleed worden. Dat geeft minder breekwerk en ze ziet er weer uit als nieuw.',
        'Twijfelt u tussen vernieuwen en bekleden? Stuur een paar foto’s van de trap mee, ook van de zijkant en van beschadigde plekken. Zo kan ik beter inschatten wat er mogelijk is.',
      ],
      [
        'You use a staircase every day, so above all it has to be comfortable to walk on. The height and depth of the steps decide whether it feels right. I work that out before anything is cut.',
        'A new staircase isn’t always necessary. If the existing one is still solid, it can often be clad in wood. That means less demolition, and it looks like new again.',
        'Not sure whether to renew or to clad? Send a few photos of the staircase, including the side and any damaged spots. That helps me judge what is possible.',
      ],
    ),
    verzending: false,
    icoon: 'trap',
    afbeelding: beeld('trap', 'Voorbeeldbeeld van een trap', 'Example image of a staircase'),
    projecten: null,
    faq: null,
    seo: seo(
      ['Houten trap op maat of trap bekleden', 'Wooden staircases and stair cladding'],
      [
        'Een houten trap op maat, of uw bestaande trap bekleden of vernieuwen met hout. Door schrijnwerker Andy Thomissen uit Veldwezelt (Lanaken).',
        'A wooden staircase made to measure, or your existing stairs clad or renewed in wood. By joiner Andy Thomissen from Lanaken, Belgium.',
      ],
    ),
  },
  {
    _id: 'voorbeeld-dienst-timmerwerk',
    titel: tekst('Timmerwerk', 'Carpentry'),
    slug: slug('timmerwerk', 'carpentry'),
    kort: langeTekst(
      'Timmerwerk binnenshuis, zoals wandbekleding.',
      'Indoor carpentry, such as wall panelling.',
    ),
    omschrijving: rijk(
      [
        'Niet elke klus is een meubel. Soms moet er een wand bekleed worden, of ontbreekt net die houten afwerking waardoor een kamer nooit helemaal klaar lijkt. Ook daarvoor kunt u bij mij terecht.',
        'Ik werkte vroeger als aannemer in de bouw. Daardoor kijk ik ook naar wat er achter het hout zit: is de muur droog, is de ondergrond vlak, en waar lopen de leidingen?',
        'Beschrijf in uw aanvraag wat er moet gebeuren en hoe groot het oppervlak ongeveer is. Met een paar foto’s erbij weet ik meteen waar het over gaat.',
      ],
      [
        'Not every job is a piece of furniture. Sometimes a wall needs panelling, or a room never looks quite finished because the wooden trim is missing. You can come to me for that too.',
        'I used to work as a contractor in the building trade. That is why I also look at what is behind the wood: is the wall dry, is the surface level, and where do the pipes run?',
        'In your request, describe what needs to be done and roughly how large the area is. With a few photos I know straight away what it is about.',
      ],
    ),
    verzending: false,
    icoon: 'schaaf',
    afbeelding: beeld(
      'werkplaats',
      'Voorbeeldbeeld van de werkplaats',
      'Example image of the workshop',
    ),
    projecten: null,
    faq: null,
    seo: seo(
      ['Timmerman voor binnenwerk in Lanaken', 'Carpenter for indoor work in Lanaken'],
      [
        'Timmerwerk binnenshuis, zoals wandbekleding en houten afwerking. Door Andy Thomissen, schrijnwerker en timmerman in Veldwezelt (Lanaken).',
        'Indoor carpentry such as wall panelling and wooden finishing. By Andy Thomissen, joiner and carpenter in Veldwezelt (Lanaken), Belgium.',
      ],
    ),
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
  {
    _id: 'voorbeeld-faq-schrijnwerker',
    vraag: tekst(
      'Wat is het verschil tussen een schrijnwerker en een meubelmaker?',
      'What is the difference between a joiner and a furniture maker?',
    ),
    antwoord: langeTekst(
      'Een meubelmaker maakt vooral losse meubels, zoals tafels en kasten. Een schrijnwerker doet dat vaak ook, en maakt daarnaast vast houtwerk in huis, zoals inbouwkasten en trappen. In Vlaanderen is schrijnwerker het gewone woord; in Nederland zegt men eerder meubelmaker, interieurbouwer of timmerman. Andy Thomissen maakt zowel meubels als vast houtwerk.',
      'A furniture maker mainly makes freestanding pieces, such as tables and cabinets. A joiner often does that too, and also makes fixed woodwork in the home, such as built-in cabinets and staircases. Andy Thomissen makes both.',
    ),
  },
  {
    _id: 'voorbeeld-faq-houtsoort',
    vraag: tekst('Welke houtsoort past bij een tafel?', 'Which type of wood suits a table?'),
    antwoord: langeTekst(
      'Voor een tafel die elke dag gebruikt wordt, is een harde houtsoort een goede keuze, zoals eik, es of notelaar. Eik heeft een duidelijke nerf, es is lichter van kleur en notelaar is donker en warm. Kies daarna vooral wat bij uw vloer en andere meubels past.',
      'For a table that is used every day, a hardwood such as oak, ash or walnut is a good choice. Oak has a pronounced grain, ash is lighter in colour and walnut is dark and warm. After that, choose what goes with your floor and other furniture.',
    ),
  },
  {
    _id: 'voorbeeld-faq-fineer',
    vraag: tekst(
      'Wat is het verschil tussen massief hout en fineer?',
      'What is the difference between solid wood and veneer?',
    ),
    antwoord: langeTekst(
      'Massief hout is door en door hetzelfde hout. U kunt het meerdere keren opschuren, maar het zet uit en krimpt met de luchtvochtigheid. Fineer is een dunne laag echt hout op een plaat. Dat blijft vlakker, wat handig is bij grote kastdeuren en wanden, maar u kunt het maar beperkt schuren.',
      'Solid wood is the same wood all the way through. You can sand it several times, but it expands and shrinks with humidity. Veneer is a thin layer of real wood on a board. It stays flatter, which is useful for large cabinet doors and walls, but it can only be sanded lightly.',
    ),
  },
  {
    _id: 'voorbeeld-faq-onderhoud',
    vraag: tekst('Hoe onderhoud ik een houten tafel?', 'How do I look after a wooden table?'),
    antwoord: langeTekst(
      'Neem de tafel af met een licht vochtige doek en droog ze meteen na. Laat geen water staan en gebruik onderzetters voor warme pannen. Een tafel die met olie is afgewerkt, heeft af en toe een nieuw laagje olie nodig; doe dat zodra het hout dof of droog aanvoelt.',
      'Wipe the table with a slightly damp cloth and dry it straight away. Don’t leave water standing and use coasters under hot pans. A table with an oil finish needs a fresh coat now and then; apply one when the wood starts to look dull or feel dry.',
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
    seo: seo(
      ['Andy Thomissen, schrijnwerker in Lanaken', 'Andy Thomissen, joiner in Belgium'],
      [
        'Andy Thomissen is schrijnwerker en meubelmaker in Veldwezelt (Lanaken). Lees hoe het werk als aannemer in de bouw bij Atelier Thomissen van pas komt.',
        'Andy Thomissen is a joiner and furniture maker in Veldwezelt (Lanaken), Belgium. Read how a background in the building trade helps at Atelier Thomissen.',
      ],
    ),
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
