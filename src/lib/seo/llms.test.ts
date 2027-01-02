import { describe, it, expect } from 'vitest';
import { AI_CRAWLERS, alinea, eenRegel, llmsFullTxt, llmsTxt, robotsTxt } from './llms';
import { inTaal } from '../sanity/taal';
import { VOORBEELD } from '../content/voorbeeld-inhoud';
import type { Inhoud } from '../content/inhoud';

const SITE = 'https://voorbeeld.test';

const inhoud = (extra: Partial<Inhoud> = {}): Inhoud => ({
  instellingen: VOORBEELD.instellingen,
  diensten: VOORBEELD.diensten,
  projecten: VOORBEELD.projecten,
  videos: [],
  faq: VOORBEELD.faq,
  reviews: [],
  regios: [],
  paginas: VOORBEELD.paginas,
  voorbeeld: ['diensten', 'projecten', 'faq', 'paginas'],
  ...extra,
});

describe('robotsTxt', () => {
  const tekst = robotsTxt(SITE);
  it('alle AI-crawlers expliciet toegelaten', () => {
    for (const bot of [
      'GPTBot',
      'OAI-SearchBot',
      'ClaudeBot',
      'PerplexityBot',
      'Google-Extended',
    ]) {
      expect(AI_CRAWLERS).toContain(bot);
      expect(tekst).toContain(`User-agent: ${bot}\nAllow: /`);
    }
  });
  it('sitemap en llms.txt vermeld', () => {
    expect(tekst).toContain(`Sitemap: ${SITE}/sitemap-index.xml`);
  });
});

describe('llmsTxt', () => {
  it('kop, samenvatting en vaste bedrijfsgegevens volgens het llms.txt-formaat', () => {
    const t = llmsTxt(inhoud(), SITE);
    expect(t.startsWith('# Atelier Thomissen\n\n> ')).toBe(true);
    expect(t).toContain('Kiezelweg 216, 3620 Veldwezelt (Lanaken), België');
    expect(t).toContain(`- [Contact](${SITE}/contact/)`);
    expect(t).toContain(`- [English version](${SITE}/en/)`);
    expect(t).toContain('massief eiken maatwerk');
    expect(t).toContain('restauratie van antieke meubels');
    expect(t).toContain('vlak bij Maastricht');
    expect(t).toContain(`- [Over Andy Thomissen](${SITE}/over-andy/)`);
    expect(t).toContain(
      `- [Keukens op maat – vervaardiging en plaatsing](${SITE}/keukens-op-maat/)`,
    );
  });
  it('voorbeeldinhoud komt er niet in (AI-assistenten nemen het als feit over)', () => {
    const t = llmsTxt(inhoud(), SITE);
    expect(t).not.toContain('Voorbeeldproject');
    expect(t).not.toContain('Meubels op maat](');
  });
  it('echte diensten wel, met link en korte omschrijving', () => {
    const echt = { ...VOORBEELD.diensten[0]!, _id: 'echt' };
    const t = llmsTxt(inhoud({ diensten: [echt], voorbeeld: [] }), SITE);
    expect(t).toContain(
      `- [Meubels op maat](${SITE}/diensten/meubels-op-maat/): Tafels, dressoirs`,
    );
  });
});

describe('llmsFullTxt', () => {
  it('echte FAQ als vraag en antwoord, rijke tekst als platte tekst', () => {
    const faq = { ...VOORBEELD.faq[0]!, _id: 'echt' };
    const dienst = { ...VOORBEELD.diensten[0]!, _id: 'echt' };
    const t = llmsFullTxt(inhoud({ faq: [faq], diensten: [dienst], voorbeeld: [] }), SITE);
    expect(t).toContain('### Wat kost een meubel op maat?');
    expect(t).toContain('Een meubel op maat begint bij uw ruimte');
    expect(t).not.toContain('<p>');
  });
});

describe('review: sterkere controles', () => {
  it('elke crawler uit de lijst heeft een eigen Allow-groep, en nergens een Disallow', () => {
    const t = robotsTxt(SITE);
    expect(AI_CRAWLERS).toHaveLength(15);
    for (const bot of AI_CRAWLERS) expect(t).toContain(`User-agent: ${bot}\nAllow: /`);
    expect(t.startsWith('User-agent: *\nAllow: /')).toBe(true);
    expect(t).not.toMatch(/^Disallow:/im);
  });
  it('geen enkele titel uit de voorbeeldinhoud lekt', () => {
    const t = llmsTxt(inhoud(), SITE) + llmsFullTxt(inhoud(), SITE);
    const titels = [
      ...VOORBEELD.diensten.map((d) => inTaal(d.titel, 'nl')!),
      ...VOORBEELD.projecten.map((p) => inTaal(p.titel, 'nl')!),
      ...VOORBEELD.faq.map((f) => inTaal(f.vraag, 'nl')!),
    ];
    for (const titel of titels) expect(t).not.toContain(titel);
  });
  it('echte projecten in de projectensectie', () => {
    const p = { ...VOORBEELD.projecten[0]!, _id: 'echt' };
    const t = llmsTxt(inhoud({ projecten: [p], voorbeeld: [] }), SITE);
    expect(t).toContain('## Projecten');
    expect(t).toContain(`(${SITE}/projecten/voorbeeld-eettafel/)`);
  });
  it('markdown uit het CMS breekt de structuur niet', () => {
    expect(eenRegel('Tafel [eik]\nmet poten')).toBe(String.raw`Tafel \[eik\] met poten`);
    expect(alinea('# Geen kop\n- geen lijst\n> geen citaat')).toBe(
      [String.raw`\# Geen kop`, String.raw`\- geen lijst`, String.raw`\> geen citaat`].join('\n'),
    );
  });
  it('zonder adres geen lege adresregel', () => {
    const zonder = inhoud({ instellingen: { ...VOORBEELD.instellingen, adres: null } });
    expect(llmsTxt(zonder, SITE)).not.toContain('- Adres:');
  });
});
