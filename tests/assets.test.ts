import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LOOK_ASSETS, JEWELLERY_PRODUCTS } from '../src/data/assetManifest.ts';
import { GARMENTS } from '../src/data/garments.ts';
import { JEWELLERY } from '../src/data/jewellery.ts';
import { MODELS } from '../src/data/models.ts';

const publicDir = join(import.meta.dirname, '..', 'public');

test('manifest has one unique look per model x garment x jewellery', () => {
  assert.equal(LOOK_ASSETS.length, MODELS.length * GARMENTS.length * JEWELLERY.length);
  assert.equal(new Set(LOOK_ASSETS.map((a) => a.path)).size, LOOK_ASSETS.length);
  assert.ok(LOOK_ASSETS.every((a) => a.verified));
});

test('every look file exists on disk and is non-trivial', () => {
  for (const a of LOOK_ASSETS) {
    const file = join(publicDir, a.path);
    assert.ok(existsSync(file), `missing ${a.path}`);
    assert.ok(statSync(file).size > 10_000, `too small ${a.path}`);
  }
});

test('every necklace product image exist and are verified', () => {
  assert.equal(JEWELLERY_PRODUCTS.length, JEWELLERY.length - 1);
  for (const p of JEWELLERY_PRODUCTS) {
    assert.ok(p.verified, `unverified ${p.path}`);
    assert.ok(existsSync(join(publicDir, p.path)), `missing ${p.path}`);
  }
});
