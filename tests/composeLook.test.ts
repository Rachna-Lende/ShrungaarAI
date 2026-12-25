import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GARMENTS } from '../src/data/garments.ts';
import { JEWELLERY } from '../src/data/jewellery.ts';
import { MODELS } from '../src/data/models.ts';
import { combinationId, composeLook } from '../src/lib/composeLook.ts';

test('the combination id ignores the order pieces were chosen in', () => {
  assert.equal(combinationId('model-a', 'white', ['nath', 'jhumka']), combinationId('model-a', 'white', ['jhumka', 'nath']));
  assert.notEqual(combinationId('model-a', 'white', ['nath']), combinationId('model-b', 'white', ['nath']));
});

test('only the chosen pieces are shown, on every model and outfit', () => {
  const sets = [['kundan-choker'], ['emerald-rani-haar', 'temple-haram', 'payal'], JEWELLERY.map((j) => j.id)];
  for (const m of MODELS) {
    for (const g of GARMENTS) {
      assert.ok(composeLook(m.id, g.id, []).image.endsWith('-none.webp'));
      for (const worn of sets) {
        const look = composeLook(m.id, g.id, worn);
        assert.ok(look.image.endsWith('-none.webp'), 'no necklace may be baked into the photograph');
        assert.deepEqual([...new Set(look.layers.map((l) => l.jewelleryId))].sort(), [...worn].sort());
      }
    }
  }
});

test('pieces sharing a wrist or neck do not sit on top of each other', () => {
  const look = composeLook('model-a', 'white', ['gold-bangles-left', 'glass-bangles-left', 'kundan-bracelet', 'temple-haram', 'palakka-mala']);
  const spots = look.layers.map((l) => `${l.left}|${l.top}|${l.originY}|${l.width}`);
  assert.equal(new Set(spots).size, spots.length);
});

test('every piece lands inside the photograph on every model', () => {
  for (const m of MODELS) {
    for (const l of composeLook(m.id, 'white', JEWELLERY.map((j) => j.id)).layers) {
      assert.ok(l.left > 0 && l.left < 100 && l.top > 0 && l.top < 100, `${m.id} ${l.key}`);
    }
  }
});
