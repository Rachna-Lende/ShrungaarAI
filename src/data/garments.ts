export type GarmentId =
  | 'white'
  | 'green-lehenga'
  | 'red-saree'
  | 'kanjivaram-saree'
  | 'assamese-mekhela'
  | 'bengali-saree'
  | 'nauvari-saree'
  | 'kerala-kasavu'
  | 'gujarati-ghagra'
  | 'gujarati-panetar'
  | 'rajasthani-poshak'
  | 'punjabi-phulkari'
  | 'christian-saree'
  | 'muslim-gharara'
  | 'sikh-suit'
  | 'sambalpuri-saree'
  | 'ilkal-saree'
  | 'pochampally-saree'
  | 'saddo-saree'
  | 'tilla-pheran'
  | 'dharmavaram-saree'
  | 'potloi'
  | 'luanchari';

export type GarmentType = 'Salwar suit' | 'Saree' | 'Lehenga' | 'Mekhela chador' | 'Set-mundu' | 'Gharara';

export interface GarmentInfo {
  id: GarmentId;
  name: string;
  note: string;
  type: GarmentType;
  region: string;
  fabric: string;
  colours: readonly string[];
  /** Extra words people may search for, including Hindi transliterations. */
  keywords: string;
}

export const GARMENTS: readonly GarmentInfo[] = [
  { id: 'white', name: 'White Salwar Kameez', note: 'Base look', type: 'Salwar suit', region: 'All India', fabric: 'Cotton', colours: ['White'], keywords: 'safed suti kurta' },
  { id: 'green-lehenga', name: 'Emerald Green Lehenga', note: 'Silk & gold zari', type: 'Lehenga', region: 'All India', fabric: 'Silk', colours: ['Green', 'Gold'], keywords: 'hara ghagra zari' },
  { id: 'red-saree', name: 'Red Banarasi Saree', note: 'Uttar Pradesh', type: 'Saree', region: 'Uttar Pradesh', fabric: 'Silk', colours: ['Red', 'Gold'], keywords: 'lal banarsi sari bridal' },
  { id: 'kanjivaram-saree', name: 'Kanjivaram Silk Saree', note: 'Tamil Nadu', type: 'Saree', region: 'Tamil Nadu', fabric: 'Silk', colours: ['Pink', 'Gold'], keywords: 'kanchipuram pattu sari' },
  { id: 'assamese-mekhela', name: 'Mekhela Chador', note: 'Assam', type: 'Mekhela chador', region: 'Assam', fabric: 'Silk', colours: ['Cream', 'Red', 'Green'], keywords: 'assamese wedding dress' },
  { id: 'bengali-saree', name: 'Bengali Tant Saree', note: 'West Bengal', type: 'Saree', region: 'West Bengal', fabric: 'Cotton', colours: ['Maroon', 'Green'], keywords: 'bangla tant sari' },
  { id: 'nauvari-saree', name: 'Nauvari Saree', note: 'Maharashtra', type: 'Saree', region: 'Maharashtra', fabric: 'Silk', colours: ['Green', 'Orange'], keywords: 'maharashtrian kashta sari paithani border' },
  { id: 'kerala-kasavu', name: 'Kasavu Set-Mundu', note: 'Kerala', type: 'Set-mundu', region: 'Kerala', fabric: 'Cotton', colours: ['White', 'Gold'], keywords: 'malayali onam' },
  { id: 'gujarati-ghagra', name: 'Bandhani Ghagra Choli', note: 'Gujarat & Rajasthan', type: 'Lehenga', region: 'Gujarat & Rajasthan', fabric: 'Cotton', colours: ['Orange', 'Blue'], keywords: 'bandhej chaniya choli navratri mirror work' },
  { id: 'gujarati-panetar', name: 'Panetar Bridal Saree', note: 'Gujarat', type: 'Saree', region: 'Gujarat', fabric: 'Silk', colours: ['White', 'Red'], keywords: 'panetar gujarati wedding dulhan bandhani seedha pallu sari' },
  { id: 'rajasthani-poshak', name: 'Rajputi Bridal Poshak', note: 'Rajasthan', type: 'Lehenga', region: 'Rajasthan', fabric: 'Silk', colours: ['Red', 'Gold'], keywords: 'poshak rajputi rajasthani wedding dulhan gota patti odhni bandhani' },
  { id: 'punjabi-phulkari', name: 'Phulkari Bridal Lehenga', note: 'Punjab', type: 'Lehenga', region: 'Punjab', fabric: 'Silk', colours: ['Green', 'Red'], keywords: 'phulkari punjabi wedding dulhan dupatta chunni embroidery jutti juttis footwear' },
  { id: 'christian-saree', name: 'Christian Bridal Saree & Veil', note: 'Indian Christian wedding', type: 'Saree', region: 'All India', fabric: 'Silk', colours: ['White', 'Gold'], keywords: 'christian church wedding ivory veil lace white saree dulhan goa kerala' },
  { id: 'muslim-gharara', name: 'Bridal Gharara', note: 'Muslim bridal tradition', type: 'Gharara', region: 'All India', fabric: 'Silk', colours: ['Maroon', 'Red', 'Gold'], keywords: 'muslim nikah dulhan gharara zardozi dupatta awadhi hyderabadi' },
  { id: 'sikh-suit', name: 'Anand Karaj Bridal Suit', note: 'Sikh wedding', type: 'Salwar suit', region: 'Punjab', fabric: 'Silk', colours: ['Red', 'Gold'], keywords: 'sikh anand karaj gurdwara punjabi dulhan salwar kameez suit dupatta zardozi' },
  { id: 'sambalpuri-saree', name: 'Sambalpuri Bridal Saree', note: 'Odisha', type: 'Saree', region: 'Odisha', fabric: 'Silk', colours: ['Red', 'Cream'], keywords: 'sambalpuri odia odisha ikat bandha wedding dulhan sari shankha chakra phula' },
  { id: 'ilkal-saree', name: 'Ilkal Bridal Saree', note: 'Karnataka', type: 'Saree', region: 'Karnataka', fabric: 'Silk', colours: ['Green', 'Red'], keywords: 'ilkal ilkal seere karnataka kannada wedding dulhan sari tope teni bagalkot' },
  { id: 'pochampally-saree', name: 'Pochampally Bridal Saree', note: 'Telangana', type: 'Saree', region: 'Telangana', fabric: 'Silk', colours: ['Gold', 'Red'], keywords: 'pochampally pochampalli ikat telangana telugu wedding dulhan sari' },
  { id: 'saddo-saree', name: 'Goan Bridal Saddo Saree', note: 'Goa', type: 'Saree', region: 'Goa', fabric: 'Silk', colours: ['Red', 'Gold'], keywords: 'saddo goa goan catholic konkani wedding red dulhan sari' },
  { id: 'tilla-pheran', name: 'Kashmiri Bridal Pheran', note: 'Jammu and Kashmir', type: 'Salwar suit', region: 'Jammu and Kashmir', fabric: 'Velvet', colours: ['Maroon', 'Gold'], keywords: 'pheran phiran tilla kashmiri kashmir wedding dulhan' },
  { id: 'dharmavaram-saree', name: 'Dharmavaram Silk Saree', note: 'Andhra Pradesh', type: 'Saree', region: 'Andhra Pradesh', fabric: 'Silk', colours: ['Purple', 'Gold'], keywords: 'dharmavaram pattu andhra telugu pelli wedding' },
  { id: 'potloi', name: 'Manipuri Potloi', note: 'Manipur', type: 'Lehenga', region: 'Manipur', fabric: 'Silk', colours: ['Red', 'Green', 'Gold'], keywords: 'potloi meitei manipuri luhongba wedding' },
  { id: 'luanchari', name: 'Gaddi Luanchari', note: 'Himachal Pradesh', type: 'Lehenga', region: 'Himachal Pradesh', fabric: 'Cotton', colours: ['Red', 'Black'], keywords: 'luanchari gaddi himachali himachal pahari wedding' },
];

