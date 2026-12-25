import type { AnchorPoint } from './jewellery.ts';
import type { ModelId } from './models.ts';

export interface ModelAnchors {
  /** Face width as a fraction of the photograph width; all artwork is sized from it. */
  face: number;
  /** [x, y] as fractions of the photograph. */
  points: Record<AnchorPoint, readonly [number, number]>;
  /** Wrist width (fraction of photo width) and forearm tilt, so bangles fit. */
  wrists?: Record<'wristLeft' | 'wristRight', { width: number; tilt: number }>;
}

type P = readonly [number, number];
type Wrist = readonly [number, number, number, number];

// Head points were read from a 2x crop starting at x=312; body points from a 1/1.5 view. Photos are 1024x1536.
const head = ([x, y]: P): P => [(312 + x / 2) / 1024, y / 2 / 1536];
const body = ([x, y]: P): P => [(x * 1.5) / 1024, (y * 1.5) / 1536];

interface Measured {
  face: number; hairline: P; forehead: P; nose: P; earL: P; earR: P; neck: P;
  wristViewerL: P; wristViewerR: P; finger: P; waist: P; ankleViewerL: P; ankleViewerR: P; arm: P;
}

// "Left" means her left, which is on the viewer's right.
const anchors = (m: Measured): ModelAnchors => ({
  face: m.face / 2 / 1024,
  points: {
    hairline: head(m.hairline),
    forehead: head(m.forehead),
    nose: head(m.nose),
    earRight: head(m.earL),
    earLeft: head(m.earR),
    neck: head(m.neck),
    hairSide: head([m.earL[0] + 20, m.hairline[1] + 45]),
    armRight: body(m.arm),
    wristRight: body(m.wristViewerL),
    wristLeft: body(m.wristViewerR),
    fingerLeft: body(m.finger),
    waist: body(m.waist),
    ankleRight: body(m.ankleViewerL),
    ankleLeft: body(m.ankleViewerR),
  },
});

// Earlobes and wrists measured on 5x crops, in photograph pixels: ears [x, y], wrists [x, y, width, tilt in degrees].
const FINE: Record<ModelId, { earRight: P; earLeft: P; wristRight: Wrist; wristLeft: Wrist }> = {
  'model-a': { earRight: [433,165], earLeft: [556,167], wristRight: [262, 763, 42, 6], wristLeft: [727, 763, 41, -4] },
  'model-b': { earRight: [455,154], earLeft: [572,154], wristRight: [284, 755, 33, 11], wristLeft: [711, 755, 34, -10] },
  'model-c': { earRight: [421,164], earLeft: [545,164], wristRight: [312, 763, 43, 0], wristLeft: [654, 763, 43, 0] },
  'model-d': { earRight: [455,166], earLeft: [569,162], wristRight: [324, 763, 41, 0], wristLeft: [686, 763, 37, 7] },
  'model-e': { earRight: [442,155], earLeft: [577,154], wristRight: [301, 770, 44, 3], wristLeft: [711, 770, 45, -2] },
  'model-f': { earRight: [440,170], earLeft: [566,175], wristRight: [266, 770, 47, 3], wristLeft: [734, 770, 48, -2] },
  'model-g': { earRight: [472,175], earLeft: [588,171], wristRight: [331, 763, 38, 2], wristLeft: [706, 763, 37, -2] },
  'model-h': { earRight: [442,170], earLeft: [576,159], wristRight: [292, 763, 45, 6], wristLeft: [734, 763, 40, -4] },
  'model-i': { earRight: [439,164], earLeft: [577,168], wristRight: [337, 770, 41, 4], wristLeft: [689, 770, 38, -2] },
};

const refine = (id: ModelId, a: ModelAnchors): ModelAnchors => {
  const f = FINE[id];
  const at = ([x, y]: readonly number[]): P => [x / 1024, y / 1536];
  return {
    face: a.face,
    points: { ...a.points, earRight: at(f.earRight), earLeft: at(f.earLeft), wristRight: at(f.wristRight), wristLeft: at(f.wristLeft) },
    wrists: {
      wristRight: { width: f.wristRight[2] / 1024, tilt: f.wristRight[3] },
      wristLeft: { width: f.wristLeft[2] / 1024, tilt: f.wristLeft[3] },
    },
  };
};

