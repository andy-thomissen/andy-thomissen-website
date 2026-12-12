// Iconset van Atelier Thomissen: handgereedschap, houtverbindingen en meubels.
// Raster 24x24, lijn 1.5 (ingesteld in Icoon.astro), ronde uiteinden, geen vulling.
// Elk icoon is een lijst padden; cirkels zijn als boogpaden geschreven.

const cirkel = (cx: number, cy: number, r: number) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

export const ICONEN = {
  schaaf: [
    'M2.5 13.5h19v4h-19z',
    'M5.5 13.5V11a1.5 1.5 0 0 1 3 0v2.5',
    'M15 13.5c0-3.2 1.6-5.5 4.5-5.5v2.6c-1.3 0-2 1.1-2 2.9',
    'M10 13.5l2.6-7',
    'M11.4 9.6l2.3.9',
  ],
  beitel: ['M9.5 2.5h5v7.5h-5z', 'M10 10h4v2.2h-4z', 'M10.6 12.2v7.3l1.4 2 1.4-2v-7.3'],
  zaag: [
    'M2.5 12.5L14 7.5v8H2.5z',
    'M2.5 15.5l.9 1.2.9-1.2.9 1.2.9-1.2.9 1.2.9-1.2.9 1.2.9-1.2.9 1.2.9-1.2.9 1.2.9-1.2',
    'M14 7h4.5a3 3 0 0 1 3 3v4.5a3 3 0 0 1-3 3H14z',
    'M16.5 10.5h2.5v3.5h-2.5z',
  ],
  winkelhaak: ['M3.5 3.5h5v12h12v5h-17z', 'M8.5 15.5H11', cirkel(6, 6.5, 0.6), cirkel(6, 12, 0.6)],
  duimstok: [
    'M3 17L17 3l4 4L7 21z',
    'M6.5 13.5l1.5 1.5',
    'M9 11l2 2',
    'M11.5 8.5l1.5 1.5',
    'M14 6l2 2',
    'M16.5 3.5l1.5 1.5',
  ],
  lijmklem: [
    'M5 2.5v19',
    'M5 3.5h10.5v3',
    'M5 13.5h10.5',
    'M13.5 13.5V8.5',
    'M12 8.5h3',
    'M13.5 13.5v4',
    'M11 18.5h5',
  ],
  zwaluwstaart: ['M3 5h18v14H3z', 'M3 12h3l-1.2-4h5.4L9 12h6l-1.2-4h5.4L18 12h3'],
  'pen-en-gat': ['M15 3h5.5v18H15z', 'M17 10.5h2v3h-2z', 'M2.5 8.5h6.5v7H2.5z', 'M9 10.5h3.5v3H9'],
  houtnerf: [
    'M3 5h18v14H3z',
    'M3 9c4 0 5-2 9-2s5 2 9 2',
    'M3 12.5c3 0 4.5 1 7.5 1S16 11 21 11',
    'M3 16c2.5 0 3.5.5 6 .5',
    cirkel(14, 15.5, 1.6),
  ],
  schaafkrul: [
    'M3 17h9c4.5 0 6.5-3.5 5.5-6.8s-5.3-4-7.3-1.3c-1.7 2.2-.1 5.3 2.6 4.6 1.8-.4 2-2.8.2-3.2',
  ],
  hamer: [
    'M4 5h10v4H4z',
    'M14 5c2.6 0 4.6 1.4 5.5 3.5',
    'M14 9c1.6 0 2.8.5 3.6 1.4',
    'M7.5 9h2.5v12H7.5z',
  ],
  potlood: ['M4 20l1-4L16 5l3 3L8 19z', 'M5 16l3 3', 'M14 7l3 3'],
  boor: [
    'M12 2.5v5',
    'M10 7.5h4l-.5 3 .5 3-.5 3-1.5 4.5-1.5-4.5-.5-3 .5-3z',
    'M10.3 10.5l3.4-1.5',
    'M10.3 13.5l3.4-1.5',
    'M10.5 16.5l3-1.3',
  ],
  waterpas: ['M2 9h20v6H2z', 'M9 10.8h6v2.4H9z', cirkel(12, 12, 0.6), 'M5 9v6', 'M19 9v6'],
  schroef: [
    'M7.5 3.5h9l-3 3.5h-3z',
    'M10.5 7v10l1.5 3.5 1.5-3.5V7',
    'M10.5 9.5l3 1',
    'M10.5 12.5l3 1',
    'M10.5 15.5l3 1',
  ],
  passer: [cirkel(12, 4, 1.5), 'M11.4 5.4L6 21', 'M12.6 5.4L18 21', 'M8 15.5c2.5 1.2 5.5 1.2 8 0'],
  jaarringen: [cirkel(12, 12, 9), cirkel(12, 12, 5.5), cirkel(12, 12, 2), 'M12 3v4'],
  kast: ['M5 3h14v16H5z', 'M12 3v16', 'M10 10v2', 'M14 10v2', 'M6 19v2', 'M18 19v2'],
  tafel: ['M2.5 8h19v2.5h-19z', 'M4.5 10.5V20', 'M19.5 10.5V20', 'M4.5 13.5h15'],
  trap: ['M3 21v-4h4v-4h4V9h4V5h6v16z', 'M5 14L19.5 2.5'],
} as const satisfies Record<string, readonly string[]>;

export type IcoonNaam = keyof typeof ICONEN;
