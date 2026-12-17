'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Garment, Jewellery } from './catalogue';

export interface SavedLook {
  id: string;
  name: string;
  occasion?: string;
  createdAt: number;
  model: ModelConfig;
  garment: GarmentConfig | null;
  jewellery: JewelleryConfig;
  thumbnail?: string;
}

export interface ModelConfig {
  skinToneId: string;
  skinHex: string;
  hairColorId: string;
  hairHex: string;
  hairStyleId: string;
  poseId: string;
  morphTargets: Record<string, number>;
  bodyTypeId?: string;  // 'petite' | 'regular' | 'curvy' | 'fuller'
  heightId?: string;    // 'xs' | 's' | 'm' | 'l' | 'xl'
}

export interface GarmentConfig {
  garmentId: string;
  colors: Record<string, string>;
  patternId: string;
  sizeId: string;
}

export interface JewelleryConfig {
  necklaceId: string | null;
  earringId: string | null;
  maangtikkaId: string | null;
  banglesId: string | null;
  waistbeltId: string | null;
  payalId: string | null;
  ringId: string | null;
  noseId: string | null;
  necklaceColors: Record<string, string>;
  earringColors: Record<string, string>;
}

export interface StudioState {
  // Model
  model: ModelConfig;
  // Active garment
  garment: GarmentConfig | null;
  // Active jewellery
  jewellery: JewelleryConfig;
  // UI
  activeTab: StudioTab;
  activeGarmentCategory: string;
  activeJewelleryCategory: string;
  // Lookbook
  savedLooks: SavedLook[];

  // Actions
  setSkinTone: (id: string, hex: string) => void;
  setHairColor: (id: string, hex: string) => void;
  setHairStyle: (id: string) => void;
  setPose: (id: string) => void;
  setBodyType: (id: string) => void;
  setHeight: (id: string) => void;
  selectGarment: (garment: Garment) => void;
  updateGarmentColor: (regionId: string, color: string) => void;
  setGarmentSize: (sizeId: string) => void;
  setPattern: (patternId: string) => void;
  selectJewellery: (j: Jewellery) => void;
  updateJewelleryColor: (category: string, field: string, color: string) => void;
  removeJewellery: (category: string) => void;
  setMorphTarget: (key: string, value: number) => void;
  setActiveTab: (tab: StudioTab) => void;
  setActiveGarmentCategory: (cat: string) => void;
  setActiveJewelleryCategory: (cat: string) => void;
  saveLook: (name: string, occasion?: string) => void;
  deleteLook: (id: string) => void;
  loadLook: (look: SavedLook) => void;
}

export type StudioTab = 'model' | 'garment' | 'jewellery' | 'beauty' | 'occasions';

const DEFAULT_MODEL: ModelConfig = {
  skinToneId: 'wheatish',
  skinHex: '#D4A87A',
  hairColorId: 'natural_black',
  hairHex: '#1A1008',
  hairStyleId: 'long_straight',
  poseId: 'neutral',
  morphTargets: {},
};

const DEFAULT_JEWELLERY: JewelleryConfig = {
  necklaceId: null,
  earringId: null,
  maangtikkaId: null,
  banglesId: null,
  waistbeltId: null,
  payalId: null,
  ringId: null,
  noseId: null,
  necklaceColors: { metal: '#C5962D', stone: '#E8D5A3' },
  earringColors: { metal: '#C5962D', stone: '#E8D5A3' },
};

