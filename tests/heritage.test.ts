import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { BRIDAL_LOOKS } from '../src/data/bridal.ts';
import { REGIONS } from '../src/data/heritage.ts';
import { MODELS } from '../src/data/models.ts';

test('every region has a look, sources and a picture for every model', () => {
  assert.equal(new Set(REGIONS.map((r) => r.slug)).size, REGIONS.length);
  for (const region of REGIONS) {
    const look = BRIDAL_LOOKS.find((l) => l.id === region.lookId);
    assert.ok(look, region.slug);
    assert.ok(region.sources.length, region.slug);
    for (const m of MODELS) assert.ok(existsSync(`public/assets/thumbs/${m.id}-${look.garmentId}.webp`), `${m.id} ${look.garmentId}`);
  }
});
