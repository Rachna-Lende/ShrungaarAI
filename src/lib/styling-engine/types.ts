export type ModelId = 'model_a' | 'model_b';
export type GarmentId = 'white_salwar' | 'emerald_lehenga' | 'red_banarasi_saree';
export type JewelleryId = 'none' | 'kundan_choker' | 'emerald_rani_haar';

export interface ModelStyle {
  garmentId: GarmentId;
  jewelleryId: JewelleryId;
}

export interface StudioState {
  activeModel: ModelId;
  modelA: ModelStyle;
  modelB: ModelStyle;
  history: Array<{ modelId: ModelId; prev: ModelStyle }>;
}

export interface AssetPaths {
  modelImage: string;
  jewelleryImage: string | null;
}

/** Resolve the correct image paths for a model + outfit + jewellery combination */
export function resolveAssets(modelId: ModelId, style: ModelStyle): AssetPaths {
  const modelDir = modelId === 'model_a' ? 'model-a' : 'model-b';
  const garmentFile: Record<GarmentId, string> = {
    white_salwar: 'white-salwar.webp',
    emerald_lehenga: 'emerald-lehenga.webp',
    red_banarasi_saree: 'red-saree.webp',
  };
  const jewelleryFile: Partial<Record<JewelleryId, string>> = {
    kundan_choker: 'kundan-choker.png',
    emerald_rani_haar: 'emerald-rani-haar.png',
  };

  return {
    modelImage: `/assets/models/${modelDir}/${garmentFile[style.garmentId]}`,
    jewelleryImage:
      style.jewelleryId !== 'none'
        ? `/assets/jewellery/${modelDir}/${jewelleryFile[style.jewelleryId]!}`
        : null,
  };
}

export const DEFAULT_STYLE: ModelStyle = {
  garmentId: 'white_salwar',
  jewelleryId: 'none',
};

export const INITIAL_STATE: StudioState = {
  activeModel: 'model_a',
  modelA: { ...DEFAULT_STYLE },
  modelB: { ...DEFAULT_STYLE },
  history: [],
};
