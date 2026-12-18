import type { GarmentId } from './garments';
import type { JewelleryId } from './jewellery';
import type { ModelId } from './models';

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

const look = (modelId: ModelId, garmentId: GarmentId, jewelleryId: JewelleryId, verified = false): LookAsset => ({
  modelId,
  garmentId,
  jewelleryId,
  path: `/assets/looks/${modelId}/${modelId}-${garmentId === 'white' ? 'white' : garmentId}-${jewelleryId}.webp`,
  verified,
});

// ── LOOKS: exactly 18 complete photographs, one per model + garment + jewellery ──
export const LOOK_ASSETS: readonly LookAsset[] = [
  look('model-a', 'white', 'none', true),
  look('model-a', 'white', 'kundan-choker', true),
  look('model-a', 'white', 'emerald-rani-haar', true),
  look('model-a', 'green-lehenga', 'none', true),
  look('model-a', 'green-lehenga', 'kundan-choker', true),
  look('model-a', 'green-lehenga', 'emerald-rani-haar', true),
  look('model-a', 'red-saree', 'none', true),
  look('model-a', 'red-saree', 'kundan-choker', true),
  look('model-a', 'red-saree', 'emerald-rani-haar', true),
  look('model-b', 'white', 'none', true),
  look('model-b', 'white', 'kundan-choker', true),
  look('model-b', 'white', 'emerald-rani-haar', true),
  look('model-b', 'green-lehenga', 'none', true),
  look('model-b', 'green-lehenga', 'kundan-choker', true),
  look('model-b', 'green-lehenga', 'emerald-rani-haar', true),
  look('model-b', 'red-saree', 'none', true),
  look('model-b', 'red-saree', 'kundan-choker', true),
  look('model-b', 'red-saree', 'emerald-rani-haar', true),
];

// ── JEWELLERY PRODUCT PHOTOGRAPHS (catalogue cards) ──
export const JEWELLERY_PRODUCTS: readonly JewelleryProduct[] = [
  { jewelleryId: 'kundan-choker', path: '/assets/jewellery/kundan-choker.png', verified: true },
  { jewelleryId: 'emerald-rani-haar', path: '/assets/jewellery/emerald-rani-haar.png', verified: true },
];
