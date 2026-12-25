import { ANCHORS } from '../data/anchors.ts';
import { hasLook, lookPath } from '../data/assetManifest.ts';
import { COMBOS } from '../data/combos.ts';
import type { GarmentId } from '../data/garments.ts';
import { jewelleryById, type JewelleryId } from '../data/jewellery.ts';
import type { ModelId } from '../data/models.ts';

export interface Layer {
  key: string;
  jewelleryId: JewelleryId;
  art: string;
  /** Percentages of the photograph. */
  left: number;
  top: number;
  width: number;
  originY: number;
  mirror: boolean;
}

export interface ComposedLook {
  id: string;
  /** photo: an exact photograph. generated: a cached AI combination. preview: artwork layered on a photograph. */
  source: 'photo' | 'generated' | 'preview';
  image: string;
  layers: Layer[];
  /** Selected pieces that this outfit covers, so they cannot be seen. */
  hidden: JewelleryId[];
}

/** Same model, outfit and pieces always give the same id, whatever order they were chosen in. */
export const combinationId = (m: ModelId, g: GarmentId, worn: readonly JewelleryId[]) =>
  `${m}__${g}__${worn.length ? [...worn].sort().join('+') : 'none'}`;

/** Floor-length skirts cover the ankles. */
const COVERS_ANKLES: readonly GarmentId[] = ['green-lehenga', 'gujarati-ghagra'];

const ORDER = ['kamarband', 'long-necklace', 'short-necklace'];

export function composeLook(m: ModelId, g: GarmentId, worn: readonly JewelleryId[]): ComposedLook {
  const id = combinationId(m, g, worn);
  const none = { id, layers: [], hidden: [] };
  // 1. An exact photograph.
  if (!worn.length) return { ...none, source: 'photo', image: lookPath(m, g, 'none') };
  if (worn.length === 1 && hasLook(m, g, worn[0])) return { ...none, source: 'photo', image: lookPath(m, g, worn[0]) };
  // 2. A previously generated, approved combination.
  if (COMBOS[id]) return { ...none, source: 'generated', image: COMBOS[id] };
  // 3. Layer artwork over the best photograph: one that already shows a chosen necklace, long ones first.
  const photographed = worn
    .filter((w) => hasLook(m, g, w))
    .sort((a, b) => Number(jewelleryById(b)!.category === 'long-necklace') - Number(jewelleryById(a)!.category === 'long-necklace'))[0];
  const hidden: JewelleryId[] = [];
  const layers: Layer[] = [];
  const rank = (w: JewelleryId) => ORDER.indexOf(jewelleryById(w)!.category);
  for (const w of [...worn].sort((a, b) => rank(a) - rank(b))) {
    if (w === photographed) continue;
    const item = jewelleryById(w)!;
    if (item.category === 'anklet' && COVERS_ANKLES.includes(g)) {
      hidden.push(w);
      continue;
    }
    item.placements.forEach((p, i) => {
      const anchor = ANCHORS[m];
      const [x, y] = anchor.points[p.at];
      layers.push({
        key: `${w}-${i}`, jewelleryId: w, art: item.art,
        left: x * 100, top: y * 100, width: p.width * anchor.face * 100, originY: p.originY, mirror: !!p.mirror,
      });
    });
  }
  return { id, source: 'preview', image: lookPath(m, g, photographed ?? 'none'), layers, hidden };
}
