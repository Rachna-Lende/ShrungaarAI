import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { LOOK_ASSETS } from '../src/data/assetManifest.ts';
import { GARMENTS } from '../src/data/garments.ts';
import { JEWELLERY } from '../src/data/jewellery.ts';
import { MODELS } from '../src/data/models.ts';
import { resolveLook } from '../src/lib/resolveLook.ts';

test('manifest has one unique look per model x garment x jewellery', () => {
  assert.equal(LOOK_ASSETS.length, MODELS.length * GARMENTS.length * JEWELLERY.length);
  assert.equal(new Set(LOOK_ASSETS.map((a) => a.path)).size, LOOK_ASSETS.length);
});

test('every model + garment + jewellery resolves to its own file name', () => {
  for (const m of MODELS) for (const g of GARMENTS) for (const j of JEWELLERY) {
    const asset = resolveLook(m.id, g.id, j.id);
    assert.ok(asset.path.includes(`/${m.id}/`), `${asset.path} belongs to ${m.id}`);
    assert.ok(asset.path.endsWith(`${m.id}-${g.id}-${j.id}.webp`), asset.path);
  }
});

test('every look marked verified exists on disk', () => {
  for (const a of LOOK_ASSETS.filter((x) => x.verified)) {
    assert.ok(existsSync(new URL(`../public${a.path}`, import.meta.url)), `${a.path} missing`);
  }
});

test('unknown combinations throw instead of falling back', () => {
  assert.throws(() => resolveLook('model-a' as never, 'blue-gown' as never, 'none'));
});
