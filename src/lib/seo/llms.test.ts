import { describe, it, expect } from 'vitest';
import { AI_CRAWLERS, llmsFullTxt, llmsTxt, robotsTxt } from './llms';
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
