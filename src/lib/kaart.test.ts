import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  MAX_SCHAAL,
  KAART_PLEK,
  begrens,
  letOpNiveau,
  naarScherm,
  punten,
  zoomRond,
  type Kaartdata,
  type Zicht,
} from './kaart';
import { VOORBEELD } from './content/voorbeeld-inhoud';

const data = JSON.parse(
  readFileSync(new URL('../../public/kaart/veldwezelt.json', import.meta.url), 'utf-8'),
) as Kaartdata;
const maat = { b: 400, h: 300 };
const start: Zicht = { x: 0, y: 0, schaal: 0.4 };

describe('kaart: zicht', () => {
  it('zoomen houdt het punt onder de vinger op zijn plek', () => {
    const plek = { x: 300, y: 80 };
    const na = zoomRond(start, 2, plek, maat);
    expect(na.schaal).toBeCloseTo(0.8);
    const wereld = {
      x: start.x + (plek.x - maat.b / 2) / start.schaal,
      y: start.y + (plek.y - maat.h / 2) / start.schaal,
    };
    const scherm = naarScherm(wereld.x, wereld.y, na, maat);
    expect(scherm.x).toBeCloseTo(plek.x);
    expect(scherm.y).toBeCloseTo(plek.y);
  });
  it('nooit verder uitgezoomd dan de regio, nooit verder in dan het maximum', () => {
    const { regio } = data.vakken;
    const uit = begrens({ x: 0, y: 0, schaal: 0.0001 }, maat, data.vakken);
    expect((regio[2] - regio[0]) * uit.schaal).toBeGreaterThanOrEqual(maat.b - 0.01);
    expect((regio[3] - regio[1]) * uit.schaal).toBeGreaterThanOrEqual(maat.h - 0.01);
    expect(begrens({ x: 0, y: 0, schaal: 99 }, maat, data.vakken).schaal).toBe(MAX_SCHAAL);
  });
  it('schuiven stopt aan de rand van wat er op dat niveau getekend is', () => {
    const ver = begrens({ x: 1e6, y: -1e6, schaal: 1 }, maat, data.vakken);
    const vak = data.vakken[letOpNiveau(1)];
    expect(ver.x + maat.b / 2 / ver.schaal).toBeLessThanOrEqual(vak[2] + 0.01);
    expect(ver.y - maat.h / 2 / ver.schaal).toBeGreaterThanOrEqual(vak[1] - 0.01);
  });
});

describe('kaart: gegevens', () => {
  it('hoort bij het adres op de site', () => {
    expect(data.atelier).toEqual(KAART_PLEK);
    expect(data.atelier.straat).toBe(VOORBEELD.instellingen.adres!.straat);
  });
  it('noemt de bron en bevat straten, gebouwen en plaatsnamen', () => {
    expect(data.bron).toMatch(/OpenStreetMap/);
    expect(data.lagen.straat!.length).toBeGreaterThan(100);
    expect(data.lagen.gebouw!.length).toBeGreaterThan(100);
    expect(data.plaatsen.map((p) => p.n)).toEqual(
      expect.arrayContaining(['Maastricht', 'Lanaken', 'Veldwezelt']),
    );
  });
  it('verschillen worden weer absolute punten', () => {
    expect(punten([10, 20, 5, -5, 1, 1])).toEqual([
      [10, 20],
      [15, 15],
      [16, 16],
    ]);
  });
});