export const DEFAULT_GARMENT_ID: GarmentId = 'white';

// Some outfits were photographed in a different colour on each woman (models a to i, in order).
const BY_MODEL: Partial<Record<GarmentId, readonly string[]>> = {
  'kanjivaram-saree': ['Green', 'Pink', 'Purple', 'Blue', 'Maroon', 'Blue', 'Pink', 'Pink', 'Pink'],
  'assamese-mekhela': ['Cream,Red', 'Gold,Red', 'Gold,Red', 'Green', 'White,Red', 'Maroon', 'Gold,Green', 'Blue', 'Cream,Red'],
  'bengali-saree': ['White,Red', 'Yellow', 'Blue', 'White,Red', 'White,Red', 'Yellow,Red', 'Green,Maroon', 'White,Red', 'Pink,Red'],
  'nauvari-saree': ['Purple', 'Blue', 'Purple', 'Yellow', 'Green', 'Green', 'Orange', 'Red', 'Green'],
  'gujarati-ghagra': ['Red,Yellow', 'Pink,Green', 'Red,Green', 'Red,Yellow', 'Red,Yellow', 'Pink,Orange', 'Blue,Orange', 'Purple,Yellow', 'Green,Maroon'],
};

/** The colours of this outfit as this model wears it. */
export function coloursFor(modelId: string, garment: GarmentInfo): readonly string[] {
  return BY_MODEL[garment.id]?.['abcdefghi'.indexOf(modelId.slice(-1))]?.split(',') ?? garment.colours;
}
