import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyAdjusts, NO_ADJUST, nudge } from '../src/lib/adjust.ts';
import { composeLook } from '../src/lib/composeLook.ts';

test('an adjustment moves only that piece on that model, within limits', () => {
  const look = composeLook('model-a', 'white', ['nath', 'jhumka']);
  const moved = applyAdjusts(look, 'model-a', { 'model-a:nath': { dx: 1, dy: 0, scale: 1 } });
  moved.layers.forEach((l, i) => assert.equal(l.left - look.layers[i].left > 0.5, l.jewelleryId === 'nath'));
  assert.deepEqual(applyAdjusts(look, 'model-b', { 'model-a:nath': { dx: 1, dy: 0, scale: 1 } }).layers, look.layers);
  assert.equal(nudge(NO_ADJUST, { dx: 99, scale: 99 }).dx, 8);
});
