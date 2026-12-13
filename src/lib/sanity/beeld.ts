// Responsive beelden uit de Sanity-CDN: srcset, focuspunt (hotspot), crop en LQIP.
// Formaat via auto=format: de CDN levert AVIF of WebP als de browser dat aankan
// (een expliciete AVIF-parameter bestaat in de Sanity-beeld-API niet).
import { createImageUrlBuilder } from '@sanity/image-url';
import { SANITY } from './config';

const bouwer = createImageUrlBuilder({ projectId: SANITY.projectId, dataset: SANITY.dataset });

export const BREEDTES = [320, 480, 640, 800, 1024, 1280, 1600, 2048];
const MAX = BREEDTES.at(-1)!;
/** Een standaardbreedte vlak onder het origineel (binnen 10%) voegt niets toe. */
const MARGE = 0.9;
const LQIP = /^data:image\/[a-z.+-]+;base64,[A-Za-z0-9+/=]+$/;
/** Breedte van de `src` voor browsers zonder srcset. */
const STANDAARD_BREEDTE = 800;

type Of<T> = T | null | undefined;
type Hotspot = { x?: number; y?: number; width?: number; height?: number };
type Crop = { left?: number; right?: number; top?: number; bottom?: number };

/** De vorm van het afbeeldingsfragment uit queries.ts (velden die het beeld nodig heeft). */
export interface BeeldInvoer {
  asset: Of<{
    _id: string;
    metadata: Of<{ lqip?: Of<string>; dimensions?: Of<{ width: number; height: number }> }>;
  }>;
  hotspot?: Of<Hotspot>;
  crop?: Of<Crop>;
}

export interface BeeldBronnen {
  src: string;
  srcset: string;
  breedte: number;
  hoogte: number;
  positie: string;
  lqip?: string;
}

/** Srcset-breedtes: nooit breder dan het origineel en hooguit 2048. */
export function breedtesVoor(origineel: number): number[] {
  const max = Math.max(1, Math.min(Math.floor(origineel), MAX));
  return [...BREEDTES.filter((b) => b < max * MARGE), max];
}

const beperk = (waarde: number) => Math.min(1, Math.max(0, waarde));
const procent = (waarde: number) => `${Math.round(beperk(waarde) * 100)}%`;

/**
 * CSS object-position op het focuspunt, relatief aan de crop. Een benadering: een
 * percentage legt het punt op dezelfde relatieve plek in het kader, niet in het midden.
 * Met een vaste verhouding snijdt de CDN zelf al bij rond het focuspunt.
 */
export function objectPositie(hotspot: Of<Hotspot>, crop: Of<Crop>): string {
  if (hotspot?.x === undefined || hotspot.y === undefined) return '50% 50%';
  const l = crop?.left ?? 0;
  const r = crop?.right ?? 0;
  const t = crop?.top ?? 0;
  const o = crop?.bottom ?? 0;
  const x = (hotspot.x - l) / (1 - l - r || 1);
  const y = (hotspot.y - t) / (1 - t - o || 1);
  return `${procent(x)} ${procent(y)}`;
}

/**
 * Alles wat de beeldcomponent nodig heeft, of null als er geen bruikbaar beeld is
 * (bijvoorbeeld een verwijderde foto). Met `verhouding` (breedte / hoogte) snijdt de
 * CDN bij rond het focuspunt.
 */
export function beeldBronnen(
  beeld: Of<BeeldInvoer>,
  opties: { verhouding?: number } = {},
): BeeldBronnen | null {
  const asset = beeld?.asset;
  const afmetingen = asset?.metadata?.dimensions;
  if (!beeld || !asset?._id || !afmetingen?.width || !afmetingen.height) return null;

  const crop = beeld.crop;
  const zichtbaarB = afmetingen.width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0));
  const zichtbaarH = afmetingen.height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0));
  const verhouding = opties.verhouding && opties.verhouding > 0 ? opties.verhouding : undefined;

  const maxBreedte = verhouding ? Math.min(zichtbaarB, zichtbaarH * verhouding) : zichtbaarB;
  const breedtes = breedtesVoor(maxBreedte);
  const breedte = breedtes.at(-1)!;
  const hoogte = Math.round(breedte / (verhouding ?? zichtbaarB / zichtbaarH));

  const bron = {
    asset: { _ref: asset._id },
    ...(beeld.hotspot ? { hotspot: beeld.hotspot } : {}),
    ...(crop ? { crop } : {}),
  };
  const url = (b: number) => {
    let u = bouwer.image(bron).width(b).auto('format');
    if (verhouding) u = u.height(Math.round(b / verhouding)).fit('crop');
    return u.url();
  };

  const standaard = breedtes.findLast((b) => b <= STANDAARD_BREEDTE) ?? breedtes[0]!;
  return {
    src: url(standaard),
    srcset: breedtes.map((b) => `${url(b)} ${b}w`).join(', '),
    breedte,
    hoogte,
    positie: objectPositie(beeld.hotspot, crop),
    ...(asset.metadata?.lqip && LQIP.test(asset.metadata.lqip)
      ? { lqip: asset.metadata.lqip }
      : {}),
  };
}

/** De URL van de grootste bron in de srcset (voor de lightbox of een link naar het beeld). */
export function grootsteBron(bronnen: BeeldBronnen): string {
  const laatste = bronnen.srcset
    .split(/\s+\d+w(?:,\s*|$)/)
    .filter(Boolean)
    .at(-1);
  return laatste ?? bronnen.src;
}
