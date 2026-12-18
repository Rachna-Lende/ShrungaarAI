import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initialStudioState, studioReducer } from '../src/lib/studioState.ts';

test('starts with Model A active and both models in white with no jewellery', () => {
  const s = initialStudioState();
  assert.equal(s.activeModelId, 'model-a');
  for (const id of ['model-a', 'model-b'] as const) {
    assert.deepEqual(s.styles[id], { garmentId: 'white', jewelleryId: 'none' });
  }
});

test('styling one model never changes the other', () => {
  let s = initialStudioState();
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'green-lehenga' });
  s = studioReducer(s, { type: 'selectJewellery', jewelleryId: 'kundan-choker' });
  assert.deepEqual(s.styles['model-b'], { garmentId: 'white', jewelleryId: 'none' });
  s = studioReducer(s, { type: 'selectModel', modelId: 'model-b' });
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'red-saree' });
  assert.deepEqual(s.styles['model-a'], { garmentId: 'green-lehenga', jewelleryId: 'kundan-choker' });
  assert.deepEqual(s.styles['model-b'], { garmentId: 'red-saree', jewelleryId: 'none' });
});

test('garment change keeps jewellery and jewellery change keeps garment', () => {
  let s = initialStudioState();
  s = studioReducer(s, { type: 'selectJewellery', jewelleryId: 'emerald-rani-haar' });
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'red-saree' });
  assert.deepEqual(s.styles['model-a'], { garmentId: 'red-saree', jewelleryId: 'emerald-rani-haar' });
  s = studioReducer(s, { type: 'selectJewellery', jewelleryId: 'kundan-choker' });
  assert.deepEqual(s.styles['model-a'], { garmentId: 'red-saree', jewelleryId: 'kundan-choker' });
});

test('reset active only resets the active model; reset all resets both', () => {
  let s = initialStudioState();
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'green-lehenga' });
  s = studioReducer(s, { type: 'selectModel', modelId: 'model-b' });
  s = studioReducer(s, { type: 'selectGarment', garmentId: 'red-saree' });
  s = studioReducer(s, { type: 'resetActive' });
  assert.equal(s.styles['model-b'].garmentId, 'white');
  assert.equal(s.styles['model-a'].garmentId, 'green-lehenga');
  s = studioReducer(s, { type: 'resetAll' });
  assert.equal(s.styles['model-a'].garmentId, 'white');
});
