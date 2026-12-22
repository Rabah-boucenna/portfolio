import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linePath, scale } from '../src/lib/chart.ts';
import { algiersTime } from '../src/lib/time.ts';

test('scale maps both ends and flips', () => {
  const y = scale(80, 120, 400, 0);
  assert.equal(y(80), 400);
  assert.equal(y(120), 0);
  assert.equal(linePath([[0, 1.234], [2, 3]]), 'M0 1.2L2 3');
});

test('Algiers is UTC+1 in winter and summer', () => {
  assert.equal(algiersTime(new Date('2026-01-10T10:00:00Z')), '11:00:00');
  assert.equal(algiersTime(new Date('2026-07-10T10:00:00Z')), '11:00:00');
});
