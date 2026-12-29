import { BRIDAL_LOOKS, type BridalLook } from '../data/bridal.ts';
import { coloursFor, GARMENTS, type GarmentInfo } from '../data/garments.ts';
import type { JewelleryId } from '../data/jewellery.ts';
import type { ModelId } from '../data/models.ts';
import { cleanWorn, type Look } from './looks.ts';

export type Jewels = 'minimal' | 'balanced' | 'full';

export interface Answers {
  modelId: ModelId;
  /** A BRIDAL_LOOKS id, or '' for no preference. */
  tradition: string;
  occasion: string;
  colour: string;
  jewels: Jewels | '';
  lightFabric: boolean;
}

export interface Suggestion extends Look {
  title: 'Heritage Classic' | 'Contemporary Elegance' | 'Personal Signature';
  why: string;
}

export const OCCASIONS = ['Wedding ceremony', 'Reception', 'Sangeet', 'Mehendi', 'Haldi', 'Engagement', 'Civil or intimate wedding', 'Anniversary'] as const;

const SETS: Record<Jewels, readonly string[]> = {
  minimal: ['jhumka', 'kundan-bracelet'],
  balanced: ['kundan-choker', 'jhumka', 'maang-tikka', 'gold-bangles-left', 'gold-bangles-right'],
  full: ['kundan-choker', 'emerald-rani-haar', 'maang-tikka', 'nath', 'jhumka', 'gold-bangles-left', 'gold-bangles-right', 'gold-kamarband'],
};

// Pre-wedding functions involve dancing, turmeric or henna, so suggest less to manage.
const LIGHTER: readonly string[] = ['Mehendi', 'Haldi', 'Sangeet'];

const garment = (id: string) => GARMENTS.find((g) => g.id === id)!;

/** Three complete looks, chosen only from what she asked for. Skin tone and body shape play no part. */
export function suggest(a: Answers): Suggestion[] {
  const hasColour = (g: GarmentInfo) => !a.colour || coloursFor(a.modelId, g).includes(a.colour);
  const score = (g: GarmentInfo) => (a.colour && hasColour(g) ? 4 : 0) + (a.lightFabric && g.fabric === 'Cotton' ? 2 : 0);
  const best = <T,>(list: readonly T[], of: (item: T) => number) => [...list].sort((x, y) => of(y) - of(x))[0];
  const colourNote = (g: GarmentInfo) => (a.colour ? (hasColour(g) ? ` It includes ${a.colour.toLowerCase()}.` : ` We have no ${a.colour.toLowerCase()} version of it.`) : '');

  const traditions = BRIDAL_LOOKS.filter((l) => l.id !== 'fusion');
  const classic: BridalLook = traditions.find((l) => l.id === a.tradition) ?? best(traditions, (l) => score(garment(l.garmentId)));
  const jewels: Jewels = a.jewels || (LIGHTER.includes(a.occasion) ? 'minimal' : 'balanced');

  const others = GARMENTS.filter((g) => g.id !== 'white' && g.id !== classic.garmentId);
  const modern = best(others, (g) => score(g) + (g.id === 'green-lehenga' ? 3 : g.type === 'Lehenga' ? 1 : 0));
  const signature = best(others.filter((g) => g.id !== modern.id), score);
  const own: Jewels = a.jewels || (LIGHTER.includes(a.occasion) ? 'balanced' : 'full');

  const look = (garmentId: GarmentInfo['id'], worn: readonly string[]) => ({ modelId: a.modelId, garmentId, worn: cleanWorn(worn) as readonly JewelleryId[] });
  return [
    { title: 'Heritage Classic', ...look(classic.garmentId, classic.worn), why: `The full ${classic.name} starting look from ${classic.region}.${colourNote(garment(classic.garmentId))}` },
    { title: 'Contemporary Elegance', ...look(modern.id, ['emerald-rani-haar', ...SETS[jewels === 'full' ? 'balanced' : 'minimal']]), why: `${modern.name} with a lighter set of jewellery.${colourNote(modern)}` },
    { title: 'Personal Signature', ...look(signature.id, SETS[own]), why: `${signature.name} with ${own} jewellery${a.occasion ? `, for your ${a.occasion.toLowerCase()}` : ''}.${colourNote(signature)}` },
  ];
}
