import assert from 'node:assert/strict';
import { test } from 'node:test';
import { JEWELLERY } from '../src/data/jewellery.ts';
import { MODELS } from '../src/data/models.ts';
import { combinationId, composeLook } from '../src/lib/composeLook.ts';

test('the combination id ignores the order pieces were chosen in', () => {
  assert.equal(combinationId('model-a', 'white', ['nath', 'jhumka']), combinationId('model-a', 'white', ['jhumka', 'nath']));
  assert.notEqual(combinationId('model-a', 'white', ['nath']), combinationId('model-b', 'white', ['nath']));
});

test('no jewellery, or one photographed necklace, uses the photograph alone', () => {
  for (const worn of [[], ['kundan-choker']]) {
    const look = composeLook('model-a', 'white', worn);
    assert.equal(look.source, 'photo');
    assert.equal(look.layers.length, 0);
  }
});

test('every selected piece is either in the photograph or layered on it', () => {
  const look = composeLook('model-a', 'white', ['kundan-choker', 'emerald-rani-haar', 'jhumka', 'nath']);
  assert.equal(look.source, 'preview');
  assert.ok(look.image.endsWith('model-a-white-emerald-rani-haar.webp'));
  assert.deepEqual([...new Set(look.layers.map((l) => l.jewelleryId))].sort(), ['jhumka', 'kundan-choker', 'nath']);
});

test('anklets under a floor-length skirt are reported as hidden, not drawn', () => {
  const look = composeLook('model-a', 'green-lehenga', ['payal']);
  assert.deepEqual(look.hidden, ['payal']);
  assert.equal(look.layers.length, 0);
});

test('every piece lands inside the photograph on every model', () => {
  for (const m of MODELS) {
    for (const l of composeLook(m.id, 'white', JEWELLERY.map((j) => j.id)).layers) {
      assert.ok(l.left > 0 && l.left < 100 && l.top > 0 && l.top < 100, `${m.id} ${l.key}`);
    }
  }
});
