import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LOOK_ASSETS } from '../src/data/assetManifest.ts';
import { resolveLook } from '../src/lib/resolveLook.ts';

test('every registered look resolves to its own file name', () => {
  for (const a of LOOK_ASSETS) {
    const r = resolveLook(a.modelId, a.garmentId, a.jewelleryId);
    assert.ok(r.path.includes(`/${a.modelId}/`));
    assert.ok(r.path.endsWith(`${a.modelId}-${a.garmentId}-${a.jewelleryId}.webp`), r.path);
  }
});

test('unknown or ungenerated combinations throw instead of falling back', () => {
  assert.throws(() => resolveLook('model-a' as never, 'blue-gown' as never, 'none'));
});
