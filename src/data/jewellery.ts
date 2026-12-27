/** A point on the model that jewellery attaches to (see anchors.ts). */
export type AnchorPoint =
  | 'earLeft' | 'earRight' | 'forehead' | 'hairline' | 'nose' | 'neck' | 'hairSide'
  | 'armRight' | 'wristLeft' | 'wristRight' | 'fingerLeft' | 'waist' | 'ankleLeft' | 'ankleRight';

export type CategoryId =
  | 'short-necklace' | 'long-necklace' | 'earrings' | 'nose' | 'maang-tikka' | 'matha-patti'
  | 'bangles-left' | 'bangles-right' | 'bracelet' | 'ring' | 'kamarband' | 'anklet'
  | 'hair-ornament' | 'gajra' | 'bajuband' | 'kalire';

export interface Category {
  id: CategoryId;
  name: string;
  /** How many pieces of this category can be worn together (layering). */
  max: number;
}

export const CATEGORIES: readonly Category[] = [
  { id: 'short-necklace', name: 'Short necklace / Choker', max: 1 },
  { id: 'long-necklace', name: 'Long necklace / Rani Haar', max: 2 },
  { id: 'earrings', name: 'Earrings', max: 1 },
  { id: 'nose', name: 'Nose ring / Nath', max: 1 },
  { id: 'maang-tikka', name: 'Maang Tikka', max: 1 },
  { id: 'matha-patti', name: 'Matha Patti', max: 1 },
  { id: 'bangles-left', name: 'Left-hand bangles', max: 2 },
  { id: 'bangles-right', name: 'Right-hand bangles', max: 2 },
  { id: 'kalire', name: 'Kalire', max: 1 },
  { id: 'bracelet', name: 'Bracelets', max: 1 },
  { id: 'ring', name: 'Finger rings', max: 1 },
  { id: 'kamarband', name: 'Kamarband', max: 1 },
  { id: 'anklet', name: 'Anklets', max: 1 },
  { id: 'hair-ornament', name: 'Hair ornaments', max: 1 },
  { id: 'gajra', name: 'Gajra', max: 1 },
  { id: 'bajuband', name: 'Bajuband', max: 1 },
];

export interface Placement {
  at: AnchorPoint;
  /** Width of the art, as a multiple of the model's face width (of the wrist, for wrist pieces). */
  width: number;
  /** Which point of the art sits on the anchor (0 = top, 0.5 = middle). */
  originY: number;
  mirror: boolean;
  /** Dangles from the wrist instead of circling it: sized by the face, and never stacked. */
  hang?: boolean;
}

export interface JewelleryInfo {
  id: string;
  category: CategoryId;
  name: string;
  note: string;
  /** Transparent artwork in /assets/layers, used for the layered preview. */
  art: string;
  placements: readonly Placement[];
}

const item = (
  id: string, category: CategoryId, name: string, note: string, placements: Placement[], art = id,
): JewelleryInfo => ({ id, category, name, note, placements, art: `/assets/layers/${art}.png` });

const at = (point: AnchorPoint, width: number, originY = 0, mirror = false): Placement => ({ at: point, width, originY, mirror });

const hang = (point: AnchorPoint, width: number, originY = 0, mirror = false): Placement => ({ ...at(point, width, originY, mirror), hang: true });

