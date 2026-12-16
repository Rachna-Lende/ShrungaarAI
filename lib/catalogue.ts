// â”€â”€ SHRUNGAAR FASHION CATALOGUE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

export interface SkinTone {
  id: string;
  name: string;
  hex: string;
  undertone: 'warm' | 'cool' | 'neutral' | 'golden' | 'olive';
}

export interface HairStyle {
  id: string;
  name: string;
  category: string;
  paths: string; // SVG path data
}

export interface HairColor {
  id: string;
  name: string;
  hex: string;
}

export interface GarmentSize {
  id: string;
  label: string;
  description: string;
}

export interface Garment {
  id: string;
  name: string;
  category: GarmentCategory;
  subcategory: string;
  region?: string;
  occasion?: string[];
  baseColor: string;
  accentColor: string;
  borderColor: string;
  svgType: GarmentSvgType;
  description: string;
  editableRegions: EditableRegion[];
  sizes?: GarmentSize[];
}

export interface Jewellery {
  id: string;
  name: string;
  category: JewelleryCategory;
  region?: string;
  metalColor: string;
  stoneColor: string;
  svgType: JewellerySvgType;
  description: string;
}

export interface Pattern {
  id: string;
  name: string;
  category: string;
  svgPatternDef: string;
}

export type GarmentCategory = 'saree' | 'lehenga' | 'anarkali' | 'suit' | 'kurta' | 'sharara' | 'gown' | 'dress' | 'top' | 'bottom' | 'coord' | 'indo-western';
export type JewelleryCategory = 'necklace' | 'earring' | 'maangtikka' | 'bangles' | 'ring' | 'waistbelt' | 'payal' | 'nose';
export type GarmentSvgType = 'saree_nivi' | 'saree_gujarati' | 'saree_maharashtrian' | 'lehenga_aline' | 'lehenga_circular' | 'lehenga_mermaid' | 'anarkali_floor' | 'anarkali_mid' | 'sharara' | 'straight_suit' | 'palazzo_suit' | 'gown_ball' | 'gown_mermaid' | 'dress_midi' | 'dress_maxi' | 'crop_lehenga';
export type JewellerySvgType = 'choker' | 'princess' | 'rani_haar' | 'layered' | 'temple' | 'kundan' | 'jhumka' | 'chandbali' | 'stud' | 'chandelier' | 'drop' | 'maangtikka_simple' | 'maangtikka_matha_patti' | 'bangle_set' | 'chooda' | 'haath_phool' | 'waist_kamarbandh' | 'payal_simple';

export interface EditableRegion {
  id: string;
  label: string;
  currentColor: string;
}

// â”€â”€ SKIN TONES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const SKIN_TONES: SkinTone[] = [
  { id: 'porcelain',    name: 'Porcelain Warm',  hex: '#FCEEE3', undertone: 'warm' },
  { id: 'ivory',        name: 'Light Ivory',      hex: '#F5DFC8', undertone: 'warm' },
  { id: 'fair_golden',  name: 'Fair Golden',      hex: '#EDD0A8', undertone: 'golden' },
  { id: 'wheatish',     name: 'Wheatish',         hex: '#D4A87A', undertone: 'warm' },
  { id: 'warm_wheat',   name: 'Warm Wheatish',    hex: '#C49060', undertone: 'golden' },
  { id: 'olive',        name: 'Olive',            hex: '#B8864E', undertone: 'olive' },
  { id: 'honey',        name: 'Honey',            hex: '#A67540', undertone: 'golden' },
  { id: 'caramel',      name: 'Caramel',          hex: '#956035', undertone: 'warm' },
  { id: 'golden_brown', name: 'Golden Brown',     hex: '#7E4E2C', undertone: 'golden' },
  { id: 'medium_brown', name: 'Medium Brown',     hex: '#6B3D22', undertone: 'neutral' },
  { id: 'deep_brown',   name: 'Deep Brown',       hex: '#4A2515', undertone: 'cool' },
  { id: 'espresso',     name: 'Rich Espresso',    hex: '#2E1508', undertone: 'cool' },
];

// â”€â”€ HAIR COLORS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const HAIR_COLORS: HairColor[] = [
  { id: 'natural_black',  name: 'Natural Black',       hex: '#1A1008' },
  { id: 'soft_black',     name: 'Soft Black',           hex: '#2C2015' },
  { id: 'dark_brown',     name: 'Dark Brown',           hex: '#3D2410' },
  { id: 'chocolate',      name: 'Chocolate Brown',      hex: '#5C3317' },
  { id: 'chestnut',       name: 'Chestnut',             hex: '#7B4428' },
  { id: 'auburn',         name: 'Auburn',               hex: '#8B3A2A' },
  { id: 'burgundy',       name: 'Burgundy',             hex: '#6B1F3A' },
  { id: 'copper',         name: 'Copper',               hex: '#B55A30' },
  { id: 'caramel',        name: 'Caramel Highlights',   hex: '#A07040' },
  { id: 'honey',          name: 'Honey Highlights',     hex: '#B08040' },
  { id: 'ash_brown',      name: 'Ash Brown',            hex: '#7A6355' },
];

// â”€â”€ STANDARD SIZES â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const STANDARD_SIZES: GarmentSize[] = [
  { id: 'xs',  label: 'XS', description: 'Bust 32" Â· Waist 26" Â· Hip 36"' },
  { id: 's',   label: 'S',  description: 'Bust 34" Â· Waist 28" Â· Hip 38"' },
  { id: 'm',   label: 'M',  description: 'Bust 36" Â· Waist 30" Â· Hip 40"' },
  { id: 'l',   label: 'L',  description: 'Bust 38" Â· Waist 32" Â· Hip 42"' },
  { id: 'xl',  label: 'XL', description: 'Bust 40" Â· Waist 34" Â· Hip 44"' },
  { id: 'xxl', label: 'XXL', description: 'Bust 42" Â· Waist 36" Â· Hip 46"' },
  { id: 'custom', label: 'Custom', description: 'Tailored to your measurements' },
];

