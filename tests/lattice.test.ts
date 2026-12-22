import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cellSize, mod, nearest, projectAt, visible } from '../src/lib/lattice.ts';

test('mod wraps negative numbers', () => {
  assert.equal(mod(-1, 10), 9);
  assert.equal(mod(20, 10), 0);
});
