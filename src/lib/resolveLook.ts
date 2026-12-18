import { LOOK_ASSETS, type LookAsset } from '../data/assetManifest.ts';
import type { GarmentId } from '../data/garments.ts';
import type { JewelleryId } from '../data/jewellery.ts';
import type { ModelId } from '../data/models.ts';

/** Exact lookup by modelId + garmentId + jewelleryId. Never approximates or falls back. */
export function resolveLook(modelId: ModelId, garmentId: GarmentId, jewelleryId: JewelleryId): LookAsset {
  const asset = LOOK_ASSETS.find(
    (a) => a.modelId === modelId && a.garmentId === garmentId && a.jewelleryId === jewelleryId,
  );
  if (!asset) throw new Error(`No look registered for ${modelId} + ${garmentId} + ${jewelleryId}`);
  return asset;
}
