import { GARMENTS, type GarmentId } from './garments.ts';
import { JEWELLERY, type JewelleryId } from './jewellery.ts';
import { LOOK_KEYS } from './lookKeys.ts';
import { MODELS, type ModelId } from './models.ts';

export interface LookAsset {
  modelId: ModelId;
  garmentId: GarmentId;
  jewelleryId: JewelleryId;
  path: string;
  verified: boolean;
}

export interface JewelleryProduct {
  jewelleryId: Exclude<JewelleryId, 'none'>;
  path: string;
  verified: boolean;
}

// Only looks whose photograph exists on disk are listed (generated into lookKeys.ts).
export const LOOK_ASSETS: readonly LookAsset[] = LOOK_KEYS.map((key) => {
  const [modelId, garmentId, jewelleryId] = key.split('|') as [ModelId, GarmentId, JewelleryId];
  return { modelId, garmentId, jewelleryId, path: `/assets/looks/${modelId}/${modelId}-${garmentId}-${jewelleryId}.webp`, verified: true };
});

const KEY_SET = new Set(LOOK_KEYS);
export const hasLook = (m: ModelId, g: GarmentId, j: JewelleryId) => KEY_SET.has(`${m}|${g}|${j}`);
export const garmentsFor = (m: ModelId) => GARMENTS.filter((g) => hasLook(m, g.id, 'none'));
export const jewelleryFor = (m: ModelId, g: GarmentId) => JEWELLERY.filter((j) => hasLook(m, g, j.id));
export const modelsWithBase = () => MODELS.filter((m) => hasLook(m.id, 'white', 'none'));

export const JEWELLERY_PRODUCTS: readonly JewelleryProduct[] = JEWELLERY.filter(
  (j): j is typeof j & { id: Exclude<JewelleryId, 'none'> } => j.id !== 'none',
).map((j) => ({ jewelleryId: j.id, path: `/assets/jewellery/${j.id}.png`, verified: true }));
