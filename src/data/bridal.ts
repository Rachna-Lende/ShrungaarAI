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
const green = ['green-glass-bangles-left', 'green-glass-bangles-right'];

export const BRIDAL_LOOKS: readonly BridalLook[] = [
  { id: 'maharashtrian', name: 'Maharashtrian bride', region: 'Maharashtra', garmentId: 'nauvari-saree', worn: ['mundavalya', 'thushi', 'kolhapuri-saaj', 'nath', 'jhumka', ...green, 'vaaki', 'jasmine-gajra'], missing: '' },
  { id: 'gujarati', name: 'Gujarati bride', region: 'Gujarat', garmentId: 'gujarati-panetar', worn: ['kundan-choker', 'matha-patti', 'nath', 'jhumka', ...bangles, 'gold-kamarband'], missing: 'Gharchola odhni' },
  { id: 'rajasthani', name: 'Rajasthani bride', region: 'Rajasthan', garmentId: 'rajasthani-poshak', worn: ['rajasthani-aad', 'borla', 'hathphool', 'nath', 'jhumka', ...bangles, 'gold-bajuband', 'gold-kamarband'], missing: '' },
  { id: 'north-indian', name: 'Banarasi bride', region: 'Uttar Pradesh', garmentId: 'red-saree', worn: ['kundan-choker', 'emerald-rani-haar', 'maang-tikka', 'nath', 'jhumka', ...glass, 'payal'], missing: 'Bridal dupatta' },
  { id: 'punjabi', name: 'Punjabi bride', region: 'Punjab', garmentId: 'punjabi-phulkari', worn: ['kundan-choker', 'emerald-rani-haar', 'maang-tikka', 'nath', 'chandbali', 'chooda-left', 'chooda-right', 'kalire'], missing: '' },
  { id: 'bengali', name: 'Bengali bride', region: 'West Bengal', garmentId: 'red-saree', worn: ['bengali-chik', 'sitahar', 'mukut', 'nath', 'jhumka', 'shankha-pola-left', 'shankha-pola-right'], missing: 'Chandan designs, Bengali drape' },
  { id: 'tamil', name: 'Tamil bride', region: 'Tamil Nadu', garmentId: 'kanjivaram-saree', worn: ['temple-haram', 'nethi-chutti', 'jhumka', 'jasmine-gajra', ...bangles, 'gold-bajuband', 'vaddanam'], missing: 'Jadanagam' },
  { id: 'kerala', name: 'Malayali bride', region: 'Kerala', garmentId: 'kerala-kasavu', worn: ['palakka-mala', 'jhumka', 'jasmine-gajra', ...bangles], missing: 'Manga mala, mullamottu mala' },
  { id: 'assamese', name: 'Assamese bride', region: 'Assam', garmentId: 'assamese-mekhela', worn: ['assamese-jonbiri', 'jhumka', ...bangles], missing: 'Gamkharu, dholbiri, Muga silk weave' },
  { id: 'christian', name: 'Christian bride', region: 'India', garmentId: 'christian-saree', worn: ['jhumka', ...bangles], missing: 'Pearl jewellery, tiara, bouquet' },
  { id: 'muslim', name: 'Muslim bride', region: 'India', garmentId: 'muslim-gharara', worn: ['kundan-choker', 'emerald-rani-haar', 'maang-tikka', 'nath', 'jhumka', ...glass], missing: 'Jhoomar (passa may be added), regional variations' },
  { id: 'sikh', name: 'Sikh bride', region: 'Punjab', garmentId: 'sikh-suit', worn: ['kundan-choker', 'maang-tikka', 'nath', 'jhumka', 'chooda-left', 'chooda-right', 'kalire'], missing: 'Family and regional variations' },
  { id: 'odia', name: 'Odia bride', region: 'Odisha', garmentId: 'sambalpuri-saree', worn: ['kundan-choker', 'maang-tikka', 'nath', 'jhumka', ...bangles], missing: 'Odia bridal jewellery, mukuta' },
  { id: 'kannada', name: 'Kannadiga bride', region: 'Karnataka', garmentId: 'ilkal-saree', worn: ['kundan-choker', 'temple-haram', 'maang-tikka', 'nath', 'jhumka', ...bangles], missing: 'Kasuti embroidery detail, regional jewellery' },
  { id: 'telangana', name: 'Telangana bride', region: 'Telangana', garmentId: 'pochampally-saree', worn: ['kundan-choker', 'temple-haram', 'maang-tikka', 'nath', 'jhumka', ...bangles], missing: 'Regional jewellery and drape' },
  { id: 'goan', name: 'Goan bride', region: 'Goa', garmentId: 'saddo-saree', worn: ['jhumka', 'kundan-choker', ...bangles], missing: 'Cordao wedding necklace, chuddo glass bangles' },
  { id: 'kashmiri', name: 'Kashmiri bride', region: 'Jammu and Kashmir', garmentId: 'tilla-pheran', worn: ['kundan-choker', 'maang-tikka', 'jhumka', ...bangles], missing: 'Dejhoor, traditional headgear; community variations' },
  { id: 'andhra', name: 'Andhra bride', region: 'Andhra Pradesh', garmentId: 'dharmavaram-saree', worn: ['kundan-choker', 'temple-haram', 'maang-tikka', 'nath', 'jhumka', ...bangles], missing: 'Regional jewellery and drape' },
  { id: 'meitei', name: 'Meitei bride', region: 'Manipur', garmentId: 'potloi', worn: ['kundan-choker', 'temple-haram', 'maang-tikka', 'jhumka', ...bangles], missing: 'Meitei headdress and traditional jewellery' },
  { id: 'gaddi', name: 'Gaddi-inspired bride', region: 'Himachal Pradesh', garmentId: 'luanchari', worn: ['kundan-choker', 'maang-tikka', 'nath', 'jhumka', ...bangles], missing: 'Gaddi silver jewellery' },
  { id: 'fusion', name: 'Contemporary lehenga', region: 'Fusion', garmentId: 'green-lehenga', worn: ['emerald-rani-haar', 'maang-tikka', 'jhumka', 'kundan-bracelet'], missing: '' },
];
