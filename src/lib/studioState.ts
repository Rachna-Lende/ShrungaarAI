import { DEFAULT_GARMENT_ID, type GarmentId } from '../data/garments.ts';
import { DEFAULT_JEWELLERY_ID, type JewelleryId } from '../data/jewellery.ts';
import { MODELS, type ModelId } from '../data/models.ts';

export interface ModelStyle {
  garmentId: GarmentId;
  jewelleryId: JewelleryId;
}

export interface StudioState {
  /** null until the user has chosen a model on the picker screen */
  activeModelId: ModelId | null;
  styles: Record<ModelId, ModelStyle>;
}

export type StudioAction =
  | { type: 'selectModel'; modelId: ModelId }
  | { type: 'changeModel' }
  | { type: 'selectGarment'; garmentId: GarmentId }
  | { type: 'selectJewellery'; jewelleryId: JewelleryId }
  | { type: 'resetActive' }
  | { type: 'resetAll' };

const defaultStyle = (): ModelStyle => ({ garmentId: DEFAULT_GARMENT_ID, jewelleryId: DEFAULT_JEWELLERY_ID });
const allDefaults = () => Object.fromEntries(MODELS.map((m) => [m.id, defaultStyle()])) as Record<ModelId, ModelStyle>;

export const initialStudioState = (): StudioState => ({ activeModelId: null, styles: allDefaults() });

export function studioReducer(state: StudioState, action: StudioAction): StudioState {
  const id = state.activeModelId;
  switch (action.type) {
    case 'selectModel':
      return { ...state, activeModelId: action.modelId };
    case 'changeModel':
      return { ...state, activeModelId: null };
    case 'selectGarment':
      return id ? { ...state, styles: { ...state.styles, [id]: { ...state.styles[id], garmentId: action.garmentId } } } : state;
    case 'selectJewellery':
      return id ? { ...state, styles: { ...state.styles, [id]: { ...state.styles[id], jewelleryId: action.jewelleryId } } } : state;
    case 'resetActive':
      return id ? { ...state, styles: { ...state.styles, [id]: defaultStyle() } } : state;
    case 'resetAll':
      return { ...state, styles: allDefaults() };
  }
}
