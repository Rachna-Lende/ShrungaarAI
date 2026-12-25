import { GARMENTS, type GarmentId } from './garments.ts';
import { LOOK_KEYS } from './lookKeys.ts';
import { MODELS, type ModelId } from './models.ts';

export interface LookAsset {
  modelId: ModelId;
  garmentId: GarmentId;
  /** 'none' or the single necklace photographed on this look */
  jewelleryId: string;
  path: string;
}

export const lookPath = (m: ModelId, g: GarmentId, j: string) => `/assets/looks/${m}/${m}-${g}-${j}.webp`;

// Only looks whose photograph exists on disk are listed (generated into lookKeys.ts).
export const LOOK_ASSETS: readonly LookAsset[] = LOOK_KEYS.map((key) => {
  const [modelId, garmentId, jewelleryId] = key.split('|') as [ModelId, GarmentId, string];
  return { modelId, garmentId, jewelleryId, path: lookPath(modelId, garmentId, jewelleryId) };
});

const KEY_SET = new Set(LOOK_KEYS);
export const hasLook = (m: ModelId, g: GarmentId, j: string) => KEY_SET.has(`${m}|${g}|${j}`);
export const garmentsFor = (m: ModelId) => GARMENTS.filter((g) => hasLook(m, g.id, 'none'));
export const modelsWithBase = () => MODELS.filter((m) => hasLook(m.id, 'white', 'none'));
