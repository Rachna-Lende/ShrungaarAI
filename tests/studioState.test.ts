import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MODELS } from '../src/data/models.ts';
import { hasLook } from '../src/data/assetManifest.ts';
import { initialStudioState, studioReducer } from '../src/lib/studioState.ts';

const first = MODELS[0].id;
const second = MODELS[1].id;
const start = () => studioReducer(initialStudioState(), { type: 'selectModel', modelId: first });

test('starts with no model chosen and every model in white with no jewellery', () => {
  const s = initialStudioState();
  assert.equal(s.activeModelId, null);
  for (const m of MODELS) assert.deepEqual(s.styles[m.id], { garmentId: 'white', jewelleryId: 'none' });
});

test('styling actions before a model is chosen change nothing', () => {
  const s = initialStudioState();
  assert.deepEqual(studioReducer(s, { type: 'selectGarment', garmentId: 'red-saree' }), s);
});

test('styling one model never changes another, and choices survive switching models', () => {
  let s = start();
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'green-lehenga' });
  s = studioReducer(s, { type: 'selectJewellery', jewelleryId: 'kundan-choker' });
  assert.deepEqual(s.styles[second], { garmentId: 'white', jewelleryId: 'none' });
  s = studioReducer(s, { type: 'changeModel' });
  assert.equal(s.activeModelId, null);
  s = studioReducer(s, { type: 'selectModel', modelId: second });
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'red-saree' });
  assert.deepEqual(s.styles[first], { garmentId: 'green-lehenga', jewelleryId: 'kundan-choker' });
  assert.deepEqual(s.styles[second], { garmentId: 'red-saree', jewelleryId: 'none' });
});

test('garment change keeps jewellery and jewellery change keeps garment', () => {
  let s = start();
  s = studioReducer(s, { type: 'selectJewellery', jewelleryId: 'emerald-rani-haar' });
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'red-saree' });
  assert.deepEqual(s.styles[first], { garmentId: 'red-saree', jewelleryId: 'emerald-rani-haar' });
});

test('reset look only resets the active model', () => {
  let s = start();
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'green-lehenga' });
  s = studioReducer(s, { type: 'selectModel', modelId: second });
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'red-saree' });
  s = studioReducer(s, { type: 'resetActive' });
  assert.equal(s.styles[second].garmentId, 'white');
  assert.equal(s.styles[first].garmentId, 'green-lehenga');
});

test('switching to a garment that lacks the chosen necklace falls back to no necklace', (ctx) => {
  // Find any model where green-lehenga has a necklace look that red-saree lacks (data-driven: coverage grows over time).
  const gap = MODELS.map((m) => m.id).find(
    (id) => hasLook(id, 'green-lehenga', 'kundan-choker') && hasLook(id, 'red-saree', 'none') && !hasLook(id, 'red-saree', 'kundan-choker'),
  );
  if (!gap) return ctx.skip('no model currently has that coverage gap');
  let s = studioReducer(initialStudioState(), { type: 'selectModel', modelId: gap });
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'green-lehenga' });
  s = studioReducer(s, { type: 'selectJewellery', jewelleryId: 'kundan-choker' });
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'red-saree' });
  assert.deepEqual(s.styles[gap], { garmentId: 'red-saree', jewelleryId: 'none' });
});
