import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cellSize, mod, nearest, projectAt, visible } from '../src/lib/lattice.ts';

test('mod wraps negative numbers', () => {
  assert.equal(mod(-1, 10), 9);
  assert.equal(mod(20, 10), 0);
});

test('no project sits next to itself', () => {
  for (let c = -12; c < 12; c++) for (let r = -12; r < 12; r++) {
    const me = projectAt(c, r, 10);
    for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) {
      if (dc || dr) assert.notEqual(projectAt(c + dc, r + dr, 10), me, `${c},${r}`);
    }
  }
});
