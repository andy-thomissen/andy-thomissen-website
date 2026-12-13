import { describe, it, expect } from 'vitest';
import { isVertaald } from './taal';
import { VEREIST } from './vertaling';

const t = (nl?: string, en?: string) => ({ nl, en });
const slug = { nl: { current: 'tafel' }, en: { current: 'table' } };
const opties = <T>(vereist: (d: T) => unknown[]) => ({
  basis: { nl: '/x/', en: '/en/x/' },
  slug: () => slug,
  vereist: vereist as (d: T) => { nl?: unknown; en?: unknown }[],
});

describe('VEREIST per type', () => {
  it('project: titel, samenvatting en de alt-tekst van elke foto', () => {
    const project = {
      titel: t('Tafel', 'Table'),
      samenvatting: t('Kort', 'Short'),
      fotos: [{ alt: t('Foto', 'Photo') }, { alt: t('Foto 2') }],
    };
    expect(isVertaald(project, 'en', opties(VEREIST.project))).toBe(false);
    project.fotos[1]!.alt.en = 'Photo 2';
    expect(isVertaald(project, 'en', opties(VEREIST.project))).toBe(true);
  });

  it('dienst: alt-tekst alleen vereist als er een afbeelding is', () => {
    const dienst = { titel: t('Trappen', 'Stairs'), kort: t('Kort', 'Short'), afbeelding: null };
    expect(isVertaald(dienst, 'en', opties(VEREIST.dienst))).toBe(true);
    const metBeeld = { ...dienst, afbeelding: { alt: t('Trap') } };
    expect(isVertaald(metBeeld, 'en', opties(VEREIST.dienst))).toBe(false);
  });

  it('regio, pagina en veelgestelde vraag', () => {
    const blok = [{ _type: 'block', children: [{ text: 'x' }] }];
    expect(
      isVertaald({ titel: t('A', 'A'), intro: { nl: blok } }, 'en', opties(VEREIST.regio)),
    ).toBe(false);
    expect(
      isVertaald(
        { titel: t('A', 'A'), inhoud: { nl: blok, en: blok } },
        'en',
        opties(VEREIST.pagina),
      ),
    ).toBe(true);
    expect(
      isVertaald({ vraag: t('V', 'Q'), antwoord: t('A') }, 'en', opties(VEREIST.faqItem)),
    ).toBe(false);
  });
});
