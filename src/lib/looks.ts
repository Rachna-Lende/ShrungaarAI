import { DEFAULT_GARMENT_ID, GARMENTS, type GarmentId } from '../data/garments.ts';
import { jewelleryById, type JewelleryId } from '../data/jewellery.ts';
import { MODELS, type ModelId } from '../data/models.ts';
import { toggle } from './studioState.ts';

export interface Look {
  modelId: ModelId;
  garmentId: GarmentId;
  worn: readonly JewelleryId[];
}

export interface SavedLook extends Look {
  id: string;
  name: string;
}

export const isModel = (v: unknown): v is ModelId => MODELS.some((m) => m.id === v);
export const isGarment = (v: unknown): v is GarmentId => GARMENTS.some((g) => g.id === v);

/** Drops unknown or repeated pieces and applies the per-category limits. */
export const cleanWorn = (v: unknown): readonly JewelleryId[] =>
  Array.isArray(v)
    ? [...new Set(v)].reduce<readonly JewelleryId[]>((worn, id) => (typeof id === 'string' && jewelleryById(id) ? toggle(worn, id) : worn), [])
    : [];

/** Short text used in share links. It holds only catalogue ids. */
export const encodeLook = (l: Look) => [l.modelId, l.garmentId, ...l.worn].join('_');

export function decodeLook(code: string | null | undefined): Look | null {
  const [modelId, garmentId = DEFAULT_GARMENT_ID, ...worn] = (code ?? '').split('_');
  return isModel(modelId) && isGarment(garmentId) ? { modelId, garmentId, worn: cleanWorn(worn) } : null;
}

/** Reads saved looks from storage, skipping anything that is no longer valid. */
export function parseSaved(raw: unknown): SavedLook[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((s) =>
    s && typeof s.id === 'string' && typeof s.name === 'string' && isModel(s.modelId) && isGarment(s.garmentId)
      ? [{ id: s.id, name: s.name.slice(0, 60), modelId: s.modelId, garmentId: s.garmentId, worn: cleanWorn(s.worn) }]
      : [],
  );
}
