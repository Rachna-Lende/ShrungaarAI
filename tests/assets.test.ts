import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { LOOK_ASSETS, JEWELLERY_PRODUCTS } from '../src/data/assetManifest.ts';

const publicDir = join(import.meta.dirname, '..', 'public');

test('manifest has exactly 18 unique looks, all verified', () => {
  assert.equal(LOOK_ASSETS.length, 18);
  assert.equal(new Set(LOOK_ASSETS.map((a) => a.path)).size, 18);
  assert.ok(LOOK_ASSETS.every((a) => a.verified));
});

test('every look file exists on disk and is non-trivial', () => {
  for (const a of LOOK_ASSETS) {
    const file = join(publicDir, a.path);
    assert.ok(existsSync(file), `missing ${a.path}`);
    assert.ok(statSync(file).size > 10_000, `too small ${a.path}`);
  }
});

test('both necklace product images exist and are verified', () => {
  assert.equal(JEWELLERY_PRODUCTS.length, 2);
  for (const p of JEWELLERY_PRODUCTS) {
    assert.ok(p.verified, `unverified ${p.path}`);
    assert.ok(existsSync(join(publicDir, p.path)), `missing ${p.path}`);
  }
});
