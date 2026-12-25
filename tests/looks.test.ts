import assert from 'node:assert/strict';
import { test } from 'node:test';
import { coloursFor, GARMENTS } from '../src/data/garments.ts';
import { MODELS } from '../src/data/models.ts';
import { cleanWorn, decodeLook, encodeLook, parseSaved } from '../src/lib/looks.ts';
import { matches } from '../src/lib/search.ts';

test('a share code brings back the same look', () => {
  const look = { modelId: 'model-b', garmentId: 'red-saree', worn: ['jhumka', 'nath'] } as const;
  assert.deepEqual(decodeLook(encodeLook(look)), look);
});

test('bad share codes and stored data are ignored', () => {
  assert.equal(decodeLook('nobody_red-saree'), null);
  assert.equal(decodeLook(null), null);
  assert.deepEqual(cleanWorn(['jhumka', 'jhumka', 'unknown', 7, 'kundan-choker', 'thushi']), ['jhumka', 'thushi']);
  assert.deepEqual(parseSaved([{ id: 1 }, null, 'x']), []);
  assert.equal(parseSaved([{ id: 'a', name: 'n', modelId: 'model-a', garmentId: 'white', worn: ['nope'] }])[0].worn.length, 0);
});

test('search needs every word, and every model has colours for every outfit', () => {
  assert.ok(matches('green silk', 'Emerald Lehenga', ['Green'], 'Silk'));
  assert.ok(!matches('green cotton', 'Emerald Lehenga', ['Green'], 'Silk'));
  for (const m of MODELS) for (const g of GARMENTS) assert.ok(coloursFor(m.id, g).length > 0);
});