const MEASURED: Record<ModelId, ModelAnchors> = {
  'model-a': anchors({ face: 240, hairline: [372, 140], forehead: [372, 178], nose: [392, 322], earL: [236, 318], earR: [492, 316], neck: [371, 478], wristViewerL: [180, 515], wristViewerR: [483, 515], finger: [488, 572], waist: [325, 420], ankleViewerL: [272, 950], ankleViewerR: [367, 950], arm: [205, 320] }),
  'model-b': anchors({ face: 225, hairline: [400, 120], forehead: [400, 162], nose: [422, 300], earL: [284, 298], earR: [524, 296], neck: [400, 478], wristViewerL: [191, 510], wristViewerR: [473, 510], finger: [478, 568], waist: [340, 405], ankleViewerL: [292, 970], ankleViewerR: [347, 970], arm: [232, 300] }),
  'model-c': anchors({ face: 235, hairline: [353, 138], forehead: [352, 175], nose: [368, 325], earL: [212, 320], earR: [466, 322], neck: [346, 478], wristViewerL: [210, 515], wristViewerR: [435, 515], finger: [438, 572], waist: [322, 420], ankleViewerL: [302, 955], ankleViewerR: [347, 955], arm: [222, 320] }),
  'model-d': anchors({ face: 220, hairline: [400, 135], forehead: [400, 172], nose: [418, 305], earL: [292, 308], earR: [514, 302], neck: [403, 465], wristViewerL: [220, 515], wristViewerR: [452, 515], finger: [455, 572], waist: [340, 405], ankleViewerL: [295, 955], ankleViewerR: [373, 955], arm: [232, 310] }),
  'model-e': anchors({ face: 260, hairline: [400, 118], forehead: [398, 168], nose: [416, 315], earL: [268, 295], earR: [540, 292], neck: [400, 475], wristViewerL: [203, 520], wristViewerR: [469, 520], finger: [475, 578], waist: [345, 420], ankleViewerL: [302, 960], ankleViewerR: [357, 960], arm: [222, 320] }),
  'model-f': anchors({ face: 250, hairline: [375, 142], forehead: [375, 188], nose: [395, 325], earL: [262, 320], earR: [508, 320], neck: [377, 478], wristViewerL: [180, 520], wristViewerR: [490, 520], finger: [494, 578], waist: [333, 420], ankleViewerL: [297, 960], ankleViewerR: [363, 960], arm: [195, 320] }),
  'model-g': anchors({ face: 222, hairline: [434, 152], forehead: [434, 190], nose: [452, 325], earL: [314, 325], earR: [556, 322], neck: [440, 476], wristViewerL: [222, 515], wristViewerR: [466, 515], finger: [469, 572], waist: [345, 410], ankleViewerL: [300, 960], ankleViewerR: [370, 960], arm: [225, 310] }),
  'model-h': anchors({ face: 260, hairline: [390, 105], forehead: [390, 156], nose: [414, 302], earL: [262, 282], earR: [524, 272], neck: [418, 470], wristViewerL: [193, 515], wristViewerR: [489, 515], finger: [492, 572], waist: [342, 420], ankleViewerL: [312, 958], ankleViewerR: [359, 958], arm: [205, 320] }),
  'model-i': anchors({ face: 240, hairline: [390, 126], forehead: [390, 172], nose: [407, 320], earL: [272, 308], earR: [524, 305], neck: [395, 462], wristViewerL: [228, 520], wristViewerR: [460, 520], finger: [464, 576], waist: [343, 420], ankleViewerL: [315, 960], ankleViewerR: [360, 960], arm: [233, 320] }),
};

export const ANCHORS = Object.fromEntries(
  (Object.keys(MEASURED) as ModelId[]).map((id) => [id, refine(id, MEASURED[id])]),
) as Record<ModelId, ModelAnchors>;
