import type { AnchorPoint } from './jewellery.ts';
import type { ModelId } from './models.ts';

export interface ModelAnchors {
  /** Face width as a fraction of the photograph width; all artwork is sized from it. */
  face: number;
  /** [x, y] as fractions of the photograph. */
  points: Record<AnchorPoint, readonly [number, number]>;
}

type P = readonly [number, number];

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

export const ANCHORS: Record<ModelId, ModelAnchors> = {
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
