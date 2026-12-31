// Rekenwerk van de eigen kaart op de contactpagina (zie scripts/kaart/genereer-kaart.mjs).
// Alle maten zijn meters ten opzichte van het atelier; `schaal` is pixels per meter.
export type Vak = [x0: number, y0: number, x1: number, y1: number];
export type Laag =
  'groen' | 'bos' | 'water' | 'rivier' | 'gebouw' | 'straat' | 'hoofdweg' | 'snelweg' | 'grens';
export type Vorm = { c: number[]; n?: string };
export interface Kaartdata {
  bron: string;
  atelier: { straat: string; lat: number; lng: number };
  /** Tot waar er iets getekend is: grote wegen, straten en gebouwen. */
  vakken: Record<Niveau, Vak>;
  lagen: Partial<Record<Laag, Vorm[]>>;
  plaatsen: { n: string; t: 'city' | 'town' | 'village'; x: number; y: number }[];
}
export type Niveau = 'regio' | 'buurt' | 'straat';
export interface Zicht {
  x: number;
  y: number;
  schaal: number;
}
export interface Maat {
  b: number;
  h: number;
}

/** Het pand in OpenStreetMap; gelijk aan `atelier` in het kaartbestand (getest). */
export const KAART_PLEK = { straat: 'Kiezelweg 216', lat: 50.8631757, lng: 5.6245843 };

export const MAX_SCHAAL = 2;
export const START_SCHAAL = 0.45;

/** Straten vanaf een wijkbeeld, gebouwen pas als ze herkenbaar zijn. */
export const letOpNiveau = (schaal: number): Niveau =>
  schaal >= 0.7 ? 'straat' : schaal >= 0.15 ? 'buurt' : 'regio';

const klem = (n: number, laag: number, hoog: number) =>
  laag > hoog ? (laag + hoog) / 2 : Math.min(hoog, Math.max(laag, n));

/** Houdt het zicht binnen het gebied waarvoor er op dit niveau kaartgegevens zijn. */
export function begrens(z: Zicht, maat: Maat, vakken: Kaartdata['vakken']): Zicht {
  const [x0, y0, x1, y1] = vakken.regio;
  const kleinste = Math.max(maat.b / (x1 - x0), maat.h / (y1 - y0));
  const schaal = klem(z.schaal, kleinste, MAX_SCHAAL);
  const vak = vakken[letOpNiveau(schaal)];
  const [hb, hh] = [maat.b / 2 / schaal, maat.h / 2 / schaal];
  return {
    schaal,
    x: klem(z.x, vak[0] + hb, vak[2] - hb),
    y: klem(z.y, vak[1] + hh, vak[3] - hh),
  };
}

/** Zoomt met `factor` terwijl het punt `plek` (schermpixels) op zijn plaats blijft. */
export function zoomRond(z: Zicht, factor: number, plek: { x: number; y: number }, maat: Maat) {
  const schaal = z.schaal * factor;
  const [dx, dy] = [plek.x - maat.b / 2, plek.y - maat.h / 2];
  return {
    schaal,
    x: z.x + dx / z.schaal - dx / schaal,
    y: z.y + dy / z.schaal - dy / schaal,
  };
}

export const naarScherm = (x: number, y: number, z: Zicht, maat: Maat) => ({
  x: (x - z.x) * z.schaal + maat.b / 2,
  y: (y - z.y) * z.schaal + maat.h / 2,
});

/** Van opgeslagen verschillen naar absolute punten. */
export function punten(c: number[]): [number, number][] {
  const uit: [number, number][] = [];
  let [x, y] = [0, 0];
  for (let i = 0; i < c.length; i += 2) {
    x += c[i]!;
    y += c[i + 1]!;
    uit.push([x, y]);
  }
  return uit;
}
