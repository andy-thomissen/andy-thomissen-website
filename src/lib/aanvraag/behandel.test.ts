import { describe, it, expect } from 'vitest';
import { behandelAanvraag } from './behandel';

const NU = 1_800_000_000_000;

function post(extra: Record<string, string> = {}, headers: Record<string, string> = {}) {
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
  return new Request('https://voorbeeld.test/aanvraag/', { method: 'POST', body: fd, headers });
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

import { Snelheidsbegrenzer } from './begrenzer';

describe('behandelAanvraag met mailconfiguratie (#31)', () => {
  const env = {
    RESEND_API_KEY: 'sleutel',
    AANVRAAG_ONTVANGER: 'andy@example.com',
    TURNSTILE_SECRET: 'geheim',
  };
  const verzonden: { url: string; body: unknown }[] = [];
  const fetcher = async (url: string, init: RequestInit) => {
    if (url.includes('turnstile')) {
      const fd = init.body as FormData;
      return new Response(JSON.stringify({ success: fd.get('response') === 'goed' }));
    }
    verzonden.push({ url, body: JSON.parse(String(init.body)) });
    return new Response('{"id":"1"}');
  };
  const deps = () => ({ fetcher, begrenzer: new Snelheidsbegrenzer(5, 600_000) });

  it('geldig en verstuurd: doorsturen naar de bedankpagina', async () => {
    verzonden.length = 0;
    const r = await behandelAanvraag(
      post({ 'cf-turnstile-response': 'goed' }),
      'nl',
      env,
      NU,
      deps(),
    );
    expect(r).toMatchObject({ status: 303, redirect: '/aanvraag/bedankt/', actief: true });
    expect(verzonden).toHaveLength(1);
    expect((verzonden[0]!.body as { subject: string }).subject).not.toContain('niet geverifieerd');
  });
  it('zonder Turnstile-token: toch versturen, gemarkeerd als niet geverifieerd', async () => {
    verzonden.length = 0;
    const r = await behandelAanvraag(post(), 'nl', env, NU, deps());
    expect(r.status).toBe(303);
    expect((verzonden[0]!.body as { subject: string }).subject).toContain('[niet geverifieerd]');
  });
  it('verdacht (te oude starttijd): versturen, gemarkeerd als niet geverifieerd', async () => {
    verzonden.length = 0;
    const r = await behandelAanvraag(
      post({ t: String(NU - 3 * 86_400_000), 'cf-turnstile-response': 'goed' }),
      'nl',
      env,
      NU,
      deps(),
    );
    expect(r.status).toBe(303);
    expect((verzonden[0]!.body as { subject: string }).subject).toContain('[niet geverifieerd]');
  });
  it('provider faalt: 422, niet doen alsof het gelukt is', async () => {
    const r = await behandelAanvraag(post(), 'nl', env, NU, {
      fetcher: async () => new Response('fout', { status: 500 }),
      begrenzer: new Snelheidsbegrenzer(5, 600_000),
    });
    expect(r).toMatchObject({ status: 422, nietVerzonden: true });
  });
  it('te veel aanvragen van hetzelfde adres: 429', async () => {
    const begrenzer = new Snelheidsbegrenzer(1, 600_000);
    const metIp = () => post({}, { 'cf-connecting-ip': '1.2.3.4' });
    expect((await behandelAanvraag(metIp(), 'nl', env, NU, { fetcher, begrenzer })).status).toBe(
      303,
    );
    const tweede = await behandelAanvraag(metIp(), 'nl', env, NU, { fetcher, begrenzer });
    expect(tweede).toMatchObject({ status: 429, teVeel: true });
  });

  it('ongeldig Turnstile-token: toch versturen, gemarkeerd', async () => {
    verzonden.length = 0;
    const r = await behandelAanvraag(
      post({ 'cf-turnstile-response': 'fout' }),
      'nl',
      env,
      NU,
      deps(),
    );
    expect(r.status).toBe(303);
    expect((verzonden[0]!.body as { subject: string }).subject).toContain('[niet geverifieerd]');
  });
  it('spam: geen mail en de begrenzer telt niet mee', async () => {
    verzonden.length = 0;
    const begrenzer = new Snelheidsbegrenzer(1, 600_000);
    const ip = { 'cf-connecting-ip': '9.9.9.9' };
    await behandelAanvraag(post({ hp: 'spam' }, ip), 'nl', env, NU, { fetcher, begrenzer });
    expect(verzonden).toHaveLength(0);
    expect(
      (await behandelAanvraag(post({}, ip), 'nl', env, NU, { fetcher, begrenzer })).status,
    ).toBe(303);
  });
  it('widget alleen met site key én geheim', async () => {
    const get = new Request('https://voorbeeld.test/aanvraag/');
    expect(
      (await behandelAanvraag(get, 'nl', { TURNSTILE_SITE_KEY: 'k' }, NU)).turnstileSiteKey,
    ).toBeUndefined();
    expect(
      (await behandelAanvraag(get, 'nl', { TURNSTILE_SITE_KEY: 'k', TURNSTILE_SECRET: 's' }, NU))
        .turnstileSiteKey,
    ).toBe('k');
  });
});

describe('bevestiging aan de aanvrager na verificatie van het domein (#40)', () => {
  const basisEnv = {
    RESEND_API_KEY: 'sleutel',
    AANVRAAG_ONTVANGER: 'andy@example.com',
    TURNSTILE_SECRET: 'geheim',
  };
  const AFZENDER = 'Atelier Thomissen <aanvraag@example.com>';
  const maak = (antwoordAndy = 200) => {
    const mails: {
      from: string;
      to: string[];
      subject: string;
      text: string;
      reply_to?: string;
    }[] = [];
    const fetcher = async (url: string, init: RequestInit) => {
      if (url.includes('turnstile')) {
        const fd = init.body as FormData;
        return new Response(JSON.stringify({ success: fd.get('response') === 'goed' }));
      }
      const body = JSON.parse(String(init.body));
      mails.push(body);
      const aanAndy = body.to[0] === 'andy@example.com';
      return new Response('{"id":"1"}', { status: aanAndy ? antwoordAndy : 200 });
    };
    return { mails, deps: { fetcher, begrenzer: new Snelheidsbegrenzer(5, 600_000) } };
  };

  it('zonder afzender: alleen de mail aan Andy, vanaf het testadres van Resend', async () => {
    const { mails, deps } = maak();
    await behandelAanvraag(post({ 'cf-turnstile-response': 'goed' }), 'nl', basisEnv, NU, deps);
    expect(mails).toHaveLength(1);
    expect(mails[0]!.from).toContain('onboarding@resend.dev');
  });
  it('met afzender en geverifieerd: mail aan Andy vanaf het eigen domein, plus bevestiging', async () => {
    const { mails, deps } = maak();
    const env = { ...basisEnv, AANVRAAG_AFZENDER: AFZENDER };
    const r = await behandelAanvraag(
      post({ 'cf-turnstile-response': 'goed' }),
      'nl',
      env,
      NU,
      deps,
    );
    expect(r.status).toBe(303);
    expect(mails).toHaveLength(2);
    expect(mails[0]!.from).toBe(AFZENDER);
    expect(mails[1]).toMatchObject({ from: AFZENDER, to: ['dev@example.com'] });
    expect(mails[1]!.subject).toContain('aanvraag');
    // Geen enkele ingevulde tekst herhalen, ook de naam niet: anders kan iemand via het
    // formulier een eigen boodschap naar een vreemd adres laten sturen.
    expect(mails[1]!.text).not.toContain('Voorbeeldnaam');
    expect(mails[1]!.text).not.toContain('eettafel');
  });
  it('bevestiging in de taal van het formulier', async () => {
    const { mails, deps } = maak();
    const env = { ...basisEnv, AANVRAAG_AFZENDER: AFZENDER };
    await behandelAanvraag(post({ 'cf-turnstile-response': 'goed' }), 'en', env, NU, deps);
    expect(mails[1]!.subject).toMatch(/request/i);
  });
  it('niet geverifieerd of verdacht: geen bevestiging (geen relais naar vreemde adressen)', async () => {
    const env = { ...basisEnv, AANVRAAG_AFZENDER: AFZENDER };
    const gevallen: Record<string, string>[] = [
      {},
      { 'cf-turnstile-response': 'fout' },
      { 'cf-turnstile-response': 'goed', t: String(NU - 3 * 86_400_000) },
    ];
    for (const extra of gevallen) {
      const { mails, deps } = maak();
      expect((await behandelAanvraag(post(extra), 'nl', env, NU, deps)).status).toBe(303);
      expect(mails).toHaveLength(1);
    }
  });
  it('mail aan Andy mislukt: geen bevestiging, en 422', async () => {
    const { mails, deps } = maak(500);
    const env = { ...basisEnv, AANVRAAG_AFZENDER: AFZENDER };
    const r = await behandelAanvraag(
      post({ 'cf-turnstile-response': 'goed' }),
      'nl',
      env,
      NU,
      deps,
    );
    expect(r.status).toBe(422);
    expect(mails).toHaveLength(1);
  });
  it('bevestiging mislukt: de aanvraag is toch gelukt', async () => {
    const mails: unknown[] = [];
    const fetcher = async (url: string, init: RequestInit) => {
      if (url.includes('turnstile')) return new Response('{"success":true}');
      const body = JSON.parse(String(init.body));
      mails.push(body);
      return new Response('{}', { status: body.to[0] === 'andy@example.com' ? 200 : 500 });
    };
    const env = { ...basisEnv, AANVRAAG_AFZENDER: AFZENDER };
    const r = await behandelAanvraag(post({ 'cf-turnstile-response': 'goed' }), 'nl', env, NU, {
      fetcher,
      begrenzer: new Snelheidsbegrenzer(5, 600_000),
    });
    expect(r.status).toBe(303);
    expect(mails).toHaveLength(2);
  });
  it('een ongeldige afzender wordt genegeerd', async () => {
    const { mails, deps } = maak();
    const env = { ...basisEnv, AANVRAAG_AFZENDER: 'geen adres\r\nBcc: x@y.z' };
    await behandelAanvraag(post({ 'cf-turnstile-response': 'goed' }), 'nl', env, NU, deps);
    expect(mails).toHaveLength(1);
    expect(mails[0]!.from).toContain('onboarding@resend.dev');
  });
  it('een naam met een link komt niet in de bevestiging', async () => {
    const { mails, deps } = maak();
    const env = { ...basisEnv, AANVRAAG_AFZENDER: AFZENDER };
    await behandelAanvraag(
      post({ 'cf-turnstile-response': 'goed', naam: 'Bezoek http://evil.example nu' }),
      'nl',
      env,
      NU,
      deps,
    );
    expect(mails[1]!.text).not.toContain('evil.example');
  });
  it('een kaal adres als afzender werkt ook', async () => {
    const { mails, deps } = maak();
    const env = { ...basisEnv, AANVRAAG_AFZENDER: 'aanvraag@example.com' };
    await behandelAanvraag(post({ 'cf-turnstile-response': 'goed' }), 'nl', env, NU, deps);
    expect(mails.map((m) => m.from)).toEqual(['aanvraag@example.com', 'aanvraag@example.com']);
  });
});
