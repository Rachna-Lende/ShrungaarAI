export type JewelleryId = 'none' | 'kundan-choker' | 'emerald-rani-haar';

export interface JewelleryInfo {
  id: JewelleryId;
  name: string;
  note: string;
}

export const JEWELLERY: readonly JewelleryInfo[] = [
  { id: 'none', name: 'No Jewellery', note: 'Reset' },
  { id: 'kundan-choker', name: 'Gold Kundan Choker', note: 'Polki & pearls' },
  { id: 'emerald-rani-haar', name: 'Emerald Rani Haar', note: 'Gold & emerald' },
];

export const DEFAULT_JEWELLERY_ID: JewelleryId = 'none';
