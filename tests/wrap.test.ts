import assert from 'node:assert/strict';
import { test } from 'node:test';
import edges from '../src/data/silhouette.json' with { type: 'json' };
import { decode } from '../src/lib/scramble.ts';
import { glide, reach, stepAt } from '../src/lib/wrap.ts';

test('text above the portrait comes all the way in', () => {
  assert.equal(reach(edges.left, -0.5), 0);
});

test('text below the portrait stays clear of the shoulders', () => {
  assert.equal(reach(edges.right, 3), edges.right.at(-1));
});

test('text never crosses the outline', () => {
  for (const side of [edges.left, edges.right]) {
    side.forEach((e, i) => assert.ok(glide(side, (i + 0.5) / side.length) >= e, `row ${i}`));
  }
});

test('the kernel steps cover the whole scroll', () => {
  assert.deepEqual([-1, 0, 0.5, 1, 2].map((p) => stepAt(['a', 'b'], p)), ['a', 'a', 'b', 'b', 'b']);
});

test('decoding ends on the real title and never moves a space', () => {
  assert.equal(decode('The room', 1), 'The room');
  assert.equal(decode('The room', 0, () => 0)[3], ' ');
});
