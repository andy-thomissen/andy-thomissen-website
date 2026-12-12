// Kleurhulpmiddelen voor de design tokens: OKLCH omzetten naar sRGB en
// WCAG 2.x-contrast berekenen. Gebruikt door de tokentests (zie tests/unit).

export interface Oklch {
  l: number;
  c: number;
  h: number;
}

const OKLCH = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*\)$/i;

/** Leest `oklch(L C H)`; L als getal (0–1) of percentage. */
export function parseOklch(waarde: string): Oklch {
  const m = OKLCH.exec(waarde.trim());
  if (!m) throw new Error(`Geen geldige oklch()-kleur: ${waarde}`);
  const l = Number(m[1]) / (m[2] ? 100 : 1);
  return { l, c: Number(m[3]), h: Number(m[4]) };
}

/** OKLCH naar gamma-gecodeerde sRGB (0–1 per kanaal, geclipt). */
export function oklchNaarSrgb({ l, c, h }: Oklch): [number, number, number] {
  const rad = (h * Math.PI) / 180;
  const a = c * Math.cos(rad);
  const b = c * Math.sin(rad);
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const [L, M, S] = [l_ ** 3, m_ ** 3, s_ ** 3];
  const lineair = [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
  return lineair.map((v) => {
    const x = Math.min(1, Math.max(0, v));
    return x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
  }) as [number, number, number];
}

function luminantie(kleur: string): number {
  const [r, g, b] = oklchNaarSrgb(parseOklch(kleur)).map((v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2.x-contrastverhouding tussen twee oklch()-kleuren (1–21). */
export function contrast(a: string, b: string): number {
  const [hoog, laag] = [luminantie(a), luminantie(b)].sort((x, y) => y - x);
  return (hoog + 0.05) / (laag + 0.05);
}
