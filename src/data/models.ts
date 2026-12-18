export type ModelId = 'model-a' | 'model-b';

export interface ModelInfo {
  id: ModelId;
  name: string;
  descriptor: string;
}

export const MODELS: readonly ModelInfo[] = [
  { id: 'model-a', name: 'Model A', descriptor: 'Fair · Curvy · 5′3″' },
  { id: 'model-b', name: 'Model B', descriptor: 'Deep brown · Slender · 5′6″' },
];

export const DEFAULT_MODEL_ID: ModelId = 'model-a';
