import { DEFAULT_GARMENT_ID, type GarmentId } from '../data/garments.ts';
import { categoryById, jewelleryById, type JewelleryId } from '../data/jewellery.ts';
import { MODELS, type ModelId } from '../data/models.ts';

/** What can be undone: each model's outfit, and the jewellery box that travels between models. */
export interface Outfit {
  garments: Record<ModelId, GarmentId>;
  worn: readonly JewelleryId[];
}

export interface StudioState extends Outfit {
  /** null until the user has chosen a model on the picker screen */
  activeModelId: ModelId | null;
  past: readonly Outfit[];
  future: readonly Outfit[];
}

export type StudioAction =
  | { type: 'selectModel'; modelId: ModelId }
  | { type: 'changeModel' }
  | { type: 'selectGarment'; garmentId: GarmentId }
  | { type: 'toggleJewellery'; jewelleryId: JewelleryId }
  | { type: 'removeAllJewellery' }
  | { type: 'undo' }
  | { type: 'redo' }
  | { type: 'resetActive' }
  | { type: 'applyLook'; modelId: ModelId; garmentId: GarmentId; worn: readonly JewelleryId[] }
  | { type: 'hydrate'; activeModelId: ModelId | null; garments: Partial<Record<ModelId, GarmentId>>; worn: readonly JewelleryId[] };

const HISTORY_LIMIT = 50;

const defaultGarments = () =>
  Object.fromEntries(MODELS.map((m) => [m.id, DEFAULT_GARMENT_ID])) as Record<ModelId, GarmentId>;

export const initialStudioState = (): StudioState => ({
  activeModelId: null, garments: defaultGarments(), worn: [], past: [], future: [],
});

/** Adds or removes one piece. Other categories are never touched. */
export function toggle(worn: readonly JewelleryId[], id: JewelleryId): readonly JewelleryId[] {
  if (worn.includes(id)) return worn.filter((w) => w !== id);
  const item = jewelleryById(id);
  if (!item) return worn;
  const same = worn.filter((w) => jewelleryById(w)!.category === item.category);
  // A full category swaps out its oldest piece.
  const drop = new Set(same.slice(0, Math.max(0, same.length - categoryById(item.category).max + 1)));
  return [...worn.filter((w) => !drop.has(w)), id];
}

function commit(state: StudioState, next: Outfit): StudioState {
  const before: Outfit = { garments: state.garments, worn: state.worn };
  return { ...state, ...next, past: [...state.past, before].slice(-HISTORY_LIMIT), future: [] };
}

export function studioReducer(state: StudioState, action: StudioAction): StudioState {
  const id = state.activeModelId;
  switch (action.type) {
    case 'selectModel':
      return { ...state, activeModelId: action.modelId };
    case 'changeModel':
      return { ...state, activeModelId: null };
    case 'selectGarment':
      if (!id || state.garments[id] === action.garmentId) return state;
      return commit(state, { garments: { ...state.garments, [id]: action.garmentId }, worn: state.worn });
    case 'toggleJewellery': {
      if (!id) return state;
      const worn = toggle(state.worn, action.jewelleryId);
      return worn === state.worn ? state : commit(state, { garments: state.garments, worn });
    }
    case 'hydrate':
      return { ...state, activeModelId: action.activeModelId, garments: { ...state.garments, ...action.garments }, worn: action.worn };
    case 'applyLook':
      return {
        ...commit(state, { garments: { ...state.garments, [action.modelId]: action.garmentId }, worn: action.worn }),
        activeModelId: action.modelId,
      };
    case 'removeAllJewellery':
      return state.worn.length ? commit(state, { garments: state.garments, worn: [] }) : state;
    case 'resetActive':
      if (!id || (state.garments[id] === DEFAULT_GARMENT_ID && !state.worn.length)) return state;
      return commit(state, { garments: { ...state.garments, [id]: DEFAULT_GARMENT_ID }, worn: [] });
    case 'undo': {
      const prev = state.past.at(-1);
      if (!prev) return state;
      return { ...state, ...prev, past: state.past.slice(0, -1), future: [{ garments: state.garments, worn: state.worn }, ...state.future] };
    }
    case 'redo': {
      const [next, ...future] = state.future;
      if (!next) return state;
      return { ...state, ...next, past: [...state.past, { garments: state.garments, worn: state.worn }], future };
    }
  }
}
