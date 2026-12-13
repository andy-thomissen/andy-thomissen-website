import { describe, it, expect } from 'vitest';
import { valideerAanvraag, LIMIETEN } from './validatie';

const NU = 1_800_000_000_000;

function formulier(waarden: Record<string, string> = {}, bestanden: File[] = []) {
  const fd = new FormData();
  const basis = {
    soort: 'meubel',
    omschrijving: 'Een eiken eettafel voor acht personen, met een massief blad.',
    plaats: 'Maastricht, Nederland',
    naam: 'Voorbeeldnaam',
    email: 'dev@example.com',
    toestemming: 'ja',
    t: String(NU - 60_000),
    hp: '',
    ...waarden,
  };
  for (const [k, v] of Object.entries(basis)) fd.set(k, v);
  for (const b of bestanden) fd.append('bijlagen', b);
  return fd;
}

const bestand = (naam: string, grootte: number, type = 'image/jpeg') =>
  new File([new Uint8Array(grootte)], naam, { type });

describe('valideerAanvraag', () => {
  it('een volledige aanvraag is geldig', () => {
    const r = valideerAanvraag(formulier(), NU);
    expect(r.fouten).toEqual({});
    expect(r.aanvraag).toMatchObject({
      soort: 'meubel',
      naam: 'Voorbeeldnaam',
      email: 'dev@example.com',
    });
  });

  it('verplichte velden', () => {
    const r = valideerAanvraag(
      formulier({ soort: '', omschrijving: '', plaats: '', naam: '', email: '', toestemming: '' }),
      NU,
    );
    expect(Object.keys(r.fouten).sort()).toEqual([
      'email',
      'naam',
      'omschrijving',
      'plaats',
      'soort',
      'toestemming',
    ]);
    expect(r.aanvraag).toBeUndefined();
  });

  it('ongeldig e-mailadres en onbekende keuzes', () => {
    const r = valideerAanvraag(
      formulier({ email: 'geen-adres', soort: 'raket', budget: 'miljoen', termijn: 'gisteren' }),
      NU,
    );
    expect(Object.keys(r.fouten).sort()).toEqual(['budget', 'email', 'soort', 'termijn']);
  });

  it('te korte omschrijving en te lange velden', () => {
    expect(valideerAanvraag(formulier({ omschrijving: 'kort' }), NU).fouten.omschrijving).toBe(
      'te-kort',
    );
    expect(
      valideerAanvraag(formulier({ afmetingen: 'x'.repeat(LIMIETEN.kort + 1) }), NU).fouten
        .afmetingen,
    ).toBe('te-lang');
  });

  it('witruimte wordt bijgeknipt, waarden blijven bewaard voor opnieuw tonen', () => {
    const r = valideerAanvraag(formulier({ naam: '  An  ', email: 'fout' }), NU);
    expect(r.waarden.naam).toBe('An');
    expect(r.waarden.email).toBe('fout');
  });

  it('bijlagen: aantal, grootte en type begrensd', () => {
    const goed = [bestand('a.jpg', 1000), bestand('b.pdf', 1000, 'application/pdf')];
    expect(valideerAanvraag(formulier({}, goed), NU).aanvraag?.bijlagen).toHaveLength(2);
    const teVeel = Array.from({ length: LIMIETEN.bijlagen + 1 }, (_, i) => bestand(`${i}.jpg`, 10));
    expect(valideerAanvraag(formulier({}, teVeel), NU).fouten.bijlagen).toBe('te-veel');
    expect(
      valideerAanvraag(formulier({}, [bestand('groot.jpg', LIMIETEN.bijlageBytes + 1)]), NU).fouten
        .bijlagen,
    ).toBe('te-groot');
    expect(
      valideerAanvraag(formulier({}, [bestand('x.exe', 10, 'application/x-msdownload')]), NU).fouten
        .bijlagen,
    ).toBe('type');
  });

  it('een leeg bestandsveld (zonder JavaScript verstuurd) telt niet als bijlage', () => {
    expect(
      valideerAanvraag(formulier({}, [new File([], '', { type: 'application/octet-stream' })]), NU)
        .aanvraag?.bijlagen,
    ).toEqual([]);
  });

  it('honeypot ingevuld of te snel verstuurd: spam, maar wel een "geldig" resultaat voor de bot', () => {
    expect(valideerAanvraag(formulier({ hp: 'http://spam.example' }), NU).spam).toBe(true);
    expect(valideerAanvraag(formulier({ t: String(NU - 1000) }), NU).spam).toBe(true);
    // Een ongeldige of te oude tijd is geen spam (bijv. een tab die een dag openstond):
    // wel verwerken, maar als verdacht markeren.
    expect(valideerAanvraag(formulier({ t: 'onzin' }), NU).spam).toBe(false);
    expect(valideerAanvraag(formulier({ t: 'onzin' }), NU).verdacht).toBe(true);
    expect(valideerAanvraag(formulier({ t: String(NU - 2 * 86_400_000) }), NU).verdacht).toBe(true);
    expect(valideerAanvraag(formulier({ t: String(NU - 3000) }), NU).spam).toBe(false);
    expect(valideerAanvraag(formulier(), NU).spam).toBe(false);
  });

  it('e-mail met komma, puntkomma of spatie is ongeldig (geen extra ontvangers)', () => {
    for (const email of ['a@b.be,c@d.be', 'a@b.be;c@d.be', 'a b@c.be']) {
      expect(valideerAanvraag(formulier({ email }), NU).fouten.email).toBe('ongeldig');
    }
  });
  it('HEIC zonder MIME-type (Windows) wordt op extensie herkend', () => {
    const heic = new File([new Uint8Array(10)], 'foto.HEIC', { type: '' });
    expect(valideerAanvraag(formulier({}, [heic]), NU).aanvraag?.bijlagen).toHaveLength(1);
  });
  it('toestemming blijft bewaard om opnieuw te tonen', () => {
    expect(valideerAanvraag(formulier({ email: 'fout' }), NU).waarden.toestemming).toBe('ja');
  });
});
