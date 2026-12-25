import type { GarmentId } from './garments.ts';

export interface BridalLook {
  id: string;
  name: string;
  region: string;
  garmentId: GarmentId;
  worn: readonly string[];
  /** Customary pieces the catalogue does not have yet, so no one mistakes a starting look for a complete one. */
  missing: string;
}

const bangles = ['gold-bangles-left', 'gold-bangles-right'];
const glass = ['glass-bangles-left', 'glass-bangles-right'];

export const BRIDAL_LOOKS: readonly BridalLook[] = [
  { id: 'maharashtrian', name: 'Maharashtrian bride', region: 'Maharashtra', garmentId: 'nauvari-saree', worn: ['thushi', 'nath', 'jhumka', ...glass, 'jasmine-gajra'], missing: 'Mundavalya, Kolhapuri saaj, green glass bangles' },
  { id: 'gujarati', name: 'Gujarati bride', region: 'Gujarat', garmentId: 'gujarati-ghagra', worn: ['kundan-choker', 'matha-patti', 'nath', 'jhumka', ...bangles, 'gold-kamarband'], missing: 'Panetar and Gharchola sarees' },
  { id: 'rajasthani', name: 'Rajasthani bride', region: 'Rajasthan', garmentId: 'gujarati-ghagra', worn: ['rajasthani-aad', 'maang-tikka', 'nath', 'jhumka', ...bangles, 'gold-bajuband', 'gold-kamarband'], missing: 'Poshak, borla, hathphool' },
  { id: 'north-indian', name: 'Banarasi bride', region: 'Uttar Pradesh', garmentId: 'red-saree', worn: ['kundan-choker', 'emerald-rani-haar', 'maang-tikka', 'nath', 'jhumka', ...glass, 'payal'], missing: 'Bridal dupatta' },
  { id: 'bengali', name: 'Bengali bride', region: 'West Bengal', garmentId: 'red-saree', worn: ['bengali-chik', 'maang-tikka', 'nath', 'jhumka', ...glass], missing: 'Mukut, shankha and pola, chandan designs, Bengali drape' },
  { id: 'tamil', name: 'Tamil bride', region: 'Tamil Nadu', garmentId: 'kanjivaram-saree', worn: ['temple-haram', 'jhumka', 'jasmine-gajra', ...bangles, 'gold-bajuband', 'gold-kamarband'], missing: 'Nethi chutti, jadanagam' },
  { id: 'kerala', name: 'Malayali bride', region: 'Kerala', garmentId: 'kerala-kasavu', worn: ['palakka-mala', 'jhumka', 'jasmine-gajra', ...bangles], missing: 'Manga mala, mullamottu mala' },
  { id: 'assamese', name: 'Assamese bride', region: 'Assam', garmentId: 'assamese-mekhela', worn: ['assamese-jonbiri', 'jhumka', ...bangles], missing: 'Gamkharu, dholbiri, Muga silk weave' },
  { id: 'fusion', name: 'Contemporary lehenga', region: 'Fusion', garmentId: 'green-lehenga', worn: ['emerald-rani-haar', 'maang-tikka', 'jhumka', 'kundan-bracelet'], missing: '' },
];
