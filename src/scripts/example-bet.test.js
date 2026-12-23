import { test } from 'node:test';
import assert from 'node:assert/strict';
import { legs, matchesWhereAllLanded } from './example-bet.js';

const count = (...ids) => matchesWhereAllLanded(ids).filter(Boolean).length;
const all = legs.map(({ id }) => id);

test('each leg on its own landed in 7 of the 10 matches', () => {
  assert.deepEqual(all.map((id) => count(id)), [7, 7, 7]);
});

test('all three landed together in only 2, as in the screenshots', () => {
  assert.equal(count(...all), 2);
});

test('adding a leg never makes the bet more likely', () => {
  for (const id of all) {
    for (const other of all.filter((o) => o !== id)) {
      assert.ok(count(id, other) <= count(id));
      assert.ok(count(...all) <= count(id, other));
    }
  }
});

test('with no legs chosen, no match counts as landed', () => {
  assert.deepEqual(matchesWhereAllLanded([]), Array(10).fill(false));
});
