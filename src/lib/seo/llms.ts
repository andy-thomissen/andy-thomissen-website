// robots.txt, llms.txt en llms-full.txt (#33). AI-crawlers worden bewust toegelaten
// (ontwerp 5.8). In llms.txt staat alleen echte inhoud: voorbeeldinhoud zou door
// AI-assistenten als feit worden overgenomen.
import type { Inhoud } from '../content/inhoud';
import { detailPad, pagina } from '../content/routes';
import { isVoorbeeld } from '../content/weergave';
import { adresRegel } from '../content/contact';
import { inTaal } from '../sanity/taal';
import { SITE_NAME } from '../site';

/** AI-crawlers en de zoekmachine achter de zoekfunctie van ChatGPT (Bingbot). */
export const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'DuckAssistBot',
  'Amazonbot',
  'Meta-ExternalAgent',
  'CCBot',
];

export function robotsTxt(site: string): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    '# AI-assistenten en zoekmachines zijn welkom (zie /llms.txt).',
    ...AI_CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${new URL('/sitemap-index.xml', site).href}`,
    '',
  ].join('\n');
}

const url = (pad: string, site: string) => new URL(pad, site).href;

/** Eén regel tekst voor een kop of linktekst: geen regeleinden, haken ge-escapet. */
export function eenRegel(tekst: string): string {
  return tekst
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[[\]]/g, (h) => `\\${h}`);
}

/** Lopende tekst: markdowntekens aan het begin van een regel onschadelijk maken. */
export function alinea(tekst: string): string {
  return tekst
    .split('\n')
    .map((r) => r.replace(/^(\s*)(#{1,6}|>|[-*+]|\d+\.)(\s)/, '$1\\$2$3'))
    .join('\n')
    .trim();
}

/** Platte tekst uit Portable Text-blokken. */
function plat(blokken: { children?: { text?: string }[] }[] | null | undefined): string {
  return (blokken ?? [])
    .map((b) => alinea((b.children ?? []).map((c) => c.text ?? '').join('')))
    .filter((t) => t)
    .join('\n\n');
}

function adres(data: Inhoud): string | undefined {
  const a = data.instellingen.adres;
  return a ? adresRegel(a, 'nl') : undefined;
}

function samenvatting(data: Inhoud): string[] {
  const a = adres(data);
  return [
    `# ${SITE_NAME}`,
    '',
    // Feiten uit het ontwerp en de intake (#17); Andy leest deze zin na.
    `> ${SITE_NAME} is het bedrijf van schrijnwerker Andy Thomissen in Veldwezelt (Lanaken, Belgisch Limburg): handgemaakte houten meubels en interieurs op maat, waaronder massief eiken maatwerk en traditionele houtverbindingen. Het atelier ligt vlak bij Maastricht. Atelier Thomissen vervaardigt en plaatst ook keukens op maat. Vragen over binnen- en buitenschrijnwerk, houten ramen en deuren op maat of restauratie van antieke meubels worden eerst met Andy besproken. Meubels voor klanten verder weg worden verzonden; de transportkosten zijn voor de klant.`,
    '',
    ...(a ? [`- Adres: ${a}`] : []),
    ...(data.instellingen.telefoon ? [`- Telefoon: ${data.instellingen.telefoon}`] : []),
    ...(data.instellingen.email ? [`- E-mail: ${data.instellingen.email}`] : []),
    ...(data.instellingen.kbo ? [`- Ondernemingsnummer: ${data.instellingen.kbo}`] : []),
    '- Talen van de site: Nederlands en Engels',
  ];
}

export function llmsTxt(data: Inhoud, site: string): string {
  const diensten = data.diensten.filter((d) => !isVoorbeeld(d));
  const projecten = data.projecten.filter((p) => !isVoorbeeld(p));
  const regel = (titel: string, pad: string, tekst?: string) =>
    `- [${eenRegel(titel)}](${url(pad, site)})${tekst ? `: ${tekst.replace(/\s+/g, ' ').trim()}` : ''}`;
  return [
    ...samenvatting(data),
    '',
    "## Pagina's",
    '',
    regel('Diensten', pagina('diensten', 'nl')),
    regel('Projecten', pagina('projecten', 'nl')),
    regel('Over Andy Thomissen', pagina('overAndy', 'nl')),
    regel('Keukens op maat – vervaardiging en plaatsing', '/keukens-op-maat/'),
    regel('Werkwijze', pagina('werkwijze', 'nl')),
    regel('Veelgestelde vragen', pagina('faq', 'nl')),
    regel('Contact', pagina('contact', 'nl')),
    regel('Iets op maat laten maken (aanvraagformulier)', pagina('aanvraag', 'nl')),
    ...(diensten.length
      ? [
          '',
          '## Diensten',
          '',
          ...diensten.flatMap((d) => {
            const pad = detailPad('diensten', d, 'nl');
            return pad ? [regel(inTaal(d.titel, 'nl')!, pad, inTaal(d.kort, 'nl'))] : [];
          }),
        ]
      : []),
    ...(projecten.length
      ? [
          '',
          '## Projecten',
          '',
          ...projecten.flatMap((p) => {
            const pad = detailPad('projecten', p, 'nl');
            return pad ? [regel(inTaal(p.titel, 'nl')!, pad, inTaal(p.samenvatting, 'nl'))] : [];
          }),
        ]
      : []),
    '',
    '## Optional',
    '',
    regel('English version', pagina('home', 'en')),
    regel('Volledige tekst voor AI-assistenten', '/llms-full.txt'),
    '',
  ].join('\n');
}

export function llmsFullTxt(data: Inhoud, site: string): string {
  const diensten = data.diensten.filter((d) => !isVoorbeeld(d));
  const faq = data.faq.filter((f) => !isVoorbeeld(f));
  return [
    ...samenvatting(data),
    ...(diensten.length
      ? [
          '',
          '## Diensten',
          ...diensten.flatMap((d) => {
            const pad = detailPad('diensten', d, 'nl');
            if (!pad) return [];
            const kort = inTaal(d.kort, 'nl');
            const lang = plat(d.omschrijving?.nl);
            return [
              '',
              `### ${eenRegel(inTaal(d.titel, 'nl')!)}`,
              '',
              `Bron: ${url(pad, site)}`,
              ...(kort ? ['', alinea(kort)] : []),
              ...(lang ? ['', lang] : []),
              ...(d.verzending
                ? ['', 'Kan verzonden worden; de transportkosten zijn voor de klant.']
                : []),
            ];
          }),
        ]
      : []),
    ...(faq.length
      ? [
          '',
          '## Veelgestelde vragen',
          ...faq.flatMap((f) => {
            const vraag = inTaal(f.vraag, 'nl');
            const antwoord = inTaal(f.antwoord, 'nl');
            return vraag && antwoord ? ['', `### ${eenRegel(vraag)}`, '', alinea(antwoord)] : [];
          }),
        ]
      : []),
    '',
  ].join('\n');
}
