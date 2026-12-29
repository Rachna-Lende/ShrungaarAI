import type { ComposedLook } from './composeLook.ts';

/** A visitor's correction to one piece on one model: offsets in percent of the photo, and a size factor. */
export interface Adjust {
  dx: number;
  dy: number;
  scale: number;
}

export type Adjusts = Record<string, Adjust>;

export const NO_ADJUST: Adjust = { dx: 0, dy: 0, scale: 1 };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(v * 100) / 100));

export const nudge = (a: Adjust, by: Partial<Adjust>): Adjust => ({
  dx: clamp(a.dx + (by.dx ?? 0), -8, 8),
  dy: clamp(a.dy + (by.dy ?? 0), -8, 8),
  scale: clamp(a.scale * (by.scale ?? 1), 0.6, 1.6),
});

export const applyAdjusts = (look: ComposedLook, modelId: string, all: Adjusts): ComposedLook => ({
  ...look,
  layers: look.layers.map((l) => {
    const a = all[`${modelId}:${l.jewelleryId}`];
    return a ? { ...l, left: l.left + a.dx, top: l.top + a.dy, width: l.width * a.scale } : l;
  }),
});
