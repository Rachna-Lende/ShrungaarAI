import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LOOK_ASSETS, garmentsFor, hasLook, modelsWithBase } from '../src/data/assetManifest.ts';
import { GARMENTS } from '../src/data/garments.ts';
import { JEWELLERY } from '../src/data/jewellery.ts';
import { MODELS } from '../src/data/models.ts';

const publicDir = join(import.meta.dirname, '..', 'public');

test('look paths are unique and every look file exists and is non-trivial', () => {
  assert.equal(new Set(LOOK_ASSETS.map((a) => a.path)).size, LOOK_ASSETS.length);
  for (const a of LOOK_ASSETS) {
    const file = join(publicDir, a.path);
    assert.ok(existsSync(file), `missing ${a.path}`);
    assert.ok(statSync(file).size > 10_000, `too small ${a.path}`);
  }
});

test('every model has a base look and every shown garment has a photograph', () => {
  assert.equal(modelsWithBase().length, MODELS.length, 'a model has no white/none base look');
  for (const m of MODELS) {
    for (const g of garmentsFor(m.id)) assert.ok(hasLook(m.id, g.id, 'none'));
  }
  assert.ok(GARMENTS.length > 0);
});

test('every jewellery piece has its artwork', () => {
  for (const j of JEWELLERY) assert.ok(existsSync(join(publicDir, j.art)), `missing ${j.art}`);
});
