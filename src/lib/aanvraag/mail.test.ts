import { describe, it, expect } from 'vitest';
import { base64, bestandsnaam, mailVoorAndy, verstuurViaResend } from './mail';
import { controleerTurnstile } from './turnstile';
import { Snelheidsbegrenzer } from './begrenzer';
import type { Aanvraag } from './validatie';

const aanvraag: Aanvraag = {
  soort: 'meubel',
  omschrijving: 'Een eiken eettafel.\nMet <b>massief</b> blad.',
  afmetingen: '220 × 100 cm',
  budget: '2500-5000',
  termijn: 'flexibel',
  plaats: 'Maastricht, Nederland',
  naam: 'Voor\r\nbeeld',
  email: 'dev@example.com',
  telefoon: undefined,
  bijlagen: [new File([new Uint8Array([1, 2, 3])], 'schets.jpg', { type: 'image/jpeg' })],
};

describe('mailVoorAndy', () => {
  it('onderwerp zonder regeleinden en met markering als niet geverifieerd', () => {
    const m = mailVoorAndy(aanvraag, { geverifieerd: false });
    expect(m.onderwerp).not.toMatch(/[\r\n]/);
    expect(m.onderwerp).toMatch(/^\[niet geverifieerd\] Nieuwe aanvraag: meubel/);
    expect(mailVoorAndy(aanvraag, { geverifieerd: true }).onderwerp).not.toContain(
      'niet geverifieerd',
    );
  });
  it('tekstmail met alle gegevens, zonder HTML-interpretatie', () => {
    const m = mailVoorAndy(aanvraag, { geverifieerd: true });
    expect(m.tekst).toContain('Plaats en land: Maastricht, Nederland');
    expect(m.tekst).toContain('Budget: 2500-5000');
    expect(m.tekst).toContain('E-mail: dev@example.com');
    expect(m.tekst).toContain('<b>massief</b>');
    expect(m.tekst).toContain('Bijlagen: schets.jpg');
  });
});

describe('verstuurViaResend', () => {
  it('stuurt naar Andy, met antwoordadres van de klant en bijlagen als base64', async () => {
    let verzoek: { url: string; init: RequestInit } | undefined;
    const fetcher = async (url: string, init: RequestInit) => {
      verzoek = { url, init };
      return new Response('{"id":"1"}', { status: 200 });
    };
    const ok = await verstuurViaResend(
      aanvraag,
      { apiSleutel: 'sleutel', ontvanger: 'andy@example.com' },
      { geverifieerd: true },
      fetcher,
    );
    expect(ok).toBe(true);
    expect(verzoek!.url).toBe('https://api.resend.com/emails');
    expect((verzoek!.init.headers as Record<string, string>).Authorization).toBe('Bearer sleutel');
    const body = JSON.parse(String(verzoek!.init.body));
    expect(body.to).toEqual(['andy@example.com']);
    expect(body.reply_to).toBe('dev@example.com');
    expect(body.attachments).toEqual([{ filename: 'schets.jpg', content: 'AQID' }]);
  });
  it('fout van de provider: niet verzonden', async () => {
    const ok = await verstuurViaResend(
      aanvraag,
      { apiSleutel: 'x', ontvanger: 'andy@example.com' },
      { geverifieerd: true },
      async () => new Response('fout', { status: 500 }),
    );
    expect(ok).toBe(false);
  });
  it('netwerkfout: niet verzonden (geen crash)', async () => {
    const ok = await verstuurViaResend(
      aanvraag,
      { apiSleutel: 'x', ontvanger: 'andy@example.com' },
      { geverifieerd: true },
      async () => {
        throw new Error('netwerk');
      },
    );
    expect(ok).toBe(false);
  });
});

