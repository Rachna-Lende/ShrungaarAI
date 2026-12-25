import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MODELS } from '../src/data/models.ts';
import { initialStudioState, studioReducer, type StudioAction, type StudioState } from '../src/lib/studioState.ts';

const [first, second] = MODELS.map((m) => m.id);
const run = (...actions: StudioAction[]): StudioState =>
  actions.reduce(studioReducer, studioReducer(initialStudioState(), { type: 'selectModel', modelId: first }));
const wear = (jewelleryId: string): StudioAction => ({ type: 'toggleJewellery', jewelleryId });

test('pieces from different categories are worn together', () => {
  const set = ['kundan-choker', 'emerald-rani-haar', 'jhumka', 'gold-bangles-left', 'gold-bangles-right', 'nath', 'maang-tikka'];
  assert.deepEqual(run(...set.map(wear)).worn, set);
});

test('tapping a worn piece removes only that piece', () => {
  assert.deepEqual(run(wear('jhumka'), wear('nath'), wear('jhumka')).worn, ['nath']);
});

test('a full category swaps its oldest piece; layering categories take two', () => {
  assert.deepEqual(run(wear('kundan-choker'), wear('thushi')).worn, ['thushi']);
  assert.deepEqual(run(wear('gold-bangles-left'), wear('glass-bangles-left')).worn, ['gold-bangles-left', 'glass-bangles-left']);
  assert.deepEqual(
    run(wear('emerald-rani-haar'), wear('temple-haram'), wear('palakka-mala')).worn,
    ['temple-haram', 'palakka-mala'],
  );
});

test('jewellery stays on when the outfit or the model changes', () => {
  const s = run(
    wear('jhumka'),
    { type: 'selectGarment', garmentId: 'red-saree' },
    { type: 'changeModel' },
    { type: 'selectModel', modelId: second },
  );
  assert.deepEqual(s.worn, ['jhumka']);
  assert.equal(s.garments[first], 'red-saree');
  assert.equal(s.garments[second], 'white');
});

test('remove all can be undone and redone', () => {
  const removed = run(wear('jhumka'), wear('nath'), { type: 'removeAllJewellery' });
  assert.deepEqual(removed.worn, []);
  const undone = studioReducer(removed, { type: 'undo' });
  assert.deepEqual(undone.worn, ['jhumka', 'nath']);
  assert.deepEqual(studioReducer(undone, { type: 'redo' }).worn, []);
});

test('a new choice clears the redo history', () => {
  const s = run(wear('jhumka'), { type: 'undo' }, wear('nath'));
  assert.equal(s.future.length, 0);
  assert.deepEqual(s.worn, ['nath']);
});

test('nothing changes before a model is chosen', () => {
  const s = initialStudioState();
  assert.deepEqual(studioReducer(s, wear('jhumka')), s);
});