const SAREE_SIZES: GarmentSize[] = [
  { id: '5m',   label: '5 Metres',   description: 'Standard length, petite to medium height' },
  { id: '5.5m', label: '5.5 Metres', description: 'Standard with extra pallu for draping' },
  { id: '6m',   label: '6 Metres',   description: 'Full length, suits most heights' },
  { id: '6.5m', label: '6.5 Metres', description: 'Extra length for tall / heavy pleating' },
  { id: '9m',   label: '9 Metres',   description: 'Nauvari / Maharashtrian style' },
];

// â”€â”€ GARMENT CATALOGUE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const GARMENTS: Garment[] = [
  // SAREES
  {
    id: 'banarasi_bridal',
    name: 'Royal Banarasi',
    category: 'saree',
    subcategory: 'Banarasi Silk',
    region: 'North Indian',
    occasion: ['wedding', 'reception'],
    baseColor: '#B22222',
    accentColor: '#C5962D',
    borderColor: '#8B0000',
    svgType: 'saree_nivi',
    description: 'Crimson Banarasi silk with intricate gold zari weave and brocade motifs',
    editableRegions: [
      { id: 'base', label: 'Saree Colour', currentColor: '#B22222' },
      { id: 'border', label: 'Border', currentColor: '#8B0000' },
      { id: 'pallu', label: 'Pallu', currentColor: '#8B0000' },
      { id: 'blouse', label: 'Blouse', currentColor: '#C5962D' },
      { id: 'zari', label: 'Zari / Gold Work', currentColor: '#C5962D' },
    ],
    sizes: SAREE_SIZES,
  },
  {
    id: 'kanjeevaram_silk',
    name: 'Kanjeevaram Elegance',
    category: 'saree',
    subcategory: 'Kanjeevaram Silk',
    region: 'South Indian',
    occasion: ['wedding', 'sangeet'],
    baseColor: '#3B0764',
    accentColor: '#C5962D',
    borderColor: '#1E0338',
    svgType: 'saree_nivi',
    description: 'Deep purple Kanjeevaram silk with temple motifs and golden border',
    editableRegions: [
      { id: 'base', label: 'Saree Colour', currentColor: '#3B0764' },
      { id: 'border', label: 'Border', currentColor: '#1E0338' },
      { id: 'pallu', label: 'Pallu', currentColor: '#4A0080' },
      { id: 'blouse', label: 'Blouse', currentColor: '#C5962D' },
      { id: 'zari', label: 'Zari / Gold Work', currentColor: '#C5962D' },
    ],
    sizes: SAREE_SIZES,
  },
  {
    id: 'paithani_maharashtrian',
    name: 'Paithani Nauvari',
    category: 'saree',
    subcategory: 'Paithani Silk',
    region: 'Maharashtrian',
    occasion: ['wedding', 'festival'],
    baseColor: '#1A5C45',
    accentColor: '#C5962D',
    borderColor: '#0E3828',
    svgType: 'saree_maharashtrian',
    description: 'Green Paithani silk with peacock motifs, draped in nauvari style',
    editableRegions: [
      { id: 'base', label: 'Saree Colour', currentColor: '#1A5C45' },
      { id: 'border', label: 'Border', currentColor: '#0E3828' },
      { id: 'pallu', label: 'Pallu', currentColor: '#B22222' },
      { id: 'blouse', label: 'Blouse', currentColor: '#C5962D' },
      { id: 'zari', label: 'Zari / Gold Work', currentColor: '#C5962D' },
    ],
    sizes: SAREE_SIZES,
  },
  {
    id: 'bengali_banarasi',
    name: 'Bengali Bou Shaj',
    category: 'saree',
    subcategory: 'Banarasi Silk',
    region: 'Bengali',
    occasion: ['wedding'],
    baseColor: '#CC2200',
    accentColor: '#FFFFFF',
    borderColor: '#CC2200',
    svgType: 'saree_nivi',
    description: 'Red and white Banarasi saree with shankha-pola inspired palette',
    editableRegions: [
      { id: 'base', label: 'Saree Colour', currentColor: '#CC2200' },
      { id: 'border', label: 'Border', currentColor: '#8B0000' },
      { id: 'pallu', label: 'Pallu', currentColor: '#CC2200' },
      { id: 'blouse', label: 'Blouse', currentColor: '#FFFFFF' },
      { id: 'zari', label: 'Gold Work', currentColor: '#C5962D' },
    ],
    sizes: SAREE_SIZES,
  },
  {
    id: 'bandhani_gujarati',
    name: 'Bandhani Silk',
    category: 'saree',
    subcategory: 'Bandhani',
    region: 'Gujarati',
    occasion: ['festival', 'sangeet'],
    baseColor: '#FF6B35',
    accentColor: '#FFD700',
    borderColor: '#CC3300',
    svgType: 'saree_gujarati',
    description: 'Vibrant bandhani silk with traditional tie-dye dots and gold border',
    editableRegions: [
      { id: 'base', label: 'Saree Colour', currentColor: '#FF6B35' },
      { id: 'border', label: 'Border', currentColor: '#CC3300' },
      { id: 'pallu', label: 'Pallu', currentColor: '#FFD700' },
      { id: 'blouse', label: 'Blouse', currentColor: '#3B0764' },
      { id: 'zari', label: 'Gold Work', currentColor: '#C5962D' },
    ],
    sizes: SAREE_SIZES,
  },
  {
    id: 'chikankari_lucknowi',
    name: 'Chikankari Georgette',
    category: 'saree',
    subcategory: 'Chikankari',
    region: 'North Indian',
    occasion: ['party', 'formal'],
    baseColor: '#F8F0E8',
    accentColor: '#C5962D',
    borderColor: '#E0D0C0',
    svgType: 'saree_nivi',
    description: 'Ivory georgette with delicate chikankari hand embroidery',
    editableRegions: [
      { id: 'base', label: 'Saree Colour', currentColor: '#F8F0E8' },
      { id: 'border', label: 'Border', currentColor: '#E0D0C0' },
      { id: 'pallu', label: 'Pallu', currentColor: '#D4B896' },
      { id: 'blouse', label: 'Blouse', currentColor: '#6B1F3A' },
      { id: 'embroidery', label: 'Embroidery', currentColor: '#FFFFFF' },
    ],
    sizes: SAREE_SIZES,
  },

  // LEHENGAS
  {
    id: 'bridal_red_lehenga',
    name: 'Royal Bridal Lehenga',
    category: 'lehenga',
    subcategory: 'Bridal',
    region: 'North Indian',
    occasion: ['wedding'],
    baseColor: '#8B1A1A',
    accentColor: '#C5962D',
    borderColor: '#5A0E0E',
    svgType: 'lehenga_circular',
    description: 'Crimson bridal lehenga with heavy gold zardozi embroidery and gota patti border',
    editableRegions: [
      { id: 'skirt', label: 'Lehenga', currentColor: '#8B1A1A' },
      { id: 'blouse', label: 'Blouse', currentColor: '#5A0E0E' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#8B1A1A' },
      { id: 'border', label: 'Border / Hem', currentColor: '#5A0E0E' },
      { id: 'embroidery', label: 'Embroidery', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'pink_sangeet_lehenga',
    name: 'Blush Sangeet Lehenga',
    category: 'lehenga',
    subcategory: 'Festive',
    occasion: ['sangeet', 'mehndi'],
    baseColor: '#E8A0B8',
    accentColor: '#C5962D',
    borderColor: '#C06080',
    svgType: 'lehenga_aline',
    description: 'Blush pink A-line lehenga with sequin embroidery and organza dupatta',
    editableRegions: [
      { id: 'skirt', label: 'Lehenga', currentColor: '#E8A0B8' },
      { id: 'blouse', label: 'Blouse', currentColor: '#C06080' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#F0C8D8' },
      { id: 'border', label: 'Border / Hem', currentColor: '#C06080' },
      { id: 'sequins', label: 'Sequins', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'emerald_reception_lehenga',
    name: 'Emerald Reception Lehenga',
    category: 'lehenga',
    subcategory: 'Reception',
    occasion: ['reception', 'engagement'],
    baseColor: '#1A5C45',
    accentColor: '#C5962D',
    borderColor: '#0E3828',
    svgType: 'lehenga_circular',
    description: 'Deep emerald velvet lehenga with kundan work and antique gold embroidery',
    editableRegions: [
      { id: 'skirt', label: 'Lehenga', currentColor: '#1A5C45' },
      { id: 'blouse', label: 'Blouse', currentColor: '#0E3828' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#1A5C45' },
      { id: 'border', label: 'Border / Hem', currentColor: '#0E3828' },
      { id: 'kundan', label: 'Kundan / Gold', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'navratri_chaniya_choli',
    name: 'Navratri Chaniya Choli',
    category: 'lehenga',
    subcategory: 'Chaniya Choli',
    region: 'Gujarati',
    occasion: ['festival', 'navratri'],
    baseColor: '#FF6B00',
    accentColor: '#FFD700',
    borderColor: '#CC4400',
    svgType: 'lehenga_circular',
    description: 'Vibrant orange chaniya choli with mirror work and gota patti',
    editableRegions: [
      { id: 'skirt', label: 'Lehenga', currentColor: '#FF6B00' },
      { id: 'blouse', label: 'Blouse / Choli', currentColor: '#CC4400' },
      { id: 'dupatta', label: 'Dupatta / Odhni', currentColor: '#FFD700' },
      { id: 'mirror', label: 'Mirror Work', currentColor: '#FFFFFF' },
      { id: 'gota', label: 'Gota Patti', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'mermaid_bridal',
    name: 'Mermaid Bridal Gown',
    category: 'lehenga',
    subcategory: 'Mermaid',
    occasion: ['reception', 'engagement'],
    baseColor: '#2D1B2E',
    accentColor: '#C5962D',
    borderColor: '#1A0D1E',
    svgType: 'lehenga_mermaid',
    description: 'Deep plum mermaid silhouette lehenga with silver threadwork',
    editableRegions: [
      { id: 'skirt', label: 'Lehenga', currentColor: '#2D1B2E' },
      { id: 'blouse', label: 'Blouse', currentColor: '#1A0D1E' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#3D2F4E' },
      { id: 'border', label: 'Border', currentColor: '#1A0D1E' },
      { id: 'embroidery', label: 'Silver Work', currentColor: '#C0C0C0' },
    ],
    sizes: STANDARD_SIZES,
  },

  // ANARKALIS
  {
    id: 'floorlength_anarkali',
    name: 'Floor-Length Anarkali',
    category: 'anarkali',
    subcategory: 'Bridal Anarkali',
    occasion: ['engagement', 'reception', 'party'],
    baseColor: '#6B1F3A',
    accentColor: '#C5962D',
    borderColor: '#3D0F20',
    svgType: 'anarkali_floor',
    description: 'Regal burgundy floor-length anarkali with zari embroidery and churidar',
    editableRegions: [
      { id: 'kurta', label: 'Anarkali', currentColor: '#6B1F3A' },
      { id: 'churidar', label: 'Churidar', currentColor: '#3D0F20' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#6B1F3A' },
      { id: 'border', label: 'Border', currentColor: '#3D0F20' },
      { id: 'embroidery', label: 'Embroidery', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'angrakha_anarkali',
    name: 'Angrakha Anarkali',
    category: 'anarkali',
    subcategory: 'Festive',
    occasion: ['festival', 'sangeet', 'party'],
    baseColor: '#1A5C45',
    accentColor: '#C5962D',
    borderColor: '#0E3828',
    svgType: 'anarkali_mid',
    description: 'Emerald green angrakha-style anarkali with block print detailing',
    editableRegions: [
      { id: 'kurta', label: 'Anarkali', currentColor: '#1A5C45' },
      { id: 'churidar', label: 'Churidar', currentColor: '#0E3828' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#B8860B' },
      { id: 'border', label: 'Border', currentColor: '#0E3828' },
      { id: 'print', label: 'Block Print', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },

  // SUITS
  {
    id: 'straight_cut_suit',
    name: 'Straight Kurta Set',
    category: 'suit',
    subcategory: 'Straight Cut',
    occasion: ['office', 'casual', 'family'],
    baseColor: '#3D1F47',
    accentColor: '#C5962D',
    borderColor: '#2A1430',
    svgType: 'straight_suit',
    description: 'Elegant straight-cut kurta with palazzo and chiffon dupatta',
    editableRegions: [
      { id: 'kurta', label: 'Kurta', currentColor: '#3D1F47' },
      { id: 'palazzo', label: 'Palazzo', currentColor: '#2A1430' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#C5962D' },
      { id: 'border', label: 'Border', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'palazzo_suit',
    name: 'Palazzo Suit',
    category: 'suit',
    subcategory: 'Palazzo',
    occasion: ['office', 'casual', 'party'],
    baseColor: '#B8860B',
    accentColor: '#FAF6EE',
    borderColor: '#8B6508',
    svgType: 'palazzo_suit',
    description: 'Mustard yellow palazzo suit with mirror work and printed dupatta',
    editableRegions: [
      { id: 'kurta', label: 'Kurta', currentColor: '#B8860B' },
      { id: 'palazzo', label: 'Palazzo', currentColor: '#B8860B' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#FAF6EE' },
      { id: 'mirror', label: 'Mirror Work', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },

  // SHARARA
  {
    id: 'sharara_set',
    name: 'Bridal Sharara Set',
    category: 'sharara',
    subcategory: 'Sharara',
    region: 'North Indian',
    occasion: ['mehndi', 'sangeet', 'engagement'],
    baseColor: '#FF9933',
    accentColor: '#C5962D',
    borderColor: '#CC6600',
    svgType: 'sharara',
    description: 'Saffron sharara set with gota patti work and organza dupatta',
    editableRegions: [
      { id: 'kurta', label: 'Kurti / Top', currentColor: '#FF9933' },
      { id: 'sharara', label: 'Sharara', currentColor: '#FF9933' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#C5962D' },
      { id: 'gota', label: 'Gota Patti', currentColor: '#FFD700' },
    ],
    sizes: STANDARD_SIZES,
  },

  // WESTERN / INDO-WESTERN
  {
    id: 'ball_gown',
    name: 'Princess Ball Gown',
    category: 'gown',
    subcategory: 'Ball Gown',
    occasion: ['reception', 'party', 'formal'],
    baseColor: '#2D1B2E',
    accentColor: '#C5962D',
    borderColor: '#1A0D1E',
    svgType: 'gown_ball',
    description: 'Midnight plum ball gown with crystal embellishments and voluminous skirt',
    editableRegions: [
      { id: 'bodice', label: 'Bodice', currentColor: '#2D1B2E' },
      { id: 'skirt', label: 'Skirt', currentColor: '#3D2F4E' },
      { id: 'embellishments', label: 'Crystals', currentColor: '#C5962D' },
      { id: 'waist', label: 'Waist Detail', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'mermaid_gown',
    name: 'Mermaid Evening Gown',
    category: 'gown',
    subcategory: 'Mermaid Gown',
    occasion: ['reception', 'party', 'formal'],
    baseColor: '#1A5C45',
    accentColor: '#C5962D',
    borderColor: '#0E3828',
    svgType: 'gown_mermaid',
    description: 'Emerald mermaid gown with floral lace overlay and train',
    editableRegions: [
      { id: 'base', label: 'Gown', currentColor: '#1A5C45' },
      { id: 'lace', label: 'Lace Overlay', currentColor: '#1E6B50' },
      { id: 'embellishments', label: 'Embellishments', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'crop_lehenga_indowestern',
    name: 'Indo-Western Crop Lehenga',
    category: 'indo-western',
    subcategory: 'Indo-Western',
    occasion: ['reception', 'party', 'engagement'],
    baseColor: '#6B1F3A',
    accentColor: '#C5962D',
    borderColor: '#3D0F20',
    svgType: 'crop_lehenga',
    description: 'Contemporary crop blouse with flared lehenga skirt â€” fusion silhouette',
    editableRegions: [
      { id: 'skirt', label: 'Lehenga Skirt', currentColor: '#6B1F3A' },
      { id: 'blouse', label: 'Crop Blouse', currentColor: '#3D0F20' },
      { id: 'border', label: 'Border', currentColor: '#3D0F20' },
      { id: 'embroidery', label: 'Embroidery', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'saree_mysore_silk',
    name: 'Mysore Silk Saree',
    category: 'saree',
    subcategory: 'Mysore Silk',
    occasion: ['wedding', 'reception', 'formal'],
    baseColor: '#003087',
    accentColor: '#C5962D',
    borderColor: '#001A5C',
    svgType: 'saree_nivi',
    description: 'Royal blue Mysore silk saree with heavy gold zari border in dhoti drape',
    editableRegions: [
      { id: 'base', label: 'Saree', currentColor: '#003087' },
      { id: 'border', label: 'Zari Border', currentColor: '#C5962D' },
      { id: 'blouse', label: 'Blouse', currentColor: '#001A5C' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'half_saree_traditional',
    name: 'Traditional Half Saree',
    category: 'saree',
    subcategory: 'Half Saree',
    occasion: ['festival', 'casual', 'engagement'],
    baseColor: '#CC3300',
    accentColor: '#FFD700',
    borderColor: '#8B1A1A',
    svgType: 'saree_nivi',
    description: 'Traditional South Indian half saree in red with gold border and dupatta',
    editableRegions: [
      { id: 'base', label: 'Skirt', currentColor: '#CC3300' },
      { id: 'border', label: 'Gold Border', currentColor: '#FFD700' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#8B1A1A' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'phulkari_punjabi_suit',
    name: 'Phulkari Punjabi Suit',
    category: 'suit',
    subcategory: 'Phulkari Suit',
    occasion: ['festival', 'casual', 'mehndi'],
    baseColor: '#FF6B00',
    accentColor: '#FFD700',
    borderColor: '#CC4400',
    svgType: 'straight_suit',
    description: 'Vibrant Punjabi phulkari suit with traditional floral embroidery',
    editableRegions: [
      { id: 'base', label: 'Kurta', currentColor: '#FF6B00' },
      { id: 'embroidery', label: 'Phulkari Embroidery', currentColor: '#FFD700' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#CC4400' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'velvet_bridal_lehenga',
    name: 'Velvet Bridal Lehenga',
    category: 'lehenga',
    subcategory: 'Velvet Lehenga',
    occasion: ['wedding', 'reception', 'engagement'],
    baseColor: '#2D0A4A',
    accentColor: '#C5962D',
    borderColor: '#1A0530',
    svgType: 'lehenga_aline',
    description: 'Deep plum velvet bridal lehenga with heavy zardozi embroidery and gota border',
    editableRegions: [
      { id: 'lehenga', label: 'Lehenga', currentColor: '#2D0A4A' },
      { id: 'blouse', label: 'Blouse', currentColor: '#1A0530' },
      { id: 'embroidery', label: 'Zardozi', currentColor: '#C5962D' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#2D0A4A' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'georgette_printed_anarkali',
    name: 'Georgette Printed Anarkali',
    category: 'anarkali',
    subcategory: 'Printed Anarkali',
    occasion: ['party', 'casual', 'festival'],
    baseColor: '#E040FB',
    accentColor: '#7B1FA2',
    borderColor: '#4A148C',
    svgType: 'anarkali_floor',
    description: 'Flowy georgette anarkali with floral digital print in magenta and purple',
    editableRegions: [
      { id: 'base', label: 'Anarkali', currentColor: '#E040FB' },
      { id: 'print', label: 'Print Color', currentColor: '#7B1FA2' },
      { id: 'churidar', label: 'Churidar', currentColor: '#4A148C' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'chanderi_silk_suit',
    name: 'Chanderi Silk Suit',
    category: 'suit',
    subcategory: 'Chanderi Suit',
    occasion: ['office', 'casual', 'formal'],
    baseColor: '#F0E6CC',
    accentColor: '#8B6914',
    borderColor: '#C9A84C',
    svgType: 'straight_suit',
    description: 'Elegant ivory Chanderi silk straight-cut suit with antique gold border',
    editableRegions: [
      { id: 'base', label: 'Kurta', currentColor: '#F0E6CC' },
      { id: 'border', label: 'Gold Border', currentColor: '#8B6914' },
      { id: 'pants', label: 'Pants', currentColor: '#F0E6CC' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'rajasthani_ghagra_choli',
    name: 'Rajasthani Ghagra Choli',
    category: 'lehenga',
    subcategory: 'Ghagra Choli',
    occasion: ['festival', 'mehndi', 'casual'],
    baseColor: '#FFD700',
    accentColor: '#CC0000',
    borderColor: '#8B6914',
    svgType: 'lehenga_circular',
    description: 'Bright yellow Rajasthani ghagra with mirror work and bandhani dupatta',
    editableRegions: [
      { id: 'lehenga', label: 'Ghagra', currentColor: '#FFD700' },
      { id: 'blouse', label: 'Choli Blouse', currentColor: '#CC0000' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#CC0000' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'kashmiri_woolen_suit',
    name: 'Kashmiri Woolen Suit',
    category: 'suit',
    subcategory: 'Kashmiri Suit',
    occasion: ['casual', 'office', 'formal'],
    baseColor: '#8B1A1A',
    accentColor: '#C5962D',
    borderColor: '#5C1010',
    svgType: 'straight_suit',
    description: 'Warm deep red Kashmiri woolen suit with intricate aari embroidery',
    editableRegions: [
      { id: 'base', label: 'Kurta', currentColor: '#8B1A1A' },
      { id: 'embroidery', label: 'Aari Work', currentColor: '#C5962D' },
      { id: 'pants', label: 'Pants', currentColor: '#5C1010' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'mekhela_chador',
    name: 'Mekhela Chador',
    category: 'saree',
    subcategory: 'Mekhela Chador',
    occasion: ['wedding', 'festival', 'formal'],
    baseColor: '#4B0082',
    accentColor: '#C5962D',
    borderColor: '#2D0050',
    svgType: 'saree_nivi',
    description: 'Traditional Assamese mekhela chador in purple Muga silk with gold weaving',
    editableRegions: [
      { id: 'base', label: 'Mekhela Skirt', currentColor: '#4B0082' },
      { id: 'chador', label: 'Chador', currentColor: '#4B0082' },
      { id: 'border', label: 'Gold Weave', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'kerala_kasavu_saree',
    name: 'Kerala Kasavu Saree',
    category: 'saree',
    subcategory: 'Kasavu Saree',
    occasion: ['festival', 'wedding', 'formal'],
    baseColor: '#FFFDE7',
    accentColor: '#B8860B',
    borderColor: '#8B6914',
    svgType: 'saree_nivi',
    description: 'Traditional Kerala white cotton mundum neriyathum with broad gold kasavu border',
    editableRegions: [
      { id: 'base', label: 'Kasavu Saree', currentColor: '#FFFDE7' },
      { id: 'border', label: 'Gold Kasavu', currentColor: '#B8860B' },
      { id: 'blouse', label: 'Blouse', currentColor: '#FFFDE7' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'gujarati_bandhani_lehenga',
    name: 'Gujarati Bandhani Lehenga',
    category: 'lehenga',
    subcategory: 'Bandhani Lehenga',
    occasion: ['festival', 'mehndi', 'engagement'],
    baseColor: '#008080',
    accentColor: '#FFD700',
    borderColor: '#004040',
    svgType: 'lehenga_circular',
    description: 'Vibrant teal Gujarati lehenga with bandhani tie-dye pattern and mirror work',
    editableRegions: [
      { id: 'lehenga', label: 'Lehenga', currentColor: '#008080' },
      { id: 'blouse', label: 'Choli Blouse', currentColor: '#FF1493' },
      { id: 'dupatta', label: 'Dupatta', currentColor: '#FF69B4' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'sambalpuri_silk_saree',
    name: 'Sambalpuri Silk Saree',
    category: 'saree',
    subcategory: 'Sambalpuri Silk',
    occasion: ['festival', 'formal', 'wedding'],
    baseColor: '#8B0000',
    accentColor: '#000000',
    borderColor: '#5C0000',
    svgType: 'saree_nivi',
    description: 'Traditional Odia Sambalpuri silk saree with intricate ikat woven patterns in red and black',
    editableRegions: [
      { id: 'base', label: 'Saree', currentColor: '#8B0000' },
      { id: 'ikat', label: 'Ikat Pattern', currentColor: '#000000' },
      { id: 'blouse', label: 'Blouse', currentColor: '#8B0000' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'manipuri_phanek',
    name: 'Manipuri Phanek Innaphi',
    category: 'saree',
    subcategory: 'Phanek',
    occasion: ['festival', 'casual', 'formal'],
    baseColor: '#1A1A1A',
    accentColor: '#F5F5F0',
    borderColor: '#C5962D',
    svgType: 'saree_maharashtrian',
    description: 'Traditional Manipuri phanek wrap skirt with cream innaphi shawl and gold border',
    editableRegions: [
      { id: 'base', label: 'Phanek Skirt', currentColor: '#1A1A1A' },
      { id: 'shawl', label: 'Innaphi Shawl', currentColor: '#F5F5F0' },
      { id: 'border', label: 'Gold Border', currentColor: '#C5962D' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'sindhi_embroidered_suit',
    name: 'Sindhi Embroidered Suit',
    category: 'suit',
    subcategory: 'Sindhi Suit',
    occasion: ['festival', 'casual', 'party'],
    baseColor: '#FF1493',
    accentColor: '#FFD700',
    borderColor: '#8B0057',
    svgType: 'straight_suit',
    description: 'Vibrant fuchsia Sindhi kurta with colorful mirror work and chain stitch embroidery',
    editableRegions: [
      { id: 'base', label: 'Kurta', currentColor: '#FF1493' },
      { id: 'embroidery', label: 'Mirror Embroidery', currentColor: '#FFD700' },
      { id: 'pants', label: 'Churidar', currentColor: '#FFFFFF' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'kodava_coorg_saree',
    name: 'Coorg Kodava Saree',
    category: 'saree',
    subcategory: 'Kodava Saree',
    occasion: ['wedding', 'festival', 'formal'],
    baseColor: '#1A4A1A',
    accentColor: '#C5962D',
    borderColor: '#0A2A0A',
    svgType: 'saree_maharashtrian',
    description: 'Traditional Kodava wedding saree in dark green with gold border, backward drape style',
    editableRegions: [
      { id: 'base', label: 'Saree', currentColor: '#1A4A1A' },
      { id: 'border', label: 'Gold Border', currentColor: '#C5962D' },
      { id: 'blouse', label: 'Blouse', currentColor: '#1A4A1A' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'himachali_pattu',
    name: 'Himachali Pattu Costume',
    category: 'suit',
    subcategory: 'Himachali Dress',
    occasion: ['festival', 'casual'],
    baseColor: '#1A4A1A',
    accentColor: '#8B0000',
    borderColor: '#C5962D',
    svgType: 'straight_suit',
    description: 'Traditional Himachali woolen Kullu pattu shawl with striped weave pattern and kurta',
    editableRegions: [
      { id: 'shawl', label: 'Pattu Shawl', currentColor: '#1A4A1A' },
      { id: 'stripes', label: 'Stripe Color', currentColor: '#8B0000' },
      { id: 'kurta', label: 'Kurta', currentColor: '#F5F0E8' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'naga_tribal_shawl',
    name: 'Naga Tribal Shawl Dress',
    category: 'indo-western',
    subcategory: 'Tribal Dress',
    occasion: ['festival', 'casual'],
    baseColor: '#8B0000',
    accentColor: '#000000',
    borderColor: '#5C0000',
    svgType: 'dress_maxi',
    description: 'Traditional hand-woven Naga tribal shawl in red with black and white geometric patterns',
    editableRegions: [
      { id: 'base', label: 'Shawl', currentColor: '#8B0000' },
      { id: 'pattern', label: 'Tribal Pattern', currentColor: '#000000' },
      { id: 'trim', label: 'White Trim', currentColor: '#FFFFFF' },
    ],
    sizes: STANDARD_SIZES,
  },
  {
    id: 'gond_art_kurta_set',
    name: 'Gond Art Printed Kurta Set',
    category: 'suit',
    subcategory: 'Printed Kurta',
    occasion: ['casual', 'party', 'festival'],
    baseColor: '#FFF8E7',
    accentColor: '#CC3300',
    borderColor: '#8B2500',
    svgType: 'straight_suit',
    description: 'Cotton kurta set with vibrant Gond tribal art print featuring animals and nature motifs',
    editableRegions: [
      { id: 'base', label: 'Kurta', currentColor: '#FFF8E7' },
      { id: 'print', label: 'Gond Print', currentColor: '#CC3300' },
      { id: 'pants', label: 'Pants', currentColor: '#FFF8E7' },
    ],
    sizes: STANDARD_SIZES,
  },
];

// â”€â”€ JEWELLERY CATALOGUE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const JEWELLERY: Jewellery[] = [
  // NECKLACES
  { id: 'kundan_choker',     name: 'Kundan Choker',         category: 'necklace', region: 'Rajasthani', metalColor: '#C5962D', stoneColor: '#E8D5A3', svgType: 'choker',    description: 'Elaborate kundan choker with polki stones and meenakari reverse' },
  { id: 'temple_necklace',   name: 'Temple Necklace',       category: 'necklace', region: 'South Indian', metalColor: '#B8860B', stoneColor: '#CC0000', svgType: 'temple',   description: 'South Indian temple jewellery with ruby stones and gold lakshmi motif' },
  { id: 'rani_haar',         name: 'Rani Haar',             category: 'necklace', region: 'North Indian', metalColor: '#C5962D', stoneColor: '#1A5C45', svgType: 'rani_haar', description: 'Long layered gold rani haar with emerald drops and pearl strings' },
  { id: 'layered_pearl',     name: 'Pearl Layered',         category: 'necklace', metalColor: '#C5962D', stoneColor: '#F5F0E8', svgType: 'layered',   description: 'Three-layer pearl necklace with antique gold spacers' },
  { id: 'princess_necklace', name: 'Princess Necklace',     category: 'necklace', metalColor: '#C5962D', stoneColor: '#3B0764', svgType: 'princess',  description: 'Classic princess-length necklace with amethyst stones' },
  { id: 'minimal_gold',      name: 'Minimal Gold Chain',    category: 'necklace', metalColor: '#C5962D', stoneColor: '#C5962D', svgType: 'choker',    description: 'Delicate minimal gold chain with small pendant' },

  // EARRINGS
  { id: 'jhumka_classic',    name: 'Classic Jhumka',        category: 'earring', region: 'North Indian', metalColor: '#C5962D', stoneColor: '#CC0000', svgType: 'jhumka',     description: 'Traditional bell-shaped jhumka with ruby insets and pearl drops' },
  { id: 'chandbali',         name: 'Chandbali',             category: 'earring', region: 'Mughal',       metalColor: '#C5962D', stoneColor: '#1A5C45', svgType: 'chandbali',  description: 'Crescent moon chandbali with emerald stones and pearl tassels' },
  { id: 'temple_earring',    name: 'Temple Earring',        category: 'earring', region: 'South Indian', metalColor: '#B8860B', stoneColor: '#CC0000', svgType: 'chandelier', description: 'South Indian temple earring with lakshmi motif and ruby accents' },
  { id: 'kundan_drop',       name: 'Kundan Drop',           category: 'earring', region: 'Rajasthani',   metalColor: '#C5962D', stoneColor: '#E8D5A3', svgType: 'drop',       description: 'Long kundan drop earrings with polki stones and pearl ends' },
  { id: 'pearl_stud',        name: 'Pearl Stud',            category: 'earring', metalColor: '#C5962D', stoneColor: '#F5F0E8', svgType: 'stud',       description: 'Classic pearl stud earrings with gold setting' },
  { id: 'modern_hoop',       name: 'Statement Hoop',        category: 'earring', metalColor: '#C5962D', stoneColor: '#C5962D', svgType: 'stud',       description: 'Contemporary gold hoops with diamond-cut finish' },

  // MAANG TIKKA
  { id: 'maangtikka_simple', name: 'Classic Maang Tikka',  category: 'maangtikka', metalColor: '#C5962D', stoneColor: '#CC0000', svgType: 'maangtikka_simple',    description: 'Classic maang tikka with ruby centre and pearl chain' },
  { id: 'matha_patti',       name: 'Matha Patti',          category: 'maangtikka', region: 'North Indian', metalColor: '#C5962D', stoneColor: '#1A5C45', svgType: 'maangtikka_matha_patti', description: 'Full matha patti forehead ornament with emerald stones' },

  // BANGLES
  { id: 'gold_bangles',      name: 'Gold Bangles Set',     category: 'bangles', metalColor: '#C5962D', stoneColor: '#C5962D', svgType: 'bangle_set', description: 'Set of 6 classic gold bangles' },
  { id: 'kundan_bangles',    name: 'Kundan Bangles',       category: 'bangles', region: 'Rajasthani', metalColor: '#C5962D', stoneColor: '#CC0000', svgType: 'bangle_set', description: 'Kundan-studded bangles with ruby and emerald stones' },
  { id: 'chooda_bridal',     name: 'Bridal Chooda',        category: 'bangles', region: 'Punjabi', metalColor: '#CC0000', stoneColor: '#CC0000', svgType: 'chooda', description: 'Red and ivory bridal chooda set' },

  // WAIST
  { id: 'kamarbandh',        name: 'Kamarbandh',           category: 'waistbelt', metalColor: '#C5962D', stoneColor: '#CC0000', svgType: 'waist_kamarbandh', description: 'Intricate gold waist belt with kundan and pearl drops' },

  // PAYAL
  { id: 'payal_simple',      name: 'Silver Payal',         category: 'payal', metalColor: '#C0C0C0', stoneColor: '#C0C0C0', svgType: 'payal_simple', description: 'Delicate silver anklets with small bells' },

  // RINGS
  { id: 'kundan_ring',       name: 'Kundan Cocktail Ring', category: 'ring', metalColor: '#C5962D', stoneColor: '#CC0000', svgType: 'stud', description: 'Ornate gold ring with large red kundan stone' },
  { id: 'emerald_ring',      name: 'Emerald Ring',         category: 'ring', metalColor: '#C5962D', stoneColor: '#1A5C45', svgType: 'stud', description: 'Elaborate gold ring with oval emerald stone and pearl accents' },

  // NOSE
  { id: 'nath_bridal',       name: 'Bridal Nath',          category: 'nose', metalColor: '#C5962D', stoneColor: '#CC0000', svgType: 'stud', description: 'Large gold nath with kundan stones and pearl drops' },
  { id: 'nose_pin',          name: 'Nose Pin',             category: 'nose', metalColor: '#C5962D', stoneColor: '#CC0000', svgType: 'stud', description: 'Small gold nose pin with single ruby' },

  // HAATH PHOOL
  { id: 'haath_phool_gold',  name: 'Haath Phool',          category: 'bangles', metalColor: '#C5962D', stoneColor: '#CC0000', svgType: 'haath_phool', description: 'Gold hand harness with ring, chains and floral wrist bracelet' },
];

// â”€â”€ OCCASIONS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const OCCASIONS = [
  { id: 'wedding',    label: 'Wedding Ceremony',  icon: 'â—ˆ', color: '#8B1A1A' },
  { id: 'reception',  label: 'Reception',         icon: 'â—‡', color: '#2D1B2E' },
  { id: 'sangeet',    label: 'Sangeet',           icon: 'â—‰', color: '#6B1F3A' },
  { id: 'mehndi',     label: 'Mehndi',            icon: 'â—ˆ', color: '#1A5C45' },
  { id: 'haldi',      label: 'Haldi',             icon: 'â—‡', color: '#B8860B' },
  { id: 'engagement', label: 'Engagement',        icon: 'â—‰', color: '#3B0764' },
  { id: 'festival',   label: 'Festival',          icon: 'â—ˆ', color: '#CC6600' },
  { id: 'navratri',   label: 'Navratri',          icon: 'â—‡', color: '#FF6B00' },
  { id: 'party',      label: 'Party / Cocktail',  icon: 'â—‰', color: '#1A0D1E' },
  { id: 'office',     label: 'Office / Formal',   icon: 'â—ˆ', color: '#2A1430' },
  { id: 'casual',     label: 'Casual / Everyday', icon: 'â—‡', color: '#5C3317' },
  { id: 'formal',     label: 'Formal Event',      icon: 'â—‰', color: '#0E3828' },
];

// â”€â”€ PATTERNS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const PATTERNS = [
  { id: 'floral_mughal',   name: 'Mughal Floral',    category: 'Traditional' },
  { id: 'paisley_classic', name: 'Classic Paisley',  category: 'Traditional' },
  { id: 'bandhani_dots',   name: 'Bandhani Dots',    category: 'Traditional' },
  { id: 'ajrakh_geo',      name: 'Ajrakh Geometric', category: 'Traditional' },
  { id: 'kalamkari',       name: 'Kalamkari',        category: 'Traditional' },
  { id: 'buta_motif',      name: 'Buta Motif',       category: 'Traditional' },
  { id: 'geometric_mod',   name: 'Modern Geometric', category: 'Contemporary' },
  { id: 'minimal_stripe',  name: 'Minimal Stripe',   category: 'Contemporary' },
  { id: 'abstract_print',  name: 'Abstract Print',   category: 'Contemporary' },
  { id: 'solid',           name: 'Solid',            category: 'Basic' },
];

// â”€â”€ CATEGORY DISPLAY CONFIG â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const GARMENT_CATEGORIES = [
  { id: 'saree',        label: 'Sarees',         icon: 'ð‘º' },
  { id: 'lehenga',      label: 'Lehengas',       icon: 'ð‘³' },
  { id: 'anarkali',     label: 'Anarkalis',      icon: 'ð‘¨' },
  { id: 'suit',         label: 'Suits',          icon: 'ð‘²' },
  { id: 'sharara',      label: 'Sharara',        icon: 'ð‘ºð‘¯' },
  { id: 'gown',         label: 'Gowns',          icon: 'ð‘®' },
  { id: 'indo-western', label: 'Indo-Western',   icon: 'ð‘°ð‘¾' },
];

export const JEWELLERY_CATEGORIES = [
  { id: "necklace",    label: "Necklaces",       icon: "N" },
  { id: "earring",     label: "Earrings",        icon: "E" },
  { id: "maangtikka",  label: "Head Jewellery",  icon: "M" },
  { id: "bangles",     label: "Bangles",         icon: "B" },
  { id: "waistbelt",   label: "Waist Belt",      icon: "W" },
  { id: "payal",       label: "Payal",           icon: "P" },
  { id: "ring",        label: "Rings",           icon: "R" },
  { id: "nose",        label: "Nose",            icon: "n" },
];

