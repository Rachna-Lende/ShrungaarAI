export type GarmentId = 'white' | 'green-lehenga' | 'red-saree' | 'kanjivaram-saree';

export interface GarmentInfo {
  id: GarmentId;
  name: string;
  note: string;
}

export const GARMENTS: readonly GarmentInfo[] = [
  { id: 'white', name: 'White Salwar Kameez', note: 'Reset' },
  { id: 'green-lehenga', name: 'Emerald Green Lehenga', note: 'Silk & gold zari' },
  { id: 'red-saree', name: 'Red Banarasi Saree', note: 'Uttar Pradesh' },
  { id: 'kanjivaram-saree', name: 'Kanjivaram Silk Saree', note: 'Tamil Nadu' },
];

export const DEFAULT_GARMENT_ID: GarmentId = 'white';