export const useStudioStore = create<StudioState>()(
  persist(
    (set, get) => ({
      model: DEFAULT_MODEL,
      garment: null,
      jewellery: DEFAULT_JEWELLERY,
      activeTab: 'garment',
      activeGarmentCategory: 'lehenga',
      activeJewelleryCategory: 'necklace',
      savedLooks: [],

      setSkinTone: (id, hex) =>
        set(s => ({ model: { ...s.model, skinToneId: id, skinHex: hex } })),

      setHairColor: (id, hex) =>
        set(s => ({ model: { ...s.model, hairColorId: id, hairHex: hex } })),

      setHairStyle: (id) =>
        set(s => ({ model: { ...s.model, hairStyleId: id } })),

      setPose: (id) =>
        set(s => ({ model: { ...s.model, poseId: id } })),

      setBodyType: (id) =>
        set(s => ({ model: { ...s.model, bodyTypeId: id } })),

      setHeight: (id) =>
        set(s => ({ model: { ...s.model, heightId: id } })),

      setMorphTarget: (key, value) =>
        set(s => ({ model: { ...s.model, morphTargets: { ...s.model.morphTargets, [key]: value } } })),

      selectGarment: (garment) => {
        const colors: Record<string, string> = {};
        garment.editableRegions.forEach(r => { colors[r.id] = r.currentColor; });
        const defaultSize = garment.sizes?.[2]?.id ?? garment.sizes?.[0]?.id ?? 'm';
        set({ garment: { garmentId: garment.id, colors, patternId: 'solid', sizeId: defaultSize } });
      },

      updateGarmentColor: (regionId, color) =>
        set(s => s.garment
          ? { garment: { ...s.garment, colors: { ...s.garment.colors, [regionId]: color } } }
          : {}),

      setGarmentSize: (sizeId) =>
        set(s => s.garment ? { garment: { ...s.garment, sizeId } } : {}),

      setPattern: (patternId) =>
        set(s => s.garment ? { garment: { ...s.garment, patternId } } : {}),

      selectJewellery: (j) => set(s => {
        const jw = { ...s.jewellery };
        const category = j.category;
        const keyMap: Record<string, keyof JewelleryConfig> = {
          necklace: 'necklaceId', earring: 'earringId',
          maangtikka: 'maangtikkaId', bangles: 'banglesId',
          waistbelt: 'waistbeltId', payal: 'payalId',
          ring: 'ringId', nose: 'noseId',
        };
        const key = keyMap[category];
        if (key) {
          (jw as Record<string, unknown>)[key] =
            (jw as Record<string, unknown>)[key] === j.id ? null : j.id;
          if (category === 'necklace')
            jw.necklaceColors = { metal: j.metalColor, stone: j.stoneColor };
          if (category === 'earring')
            jw.earringColors = { metal: j.metalColor, stone: j.stoneColor };
        }
        return { jewellery: jw };
      }),

      updateJewelleryColor: (category, field, color) =>
        set(s => {
          const jw = { ...s.jewellery };
          if (category === 'necklace') jw.necklaceColors = { ...jw.necklaceColors, [field]: color };
          if (category === 'earring')  jw.earringColors  = { ...jw.earringColors,  [field]: color };
          return { jewellery: jw };
        }),

      removeJewellery: (category) => set(s => {
        const jw = { ...s.jewellery };
        const keyMap: Record<string, keyof JewelleryConfig> = {
          necklace: 'necklaceId', earring: 'earringId',
          maangtikka: 'maangtikkaId', bangles: 'banglesId',
          waistbelt: 'waistbeltId', payal: 'payalId',
          ring: 'ringId', nose: 'noseId',
        };
        const key = keyMap[category];
        if (key) (jw as Record<string, unknown>)[key] = null;
        return { jewellery: jw };
      }),

      setActiveTab: (tab) => set({ activeTab: tab }),
      setActiveGarmentCategory: (cat) => set({ activeGarmentCategory: cat }),
      setActiveJewelleryCategory: (cat) => set({ activeJewelleryCategory: cat }),

      saveLook: (name, occasion) => {
        const s = get();
        const look: SavedLook = {
          id: Date.now().toString(),
          name,
          occasion,
          createdAt: Date.now(),
          model: { ...s.model },
          garment: s.garment ? { ...s.garment, colors: { ...s.garment.colors } } : null,
          jewellery: { ...s.jewellery },
        };
        set(st => ({ savedLooks: [look, ...st.savedLooks] }));
      },

      deleteLook: (id) =>
        set(s => ({ savedLooks: s.savedLooks.filter(l => l.id !== id) })),

      loadLook: (look) =>
        set({ model: look.model, garment: look.garment, jewellery: look.jewellery }),
    }),
    {
      name: 'shrungaar-studio',
      partialize: (s) => ({ model: s.model, savedLooks: s.savedLooks }),
    }
  )
);
