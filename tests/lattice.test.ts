import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cellSize, mod, nearest, projectAt, visible } from '../src/lib/lattice.ts';

test('mod wraps negative numbers', () => {
  assert.equal(mod(-1, 10), 9);
  assert.equal(mod(20, 10), 0);
});

test('no project sits next to itself', () => {
  for (const count of [10, 11, 12]) for (let c = -12; c < 12; c++) for (let r = -12; r < 12; r++) {
    const me = projectAt(c, r, count);
    for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) {
      if (dc || dr) assert.notEqual(projectAt(c + dc, r + dr, count), me, `${c},${r}`);
    }
  }
});

test('visible cells cover the whole viewport', () => {
  const l = { cellW: 300, cellH: 240, viewW: 1440, viewH: 860 };
  for (const [x, y] of [[0, 0], [149, -121], [-9999, 12345]]) {
    const v = visible(l, x, y);
    assert.ok((v.c0 - 0.5) * l.cellW <= x - l.viewW / 2);
    assert.ok((v.c1 + 0.5) * l.cellW >= x + l.viewW / 2);
    assert.ok((v.r0 - 0.5) * l.cellH <= y - l.viewH / 2);
    assert.ok((v.r1 + 0.5) * l.cellH >= y + l.viewH / 2);
  }
});

test('nearest cell and tile sizes', () => {
  const l = { cellW: 300, cellH: 240, viewW: 900, viewH: 700 };
  assert.deepEqual(nearest(l, 310, -250), { col: 1, row: -1 });
  assert.ok(cellSize(375, 760).cellW < 375);
  assert.ok(cellSize(1920, 1000).cellW * 2 < 1920);
});
