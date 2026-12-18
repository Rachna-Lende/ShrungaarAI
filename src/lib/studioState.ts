import { DEFAULT_GARMENT_ID, type GarmentId } from '../data/garments.ts';
import { DEFAULT_JEWELLERY_ID, type JewelleryId } from '../data/jewellery.ts';
import { DEFAULT_MODEL_ID, type ModelId } from '../data/models.ts';

export interface ModelStyle {
  garmentId: GarmentId;
  jewelleryId: JewelleryId;
}

export interface StudioState {
  activeModelId: ModelId;
  styles: Record<ModelId, ModelStyle>;
}

export type StudioAction =
  | { type: 'selectModel'; modelId: ModelId }
  | { type: 'selectGarment'; garmentId: GarmentId }
  | { type: 'selectJewellery'; jewelleryId: JewelleryId }
  | { type: 'resetActive' }
  | { type: 'resetAll' };

const defaultStyle = (): ModelStyle => ({ garmentId: DEFAULT_GARMENT_ID, jewelleryId: DEFAULT_JEWELLERY_ID });

export const initialStudioState = (): StudioState => ({
  activeModelId: DEFAULT_MODEL_ID,
  styles: { 'model-a': defaultStyle(), 'model-b': defaultStyle() },
});

export function studioReducer(state: StudioState, action: StudioAction): StudioState {
  const id = state.activeModelId;
  switch (action.type) {
    case 'selectModel':
      return { ...state, activeModelId: action.modelId };
    case 'selectGarment':
      return { ...state, styles: { ...state.styles, [id]: { ...state.styles[id], garmentId: action.garmentId } } };
    case 'selectJewellery':
      return { ...state, styles: { ...state.styles, [id]: { ...state.styles[id], jewelleryId: action.jewelleryId } } };
    case 'resetActive':
      return { ...state, styles: { ...state.styles, [id]: defaultStyle() } };
    case 'resetAll':
      return { ...state, styles: { 'model-a': defaultStyle(), 'model-b': defaultStyle() } };
  }
}
