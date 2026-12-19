export type ModelId = 'model-a' | 'model-b' | 'model-c' | 'model-d' | 'model-e' | 'model-f';

export interface ModelInfo {
  id: ModelId;
  name: string;
  descriptor: string;
}

export const MODELS: readonly ModelInfo[] = [
  { id: 'model-a', name: 'Model A', descriptor: 'Fair · Curvy · 5′3″' },
  { id: 'model-b', name: 'Model B', descriptor: 'Deep brown · Slender · 5′6″' },
  { id: 'model-c', name: 'Model C', descriptor: 'Golden · Petite · 5′0″' },
  { id: 'model-d', name: 'Model D', descriptor: 'Wheatish · Tall, athletic · 5′9″' },
  { id: 'model-e', name: 'Model E', descriptor: 'Fair rosy · Mature · 5′5″' },
  { id: 'model-f', name: 'Model F', descriptor: 'Medium brown · Plus-size · 5′4″' },
];

export const DEFAULT_MODEL_ID: ModelId = 'model-a';
