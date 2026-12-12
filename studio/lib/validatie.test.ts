import { describe, it, expect } from 'vitest';
import { isKbo, youtubeId } from './validatie';

describe('isKbo (Belgisch ondernemingsnummer)', () => {
  it.each(['0123.456.749', '1234.567.894', '0123456749', 'BE0123.456.749', 'BE 0123 456 749'])(
    'aanvaardt %s',
    (nummer) => expect(isKbo(nummer)).toBe(true),
  );
  it.each(['123.456.789', '2123.456.789', '0123.456.78', 'abc', ''])('weigert %s', (nummer) =>
    expect(isKbo(nummer)).toBe(false),
  );
  it('controleert het modulo-97-controlegetal', () => {
    expect(isKbo('0123.456.749')).toBe(true);
    expect(isKbo('0123.456.748')).toBe(false);
  });
});

describe('youtubeId', () => {
  it.each([
    ['dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://youtu.be/dQw4w9WgXcQ?t=12', 'dQw4w9WgXcQ'],
    ['https://www.youtube.com/shorts/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
    ['https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ', 'dQw4w9WgXcQ'],
  ])('haalt de ID uit %s', (invoer, id) => expect(youtubeId(invoer)).toBe(id));
  it.each(['', 'https://vimeo.com/123', 'kort', 'https://www.youtube.com/watch?v=te-kort'])(
    'geeft null voor %s',
    (invoer) => expect(youtubeId(invoer)).toBeNull(),
  );
});

import { nlVerplicht, lengtePerTaal } from './validatie';

describe('nlVerplicht', () => {
  it('eist een Nederlandse waarde', () => {
    expect(nlVerplicht(undefined)).toBe('Vul de Nederlandse tekst in.');
    expect(nlVerplicht({ nl: '  ', en: 'x' })).toBe('Vul de Nederlandse tekst in.');
    expect(nlVerplicht({ nl: 'Tafel' })).toBe(true);
  });
  it('werkt ook voor slugs en rijke tekst', () => {
    expect(nlVerplicht({ nl: { current: 'tafel' } })).toBe(true);
    expect(nlVerplicht({ nl: { current: '' } })).toBe('Vul de Nederlandse tekst in.');
    expect(nlVerplicht({ nl: [{ _type: 'block' }] })).toBe(true);
    expect(nlVerplicht({ nl: [] })).toBe('Vul de Nederlandse tekst in.');
  });
});

describe('lengtePerTaal', () => {
  it('meldt per taal als de tekst te lang is', () => {
    expect(lengtePerTaal(5)({ nl: 'kort', en: 'veel te lang' })).toBe(
      'EN: 12 tekens, advies maximaal 5.',
    );
    expect(lengtePerTaal(5)({ nl: 'kort' })).toBe(true);
    expect(lengtePerTaal(5)(undefined)).toBe(true);
  });
});
