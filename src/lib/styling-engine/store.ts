'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ModelId, GarmentId, JewelleryId, ModelStyle, StudioState } from './types';
import { DEFAULT_STYLE, INITIAL_STATE } from './types';

interface StudioActions {
  setActiveModel: (id: ModelId) => void;
  setGarment: (modelId: ModelId, garmentId: GarmentId) => void;
  setJewellery: (modelId: ModelId, jewelleryId: JewelleryId) => void;
  undo: () => void;
  resetModel: (modelId: ModelId) => void;
  resetBoth: () => void;
  getModelStyle: (modelId: ModelId) => ModelStyle;
}

type FullState = StudioState & StudioActions;

export const useStudioStore = create<FullState>()(
  persist(
    (set, get) => ({
      ...INITIAL_STATE,

      setActiveModel: (id) => set({ activeModel: id }),

      setGarment: (modelId, garmentId) => {
        const prev = get().getModelStyle(modelId);
        set((s) => ({
          history: [...s.history.slice(-19), { modelId, prev }],
          modelA: modelId === 'model_a' ? { ...s.modelA, garmentId } : s.modelA,
          modelB: modelId === 'model_b' ? { ...s.modelB, garmentId } : s.modelB,
        }));
      },

      setJewellery: (modelId, jewelleryId) => {
        const prev = get().getModelStyle(modelId);
        set((s) => ({
          history: [...s.history.slice(-19), { modelId, prev }],
          modelA: modelId === 'model_a' ? { ...s.modelA, jewelleryId } : s.modelA,
          modelB: modelId === 'model_b' ? { ...s.modelB, jewelleryId } : s.modelB,
        }));
      },

      undo: () => {
        const { history } = get();
        if (!history.length) return;
        const last = history[history.length - 1];
        set((s) => ({
          history: s.history.slice(0, -1),
          modelA: last.modelId === 'model_a' ? last.prev : s.modelA,
          modelB: last.modelId === 'model_b' ? last.prev : s.modelB,
        }));
      },

      resetModel: (modelId) =>
        set((s) => ({
          modelA: modelId === 'model_a' ? { ...DEFAULT_STYLE } : s.modelA,
          modelB: modelId === 'model_b' ? { ...DEFAULT_STYLE } : s.modelB,
          history: [],
        })),

      resetBoth: () =>
        set({ modelA: { ...DEFAULT_STYLE }, modelB: { ...DEFAULT_STYLE }, history: [] }),

      getModelStyle: (modelId) => {
        const s = get();
        return modelId === 'model_a' ? s.modelA : s.modelB;
      },
    }),
    {
      name: 'shrungaar-v2-studio',
      partialize: (s) => ({
        modelA: s.modelA,
        modelB: s.modelB,
        activeModel: s.activeModel,
      }),
    }
  )
);