describe('controleerTurnstile', () => {
  it('zonder token of zonder geheim: niet geverifieerd (maar niet geweigerd)', async () => {
    expect(
      await controleerTurnstile(undefined, 'geheim', undefined, async () => new Response()),
    ).toBe(false);
    expect(
      await controleerTurnstile('token', undefined, undefined, async () => new Response()),
    ).toBe(false);
  });
  it('geldig token: geverifieerd', async () => {
    const ok = await controleerTurnstile(
      'token',
      'geheim',
      '1.2.3.4',
      async (_u: string, init: RequestInit) => {
        const fd = init.body as FormData;
        expect(fd.get('secret')).toBe('geheim');
        expect(fd.get('remoteip')).toBe('1.2.3.4');
        return new Response('{"success":true}');
      },
    );
    expect(ok).toBe(true);
  });
  it('ongeldig token of netwerkfout: niet geverifieerd', async () => {
    expect(
      await controleerTurnstile('t', 'g', undefined, async () => new Response('{"success":false}')),
    ).toBe(false);
    expect(
      await controleerTurnstile('t', 'g', undefined, async () => {
        throw new Error('x');
      }),
    ).toBe(false);
  });
});

describe('Snelheidsbegrenzer', () => {
  it('hooguit 5 aanvragen per 10 minuten per adres', () => {
    const b = new Snelheidsbegrenzer(5, 600_000);
    for (let i = 0; i < 5; i++) expect(b.toegestaan('1.2.3.4', 1000 + i)).toBe(true);
    expect(b.toegestaan('1.2.3.4', 2000)).toBe(false);
    expect(b.toegestaan('5.6.7.8', 2000)).toBe(true);
    expect(b.toegestaan('1.2.3.4', 1000 + 600_001)).toBe(true);
  });
  it('zonder adres: niet begrenzen (liever een spamberichtje dan een gemiste klant)', () => {
    const b = new Snelheidsbegrenzer(1, 600_000);
    expect(b.toegestaan(undefined, 1)).toBe(true);
    expect(b.toegestaan(undefined, 2)).toBe(true);
  });
});

describe('bijlagenamen', () => {
  it('alleen de bestandsnaam, zonder pad of regeleinden', async () => {
    let body: { attachments: { filename: string }[] } | undefined;
    const naam = ['C:', 'map', '..', 'sch\nets.jpg'].join(String.fromCharCode(92));
    const met = {
      ...aanvraag,
      bijlagen: [new File([new Uint8Array(1)], naam, { type: 'image/jpeg' })],
    };
    await verstuurViaResend(
      met,
      { apiSleutel: 'x', ontvanger: 'a@example.com' },
      { geverifieerd: true },
      async (_u, init) => {
        body = JSON.parse(String(init.body));
        return new Response('{}');
      },
    );
    expect(body!.attachments[0]!.filename).toBe('sch ets.jpg');
  });
});

describe('base64 en bestandsnamen', () => {
  it('grote bestanden (meerdere stukken) gelijk aan de referentie', () => {
    const bytes = new Uint8Array(100_000).map((_, i) => (i * 31) % 256);
    expect(base64(bytes)).toBe(Buffer.from(bytes).toString('base64'));
  });
  it('lege of padloze naam: "bijlage"', () => {
    expect(bestandsnaam('map/')).toBe('bijlage');
    expect(bestandsnaam('')).toBe('bijlage');
  });
});

describe('Resend-fout wordt gelogd, zonder geheimen', () => {
  it('403: status en foutnaam in de log, geen sleutel of adres', async () => {
    const logs: string[] = [];
    const oud = console.error;
    console.error = (m: string) => logs.push(m);
    try {
      const ok = await verstuurViaResend(
        aanvraag,
        { apiSleutel: 'geheime-sleutel', ontvanger: 'andy@example.com' },
        { geverifieerd: true },
        async () =>
          new Response(JSON.stringify({ name: 'validation_error', message: 'andy@example.com' }), {
            status: 403,
          }),
      );
      expect(ok).toBe(false);
    } finally {
      console.error = oud;
    }
    expect(logs).toEqual(['Resend weigerde de mail: status 403, validation_error']);
    expect(logs.join(' ')).not.toMatch(/geheime-sleutel|andy@example\.com|dev@example\.com/);
  });
});
