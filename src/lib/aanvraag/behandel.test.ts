import { describe, it, expect } from 'vitest';
import { behandelAanvraag } from './behandel';

const NU = 1_800_000_000_000;

function post(extra: Record<string, string> = {}) {
  const fd = new FormData();
  const velden = {
    soort: 'meubel',
    omschrijving: 'Een eiken eettafel voor acht personen, met een massief blad.',
    plaats: 'Lanaken',
    naam: 'Voorbeeldnaam',
    email: 'dev@example.com',
    toestemming: 'ja',
    t: String(NU - 60_000),
    hp: '',
    ...extra,
  };
  for (const [k, v] of Object.entries(velden)) fd.set(k, v);
  return new Request('https://voorbeeld.test/aanvraag/', { method: 'POST', body: fd });
}

describe('behandelAanvraag', () => {
  it('GET: formulier tonen, inactief zonder mailconfiguratie', async () => {
    const r = await behandelAanvraag(new Request('https://voorbeeld.test/aanvraag/'), 'nl', {}, NU);
    expect(r).toMatchObject({ status: 200, actief: false, nietVerzonden: false });
  });
  it('fouten: 422 met resultaat', async () => {
    const r = await behandelAanvraag(post({ email: 'fout' }), 'nl', {}, NU);
    expect(r.status).toBe(422);
    expect(r.resultaat?.fouten.email).toBe('ongeldig');
  });
  it('spam: doorsturen naar de bedankpagina in de juiste taal', async () => {
    const r = await behandelAanvraag(post({ hp: 'spam' }), 'en', {}, NU);
    expect(r).toMatchObject({ status: 303, redirect: '/en/request/thanks/' });
  });
  it('geldig maar niet actief: niet doen alsof het verstuurd is', async () => {
    const r = await behandelAanvraag(post(), 'nl', {}, NU);
    expect(r).toMatchObject({ status: 422, nietVerzonden: true, actief: false });
    expect(r.redirect).toBeUndefined();
  });

  it('te grote body: 413 zonder te parsen', async () => {
    const r = await behandelAanvraag(
      new Request('https://voorbeeld.test/aanvraag/', {
        method: 'POST',
        headers: { 'content-length': String(50 * 1024 * 1024) },
        body: 'x',
      }),
      'nl',
      {},
      NU,
    );
    expect(r.status).toBe(413);
  });
  it('kapotte body: 400 in plaats van een crash', async () => {
    const r = await behandelAanvraag(
      new Request('https://voorbeeld.test/aanvraag/', {
        method: 'POST',
        headers: { 'content-type': 'multipart/form-data; boundary=x' },
        body: 'geen formulier',
      }),
      'nl',
      {},
      NU,
    );
    expect(r.status).toBe(400);
  });
});
