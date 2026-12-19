import { GARMENTS, type GarmentId } from './garments.ts';
import { JEWELLERY, type JewelleryId } from './jewellery.ts';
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

// One complete photograph per model + garment + jewellery. A model/garment/necklace is only
// listed in its data file once every one of its looks exists (enforced by tests/assets.test.ts).
export const LOOK_ASSETS: readonly LookAsset[] = MODELS.flatMap((m) =>
  GARMENTS.flatMap((g) =>
    JEWELLERY.map((j) => ({
      modelId: m.id,
      garmentId: g.id,
      jewelleryId: j.id,
      path: `/assets/looks/${m.id}/${m.id}-${g.id}-${j.id}.webp`,
      verified: true,
    })),
  ),
);

export const JEWELLERY_PRODUCTS: readonly JewelleryProduct[] = JEWELLERY.filter(
  (j): j is typeof j & { id: Exclude<JewelleryId, 'none'> } => j.id !== 'none',
).map((j) => ({ jewelleryId: j.id, path: `/assets/jewellery/${j.id}.png`, verified: true }));
