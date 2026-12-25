export type ModelId = 'model-a' | 'model-b' | 'model-c' | 'model-d' | 'model-e' | 'model-f' | 'model-g' | 'model-h' | 'model-i';

export interface ModelInfo {
  id: ModelId;
  name: string;
  descriptor: string;
}

export const MODELS: readonly ModelInfo[] = [
  { id: 'model-a', name: 'Aanya', descriptor: 'Fair · Curvy · 5′3″' },
  { id: 'model-b', name: 'Meera', descriptor: 'Deep brown · Slender · 5′6″' },
  { id: 'model-c', name: 'Tara', descriptor: 'Golden · Petite · 5′0″' },
  { id: 'model-d', name: 'Ishita', descriptor: 'Wheatish · Tall, athletic · 5′9″' },
  { id: 'model-e', name: 'Nandini', descriptor: 'Fair rosy · Mature · 5′5″' },
  { id: 'model-f', name: 'Kavya', descriptor: 'Medium brown · Plus-size · 5′4″' },
  { id: 'model-g', name: 'Devika', descriptor: 'Deep dark brown · Tall · 5′8″' },
  { id: 'model-h', name: 'Sharmila', descriptor: 'Medium brown · Curvy · 5′2″' },
  { id: 'model-i', name: 'Pavani', descriptor: 'Dusky brown · Petite · 5′1″' },
];

export const DEFAULT_MODEL_ID: ModelId = 'model-a';
