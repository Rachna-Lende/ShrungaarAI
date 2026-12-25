import { ANCHORS } from '../data/anchors.ts';
import { lookPath } from '../data/assetManifest.ts';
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
  /** photo: the bare photograph. generated: a cached AI combination. preview: artwork layered on a photograph. */
  source: 'photo' | 'generated' | 'preview';
  image: string;
  layers: Layer[];
}

/** Same model, outfit and pieces always give the same id, whatever order they were chosen in. */
export const combinationId = (m: ModelId, g: GarmentId, worn: readonly JewelleryId[]) =>
  `${m}__${g}__${worn.length ? [...worn].sort().join('+') : 'none'}`;

const ORDER = ['kamarband', 'long-necklace', 'short-necklace'];

/**
 * Shows exactly the chosen pieces and nothing else: an approved AI image of that set if one exists,
 * otherwise each piece's own artwork on the bare photograph.
 */
export function composeLook(m: ModelId, g: GarmentId, worn: readonly JewelleryId[]): ComposedLook {
  const id = combinationId(m, g, worn);
  const bare = lookPath(m, g, 'none');
  if (!worn.length) return { id, source: 'photo', image: bare, layers: [] };
  if (COMBOS[id]) return { id, source: 'generated', image: COMBOS[id], layers: [] };

  const layers: Layer[] = [];
  const rank = (w: JewelleryId) => ORDER.indexOf(jewelleryById(w)!.category);
  let onLeftWrist = 0;
  let onRightWrist = 0;
  let longNecklaces = 0;
  for (const w of [...worn].sort((a, b) => rank(a) - rank(b))) {
    const item = jewelleryById(w)!;
    // A second long necklace hangs lower so it does not cover the first.
    const grow = item.category === 'long-necklace' ? 1 + 0.3 * longNecklaces++ : 1;
    item.placements.forEach((p, i) => {
      const anchor = ANCHORS[m];
      const [x, y] = anchor.points[p.at];
      // Pieces sharing a wrist sit one above another up the forearm.
      const stack = p.at === 'wristLeft' ? onLeftWrist++ : p.at === 'wristRight' ? onRightWrist++ : -1;
      layers.push({
        key: `${w}-${i}`, jewelleryId: w, art: item.art,
        left: x * 100, top: y * 100, width: p.width * grow * anchor.face * 100,
        originY: stack < 0 ? p.originY : 0.5 + stack * 0.9, mirror: p.mirror,
      });
    });
  }
  // The longest necklace goes underneath the shorter ones.
  const isLong = (l: Layer) => jewelleryById(l.jewelleryId)!.category === 'long-necklace';
  const long = layers.filter(isLong).reverse();
  let next = 0;
  return { id, source: 'preview', image: bare, layers: layers.map((l) => (isLong(l) ? long[next++] : l)) };
}
