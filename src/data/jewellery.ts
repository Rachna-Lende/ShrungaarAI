export type JewelleryId = 'none' | 'kundan-choker' | 'emerald-rani-haar' | 'temple-haram' | 'palakka-mala' | 'thushi' | 'rajasthani-aad' | 'bengali-chik' | 'assamese-jonbiri';

export interface JewelleryInfo {
  id: JewelleryId;
  name: string;
  note: string;
}

export const JEWELLERY: readonly JewelleryInfo[] = [
  { id: 'none', name: 'No Jewellery', note: 'Reset' },
  { id: 'kundan-choker', name: 'Gold Kundan Choker', note: 'Polki & pearls' },
  { id: 'emerald-rani-haar', name: 'Emerald Rani Haar', note: 'Gold & emerald' },
  { id: 'temple-haram', name: 'Temple Haram', note: 'South Indian gold' },
  { id: 'palakka-mala', name: 'Palakka Mala', note: 'Kerala gold & ruby' },
  { id: 'thushi', name: 'Thushi', note: 'Maharashtra gold beads' },
  { id: 'rajasthani-aad', name: 'Rajasthani Aad', note: 'Gold & kundan' },
  { id: 'bengali-chik', name: 'Bengali Chik', note: 'Gold choker' },
  { id: 'assamese-jonbiri', name: 'Assamese Jonbiri', note: 'Gold crescents' },
];

export const DEFAULT_JEWELLERY_ID: JewelleryId = 'none';
