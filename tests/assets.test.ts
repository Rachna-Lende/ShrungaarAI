import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { JEWELLERY_PRODUCTS, LOOK_ASSETS, garmentsFor, hasLook, jewelleryFor, modelsWithBase } from '../src/data/assetManifest.ts';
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

test('every model has a base look and every shown garment/necklace has a photograph', () => {
  assert.equal(modelsWithBase().length, MODELS.length, 'a model has no white/none base look');
  for (const m of MODELS) {
    for (const g of garmentsFor(m.id)) {
      assert.ok(hasLook(m.id, g.id, 'none'));
      for (const j of jewelleryFor(m.id, g.id)) assert.ok(hasLook(m.id, g.id, j.id));
    }
  }
  assert.ok(GARMENTS.length > 0 && JEWELLERY.length > 0);
});

test('every necklace product image exists', () => {
  assert.equal(JEWELLERY_PRODUCTS.length, JEWELLERY.length - 1);
  for (const p of JEWELLERY_PRODUCTS) assert.ok(existsSync(join(publicDir, p.path)), `missing ${p.path}`);
});
