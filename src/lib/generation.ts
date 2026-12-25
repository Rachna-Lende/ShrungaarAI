import { GARMENTS, type GarmentId } from '../data/garments.ts';
import { jewelleryById, type JewelleryId } from '../data/jewellery.ts';
import type { ModelId } from '../data/models.ts';
import { combinationId } from './composeLook.ts';
import { hasLook } from '../data/assetManifest.ts';

export interface Job {
  id: string;
  modelId: ModelId;
  garmentId: GarmentId;
  worn: JewelleryId[];
}

/** Rough planning figure for one 1024x1536 image edit. Check current OpenAI pricing before a large batch. */
export const ESTIMATED_USD_PER_IMAGE = 0.25;

export function buildPrompt(garmentId: GarmentId, worn: readonly JewelleryId[]): string {
  const garment = GARMENTS.find((g) => g.id === garmentId)!;
  const pieces = worn.map((id) => {
    const j = jewelleryById(id)!;
    return `${j.name} (${j.note.toLowerCase()})`;
  });
  return [
    `Edit this photograph. Keep the exact same woman: same face and identity, skin tone, body proportions, height, hairstyle, expression, standing pose, camera angle, lighting, beige studio background and her ${garment.name}.`,
    `Add all of these jewellery pieces together, and nothing else: ${pieces.join('; ')}.`,
    'Every listed piece must be clearly visible, correctly placed with natural scale, layering and shadows. Nothing floating, duplicated, cutting into the body or covering the face.',
    'Full body from head to toe, photorealistic, 2:3 portrait.',
  ].join(' ');
}

/** One job per model and outfit for the chosen set; exact photographs are not jobs. */
export function planJobs(models: ModelId[], garments: GarmentId[], worn: JewelleryId[]): Job[] {
  if (!worn.length) return [];
  return models.flatMap((modelId) =>
    garments
      .filter((g) => hasLook(modelId, g, 'none') && !(worn.length === 1 && hasLook(modelId, g, worn[0])))
      .map((garmentId) => ({ id: combinationId(modelId, garmentId, worn), modelId, garmentId, worn })),
  );
}
