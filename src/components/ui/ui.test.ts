import { describe, it, expect } from 'vitest';
import { render } from '../../../tests/hulp/render';
import Knop from './Knop.astro';
import Pijllink from './Pijllink.astro';
import Sectiekop from './Sectiekop.astro';
import ProjectKaart from './ProjectKaart.astro';
import DienstKaart from './DienstKaart.astro';
import Galerij from './Galerij.astro';
import Review from './Review.astro';
import Faq from './Faq.astro';
import CtaBlok from './CtaBlok.astro';
import Veld from './Veld.astro';
import Keuzegroep from './Keuzegroep.astro';
import Beeld from '../beeld/Beeld.astro';
import { voorbeeldBeeld } from '../../lib/voorbeeld';

const beeld = voorbeeldBeeld('tafel');

describe('Knop', () => {
  it('met href: een link met variantklasse', async () => {
    const a = (await render(Knop, { href: '/contact/' }, { default: 'Contact' })).querySelector(
      'a',
    )!;
    expect(a.getAttribute('href')).toBe('/contact/');
    expect(a.classList.contains('knop--primair')).toBe(true);
    expect(a.text.trim()).toBe('Contact');
  });
  it('zonder href: een button, standaard type="button"', async () => {
    const b = (await render(Knop, { variant: 'secundair' }, { default: 'Ok' })).querySelector(
      'button',
    )!;
    expect(b.getAttribute('type')).toBe('button');
    expect(b.classList.contains('knop--secundair')).toBe(true);
  });
  it('type submit blijft behouden', async () => {
    const b = (await render(Knop, { type: 'submit' }, { default: 'Verstuur' })).querySelector(
      'button',
    )!;
    expect(b.getAttribute('type')).toBe('submit');
  });
  it('icoon is decoratief', async () => {
    const svg = (await render(Knop, { href: '/', icoon: 'zaag' }, { default: 'X' })).querySelector(
      'svg',
    )!;
    expect(svg.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('Pijllink', () => {
  it('is een gewone link met de klasse pijllink', async () => {
    const a = (
      await render(Pijllink, { href: '/projecten/' }, { default: 'Alle projecten' })
    ).querySelector('a')!;
    expect(a.getAttribute('href')).toBe('/projecten/');
    expect(a.classList.contains('pijllink')).toBe(true);
  });
});

describe('Sectiekop', () => {
  it('standaard een h2 met kicker en intro', async () => {
    const r = await render(Sectiekop, {
      titel: 'Projecten',
      kicker: 'Uit de werkplaats',
      intro: 'Een greep.',
      id: 'projecten',
    });
    expect(r.querySelector('h2')!.text).toBe('Projecten');
    expect(r.querySelector('h2')!.getAttribute('id')).toBe('projecten');
    expect(r.querySelector('.kicker')!.text).toBe('Uit de werkplaats');
    expect(r.querySelector('.intro')!.text).toBe('Een greep.');
  });
  it('niveau instelbaar', async () => {
    expect((await render(Sectiekop, { titel: 'X', niveau: 3 })).querySelector('h3')).not.toBeNull();
  });
});

describe('ProjectKaart', () => {
  const props = {
    href: '/projecten/eiken-tafel/',
    titel: 'Eiken tafel',
    samenvatting: 'Massief eiken.',
    meta: ['Eik', 'Lanaken'],
    bronnen: beeld,
    alt: 'Eiken tafel in de werkplaats',
  };
  it('één link, in de kop, met de titel als naam', async () => {
    const r = await render(ProjectKaart, props);
    const links = r.querySelectorAll('a');
    expect(links).toHaveLength(1);
    expect(links[0]!.getAttribute('href')).toBe('/projecten/eiken-tafel/');
    expect(r.querySelector('h3 a')!.text.trim()).toBe('Eiken tafel');
  });
  it('kenmerken als lijst en een beeld met alt', async () => {
    const r = await render(ProjectKaart, props);
    expect(r.querySelectorAll('.meta li').map((li) => li.text)).toEqual(['Eik', 'Lanaken']);
    expect(r.querySelector('img')!.getAttribute('alt')).toBe('Eiken tafel in de werkplaats');
  });
  it('laadt alleen een uitgelichte projectfoto meteen met hoge prioriteit', async () => {
    const standaard = await render(ProjectKaart, props);
    expect(standaard.querySelector('img')!.getAttribute('loading')).toBe('lazy');
    const eerste = await render(ProjectKaart, { ...props, prioriteit: true });
    expect(eerste.querySelector('img')!.getAttribute('loading')).toBe('eager');
    expect(eerste.querySelector('img')!.getAttribute('fetchpriority')).toBe('high');
  });
  it('kopniveau instelbaar', async () => {
    expect(
      (await render(ProjectKaart, { ...props, niveau: 2 })).querySelector('h2 a'),
    ).not.toBeNull();
  });
});

describe('DienstKaart', () => {
  it('één link, decoratief icoon, korte tekst', async () => {
    const r = await render(DienstKaart, {
      href: '/diensten/trappen/',
      titel: 'Trappen',
      kort: 'Op maat.',
      icoon: 'trap',
    });
    expect(r.querySelectorAll('a')).toHaveLength(1);
    expect(r.querySelector('svg')!.getAttribute('aria-hidden')).toBe('true');
    expect(r.querySelector('p')!.text).toBe('Op maat.');
  });
});

describe('Galerij', () => {
  const items = [
    { bronnen: beeld, alt: 'Tafel', bijschrift: 'Eiken tafel' },
    { bronnen: voorbeeldBeeld('kast'), alt: 'Kast' },
  ];
  it('miniaturen zijn links naar het grote beeld (werkt zonder JavaScript)', async () => {
    const r = await render(Galerij, { items, taal: 'nl', sizes: '50vw' });
    const links = r.querySelectorAll('ul a');
    expect(links).toHaveLength(2);
    expect(links[0]!.getAttribute('href')).toBe(beeld.src);
    expect(links[0]!.querySelector('img')!.getAttribute('alt')).toBe('Tafel');
  });
  it('lightbox als dialog met knoppen in de taal van de pagina', async () => {
    const r = await render(Galerij, { items, taal: 'en', sizes: '50vw' });
    const dialog = r.querySelector('dialog')!;
    expect(dialog.getAttribute('aria-label')).toBe('Photos');
    const labels = dialog
      .querySelectorAll('button')
      .map((b) => [b.getAttribute('type'), b.getAttribute('aria-label')]);
    expect(labels).toEqual([
      ['button', 'Close'],
      ['button', 'Previous photo'],
      ['button', 'Next photo'],
    ]);
  });
  it('bijschrift als figcaption', async () => {
    const r = await render(Galerij, { items, taal: 'nl', sizes: '50vw' });
    expect(r.querySelector('ul figcaption')!.text).toBe('Eiken tafel');
  });
  it('rendert niets zonder beelden', async () => {
    expect(
      (await render(Galerij, { items: [], taal: 'nl', sizes: '50vw' })).querySelector('ul'),
    ).toBeNull();
  });
});

describe('Review', () => {
  const props = {
    naam: 'An',
    plaats: 'Lanaken',
    tekst: 'Prachtig werk.',
    bron: 'Google',
    bronUrl: 'https://example.com/review',
    datum: '2026-10-05',
    taal: 'nl',
  };
  it('citaat met naam, bronlink en datum', async () => {
    const r = await render(Review, props);
    expect(r.querySelector('blockquote')!.text.trim()).toBe('Prachtig werk.');
    expect(r.querySelector('figcaption')!.text).toContain('An');
    expect(r.querySelector('figcaption a')!.getAttribute('href')).toBe(
      'https://example.com/review',
    );
    expect(r.querySelector('time')!.getAttribute('datetime')).toBe('2026-10-05');
  });
  it('score met tekstalternatief, alleen als die er is', async () => {
    const met = await render(Review, { ...props, score: 4 });
    expect(met.querySelector('[role="img"]')!.getAttribute('aria-label')).toBe('4 van 5 sterren');
    expect((await render(Review, props)).querySelector('[role="img"]')).toBeNull();
  });
});

describe('Faq', () => {
  it('details met dezelfde naam (één tegelijk open)', async () => {
    const r = await render(Faq, {
      naam: 'diensten',
      items: [
        { vraag: 'Verzendt u?', antwoord: 'Ja.' },
        { vraag: 'Hoe lang?', antwoord: 'Enkele weken.' },
      ],
    });
    const details = r.querySelectorAll('details');
    expect(details).toHaveLength(2);
    expect(details.map((d) => d.getAttribute('name'))).toEqual(['diensten', 'diensten']);
    expect(details[0]!.querySelector('summary')!.text.trim()).toBe('Verzendt u?');
    expect(details.some((d) => d.hasAttribute('open'))).toBe(false);
  });
});

describe('CtaBlok', () => {
  it('donkere sectie met kop en knop', async () => {
    const r = await render(
      CtaBlok,
      { id: 'cta', titel: 'Iets op maat?', knop: { href: '/aanvraag/', label: 'Vraag het aan' } },
      { default: 'Vertel wat u zoekt.' },
    );
    const sectie = r.querySelector('section')!;
    expect(sectie.classList.contains('donker')).toBe(true);
    expect(sectie.getAttribute('aria-labelledby')).toBe(r.querySelector('h2')!.getAttribute('id'));
    expect(r.querySelector('a.knop')!.getAttribute('href')).toBe('/aanvraag/');
  });
});

describe('Veld', () => {
  it('label hoort bij het veld; optioneel staat erbij', async () => {
    const r = await render(Veld, { naam: 'telefoon', label: 'Telefoon', type: 'tel', taal: 'nl' });
    const input = r.querySelector('input')!;
    expect(r.querySelector('label')!.getAttribute('for')).toBe(input.getAttribute('id'));
    expect(r.querySelector('label')!.text).toContain('(optioneel)');
    expect(input.hasAttribute('required')).toBe(false);
  });
  it('verplicht: required, zonder "(optioneel)"', async () => {
    const r = await render(Veld, {
      naam: 'naam',
      label: 'Naam',
      verplicht: true,
      taal: 'nl',
      autocomplete: 'name',
    });
    expect(r.querySelector('input')!.hasAttribute('required')).toBe(true);
    expect(r.querySelector('input')!.getAttribute('autocomplete')).toBe('name');
    expect(r.querySelector('label')!.text).not.toContain('optioneel');
  });
  it('hint en fout via aria-describedby; fout zet aria-invalid', async () => {
    const r = await render(Veld, {
      naam: 'email',
      label: 'E-mail',
      type: 'email',
      taal: 'nl',
      hint: 'We mailen alleen terug.',
      fout: 'Vul een geldig e-mailadres in.',
    });
    const input = r.querySelector('input')!;
    const ids = input.getAttribute('aria-describedby')!.split(' ');
    expect(ids.map((id) => r.querySelector(`#${id}`)!.text)).toEqual([
      'We mailen alleen terug.',
      'Vul een geldig e-mailadres in.',
    ]);
    expect(input.getAttribute('aria-invalid')).toBe('true');
  });
  it('tekstvak en keuzelijst', async () => {
    expect(
      (
        await render(Veld, {
          naam: 'omschrijving',
          label: 'Omschrijving',
          type: 'textarea',
          taal: 'nl',
        })
      ).querySelector('textarea'),
    ).not.toBeNull();
    const select = (
      await render(Veld, {
        naam: 'budget',
        label: 'Budget',
        type: 'select',
        taal: 'nl',
        opties: [{ waarde: 'a', label: 'Tot 1000 euro' }],
      })
    ).querySelector('select')!;
    expect(select.querySelectorAll('option').map((o) => o.text)).toEqual(['Tot 1000 euro']);
  });
});

describe('Keuzegroep', () => {
  it('fieldset met legend en gekoppelde keuzes', async () => {
    const r = await render(Keuzegroep, {
      naam: 'soort',
      legend: 'Soort opdracht',
      type: 'radio',
      opties: [
        { waarde: 'meubel', label: 'Meubel' },
        { waarde: 'trap', label: 'Trap' },
      ],
      taal: 'nl',
      verplicht: true,
    });
    expect(r.querySelector('legend')!.text).toContain('Soort opdracht');
    const inputs = r.querySelectorAll('input');
    expect(inputs.map((i) => [i.getAttribute('type'), i.getAttribute('name')])).toEqual([
      ['radio', 'soort'],
      ['radio', 'soort'],
    ]);
    for (const i of inputs)
      expect(r.querySelector(`label[for="${i.getAttribute('id')}"]`)).not.toBeNull();
  });
});

describe('Beeld met vooraf berekende bronnen', () => {
  it('gebruikt de gegeven bronnen', async () => {
    const img = (await render(Beeld, { bronnen: beeld, alt: 'x', sizes: '100vw' })).querySelector(
      'img',
    )!;
    expect(img.getAttribute('src')).toBe(beeld.src);
    expect(img.getAttribute('width')).toBe(String(beeld.breedte));
  });
});

describe('witruimte', () => {
  it('een tekstvak begint leeg (geen witruimte als inhoud)', async () => {
    const r = await render(Veld, { naam: 'x', label: 'X', type: 'textarea', taal: 'nl' });
    expect(r.querySelector('textarea')!.innerHTML).toBe('');
  });
  it('naam en plaats zonder losse spatie voor de komma', async () => {
    const r = await render(Review, {
      naam: 'An',
      plaats: 'Lanaken',
      tekst: 'x',
      bron: 'Google',
      datum: '2026-10-05',
      taal: 'nl',
    });
    expect(r.querySelector('.naam')!.text).toBe('An, Lanaken');
  });
});

describe('Kaart zonder beeld', () => {
  it('geen lege beeldruimte', async () => {
    const r = await render(ProjectKaart, { href: '/x/', titel: 'Zonder beeld' });
    expect(r.querySelector('.media')).toBeNull();
    expect(r.querySelector('.met-beeld')).toBeNull();
  });
});

describe('review: vervolg', () => {
  it('Keuzegroep: één verplicht vinkje (toestemming) is required', async () => {
    const r = await render(Keuzegroep, {
      naam: 'ok',
      legend: 'Privacy',
      type: 'checkbox',
      verplicht: true,
      taal: 'nl',
      opties: [{ waarde: 'ja', label: 'Akkoord' }],
    });
    expect(r.querySelector('input')!.hasAttribute('required')).toBe(true);
  });
  it('Keuzegroep: hint en fout gekoppeld aan de fieldset', async () => {
    const r = await render(Keuzegroep, {
      naam: 'soort',
      legend: 'Soort',
      taal: 'nl',
      hint: 'Kies er één.',
      fout: 'Maak een keuze.',
      opties: [{ waarde: 'a', label: 'A' }],
    });
    const fs = r.querySelector('fieldset')!;
    const ids = fs.getAttribute('aria-describedby')!.split(' ');
    expect(ids.map((id) => r.querySelector(`#${id}`)!.text)).toEqual([
      'Kies er één.',
      'Maak een keuze.',
    ]);
  });
  it('Galerij: een live region kondigt teller en beschrijving samen aan', async () => {
    const r = await render(Galerij, {
      items: [{ bronnen: beeld, alt: 'Tafel' }],
      taal: 'nl',
      sizes: '50vw',
    });
    const live = r.querySelectorAll('dialog [aria-live]');
    expect(live).toHaveLength(1);
    expect(live[0]!.hasAttribute('data-lb-aankondiging')).toBe(true);
  });
  it('Review: een ongeldige datum breekt de build niet', async () => {
    const r = await render(Review, {
      naam: 'An',
      tekst: 'x',
      bron: 'Google',
      datum: 'geen-datum',
      taal: 'nl',
    });
    expect(r.querySelector('time')).toBeNull();
  });
});
