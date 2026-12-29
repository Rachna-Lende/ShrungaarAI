import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BRIDAL_LOOKS } from '../src/data/bridal.ts';
import { MODELS } from '../src/data/models.ts';
import { cleanWorn } from '../src/lib/looks.ts';
import { daysUntil } from '../src/lib/planner.ts';
import { OCCASIONS, suggest, type Answers } from '../src/lib/stylist.ts';

const base: Answers = { modelId: 'model-a', tradition: '', occasion: '', colour: '', jewels: '', lightFabric: false };

test('every answer set gives three different, wearable looks', () => {
  for (const m of MODELS) for (const tradition of ['', ...BRIDAL_LOOKS.map((l) => l.id)]) for (const occasion of ['', ...OCCASIONS]) {
    const looks = suggest({ ...base, modelId: m.id, tradition, occasion });
    assert.equal(new Set(looks.map((l) => l.garmentId)).size, 3, `${m.id} ${tradition} ${occasion}`);
    for (const l of looks) assert.deepEqual(cleanWorn(l.worn), l.worn);
  }
});

test('the chosen tradition leads', () => {
  assert.equal(suggest({ ...base, tradition: 'punjabi' })[0].garmentId, 'punjabi-phulkari');
});

test('days until the wedding', () => {
  assert.equal(daysUntil('2027-01-01', new Date(2026, 11, 29)), 3);
  assert.equal(daysUntil('', new Date()), null);
});
