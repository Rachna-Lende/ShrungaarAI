import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BRIDAL_LOOKS } from '../src/data/bridal.ts';
import { isGarment, cleanWorn } from '../src/lib/looks.ts';

test('every bridal look can be worn exactly as listed', () => {
  assert.equal(new Set(BRIDAL_LOOKS.map((l) => l.id)).size, BRIDAL_LOOKS.length);
  for (const look of BRIDAL_LOOKS) {
    assert.ok(isGarment(look.garmentId), look.id);
    // cleanWorn drops unknown pieces and applies category limits, so nothing may change.
    assert.deepEqual(cleanWorn(look.worn), look.worn, look.id);
  }
});
