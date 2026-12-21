export type GarmentId =
  | 'white'
  | 'green-lehenga'
  | 'red-saree'
  | 'kanjivaram-saree'
  | 'assamese-mekhela'
  | 'bengali-saree'
  | 'nauvari-saree'
  | 'kerala-kasavu'
  | 'gujarati-ghagra';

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
  { id: 'assamese-mekhela', name: 'Mekhela Chador', note: 'Assam' },
  { id: 'bengali-saree', name: 'Red-Border Tant Saree', note: 'West Bengal' },
  { id: 'nauvari-saree', name: 'Nauvari Saree', note: 'Maharashtra' },
  { id: 'kerala-kasavu', name: 'Kasavu Set-Mundu', note: 'Kerala' },
  { id: 'gujarati-ghagra', name: 'Bandhani Ghagra Choli', note: 'Gujarat & Rajasthan' },
];

export const DEFAULT_GARMENT_ID: GarmentId = 'white';