export const JEWELLERY: readonly JewelleryInfo[] = [
  item('kundan-choker', 'short-necklace', 'Gold Kundan Choker', 'Polki & pearls', [at('neck', 0.82, 0.35)]),
  item('bengali-chik', 'short-necklace', 'Bengali Chik', 'Gold choker', [at('neck', 0.78, 0.4)]),
  item('thushi', 'short-necklace', 'Thushi', 'Maharashtra gold beads', [at('neck', 0.76, 0.4)]),
  item('tanmani', 'short-necklace', 'Tanmani', 'Maharashtra pearls & ruby', [at('neck', 0.74, 0.3)]),
  item('kolhapuri-saaj', 'long-necklace', 'Kolhapuri Saaj', 'Maharashtra gold', [at('neck', 0.9, 0.08)]),
  item('mohan-mala', 'long-necklace', 'Mohan Mala', 'Layered gold beads', [at('neck', 0.8, 0.05)]),
  item('sitahar', 'long-necklace', 'Sitahar', 'Bengali layered gold', [at('neck', 0.92, 0.05)]),
  item('satlada', 'long-necklace', 'Satlada', 'Seven strands of pearls', [at('neck', 0.9, 0.05)]),
  item('emerald-rani-haar', 'long-necklace', 'Emerald Rani Haar', 'Gold & emerald', [at('neck', 1.05, 0.08)]),
  item('temple-haram', 'long-necklace', 'Temple Haram', 'South Indian gold', [at('neck', 1.0, 0.05)]),
  item('palakka-mala', 'long-necklace', 'Palakka Mala', 'Kerala gold & ruby', [at('neck', 0.98, 0.05)]),
  item('rajasthani-aad', 'long-necklace', 'Rajasthani Aad', 'Gold & kundan', [at('neck', 0.95, 0.2)]),
  item('assamese-jonbiri', 'long-necklace', 'Assamese Jonbiri', 'Gold crescents', [at('neck', 0.98, 0.12)]),
  item('jhumka', 'earrings', 'Gold Jhumkas', 'Bell drops', [at('earLeft', 0.17, 0.12), at('earRight', 0.17, 0.12)]),
  item('chandbali', 'earrings', 'Chandbali', 'Crescent & pearls', [at('earLeft', 0.27, 0.08), at('earRight', 0.27, 0.08)]),
  item('nath', 'nose', 'Nath', 'Pearl & ruby hoop', [at('nose', 0.26, 0.2)]),
  item('maang-tikka', 'maang-tikka', 'Kundan Maang Tikka', 'Centre parting', [at('hairline', 0.2, 0.55)]),
  item('borla', 'maang-tikka', 'Borla', 'Rajasthani round tikka', [at('hairline', 0.22, 0.6)]),
  item('mundavalya', 'matha-patti', 'Mundavalya', 'Maharashtrian pearl strings', [at('forehead', 1.02, 0.06)]),
  item('nethi-chutti', 'maang-tikka', 'Nethi Chutti', 'South Indian ruby pendant', [at('hairline', 0.19, 0.62)]),
  item('matha-patti', 'matha-patti', 'Matha Patti', 'Forehead chains', [at('forehead', 0.98, 0.45)]),
  item('gold-bangles-left', 'bangles-left', 'Gold Bangles', 'Left wrist', [at('wristLeft', 1.14, 0.5)], 'gold-bangles'),
  item('glass-bangles-left', 'bangles-left', 'Red Glass Bangles', 'Left wrist', [at('wristLeft', 1.14, 0.5)], 'glass-bangles'),
  item('gold-bangles-right', 'bangles-right', 'Gold Bangles', 'Right wrist', [at('wristRight', 1.14, 0.5, true)], 'gold-bangles'),
  item('glass-bangles-right', 'bangles-right', 'Red Glass Bangles', 'Right wrist', [at('wristRight', 1.14, 0.5, true)], 'glass-bangles'),
  item('green-glass-bangles-left', 'bangles-left', 'Green Glass Bangles', 'Left wrist', [at('wristLeft', 1.14, 0.5)], 'green-glass-bangles'),
  item('green-glass-bangles-right', 'bangles-right', 'Green Glass Bangles', 'Right wrist', [at('wristRight', 1.14, 0.5, true)], 'green-glass-bangles'),
  item('chooda-left', 'bangles-left', 'Bridal Chooda', 'Left wrist', [at('wristLeft', 1.14, 0.5)], 'chooda'),
  item('chooda-right', 'bangles-right', 'Bridal Chooda', 'Right wrist', [at('wristRight', 1.14, 0.5, true)], 'chooda'),
  item('shankha-pola-left', 'bangles-left', 'Shankha Pola', 'Left wrist', [at('wristLeft', 1.14, 0.5)], 'shankha-pola'),
  item('shankha-pola-right', 'bangles-right', 'Shankha Pola', 'Right wrist', [at('wristRight', 1.14, 0.5, true)], 'shankha-pola'),
  item('kalire', 'kalire', 'Kalire', 'Punjabi, both wrists', [hang('wristLeft', 0.34, 0.02), hang('wristRight', 0.34, 0.02, true)], 'kalira'),
  item('hathphool', 'bracelet', 'Hathphool', 'Left hand', [hang('wristLeft', 0.42, 0.08)]),
  item('kundan-bracelet', 'bracelet', 'Kundan Bracelet', 'Left wrist', [at('wristLeft', 1.1, 0.5)]),
  item('gold-ring', 'ring', 'Kundan Ring', 'Left hand', [at('fingerLeft', 0.13, 0.5)]),
  item('gold-kamarband', 'kamarband', 'Gold Kamarband', 'Waist chain', [at('waist', 1.9, 0.2)]),
  item('vaddanam', 'kamarband', 'Vaddanam', 'South Indian temple belt', [at('waist', 1.9, 0.3)]),
  item('payal', 'anklet', 'Payal', 'Silver anklets', [at('ankleLeft', 0.38, 0.4), at('ankleRight', 0.38, 0.4, true)]),
  item('hair-pin', 'hair-ornament', 'Gold Hair Flower', 'Side ornament', [at('hairSide', 0.34, 0.5)]),
  item('mukut', 'hair-ornament', 'Mukut', 'Bengali bridal crown', [at('hairline', 0.98, 0.82)]),
  item('passa', 'hair-ornament', 'Passa (Jhoomar)', 'Side head ornament', [at('earLeft', 0.3, 1.95)]),
  item('jasmine-gajra', 'gajra', 'Jasmine Gajra', 'Fresh mogra', [at('earRight', 0.34, 0)]),
  item('vaaki', 'bajuband', 'Vaaki', 'Maharashtra armlet', [at('armRight', 0.46, 0.45)]),
  item('gold-bajuband', 'bajuband', 'Gold Bajuband', 'Upper arm', [at('armRight', 0.42, 0.5)]),
];

export type JewelleryId = string;

export const jewelleryById = (id: string) => JEWELLERY.find((j) => j.id === id);
export const categoryById = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!;
