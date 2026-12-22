import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parse } from '../api/_calendar.js';
import { caption, isSnapshot, layout } from '../src/lib/calendar.ts';

const page = (n: number) => {
  const days = Array.from({ length: n }, (_, i) => new Date(Date.UTC(2025, 11, 21) + i * 86_400_000).toISOString().slice(0, 10));
  // GitHub lists every Sunday first, then every Monday, so the parser has to sort.
  const rows = [0, 1, 2, 3, 4, 5, 6].flatMap((w) => days.filter((d) => new Date(d).getUTCDay() === w));
  return `<h2>\n 1,199\n contributions\n in the last year</h2>${rows.map((d) => `<td class="x" data-date="${d}" id="a" data-level="${Number(d.slice(-1)) % 5}"></td>`).join('')}`;
};

test('reads the calendar in date order', () => {
  const s = parse(page(367), 'someone');
  assert.equal(s.total, 1199);
  assert.equal(s.from, '2025-12-21');
  assert.equal(s.to, '2026-12-22');
  assert.equal(s.levels.length, 367);
  assert.equal(s.levels.slice(0, 5), '12340');
  assert.ok(isSnapshot(s));
});

test('refuses a page it does not understand', () => {
  assert.throws(() => parse('<html>Sign in</html>', 'someone'));
  assert.equal(isSnapshot({ error: 'GitHub is not answering' }), false);
  assert.equal(isSnapshot(null), false);
});

test('puts days in week columns and labels each month', () => {
  const s = parse(page(367), 'someone');
  const { days, months, weeks } = layout(s);
  assert.deepEqual(days[0], { x: 0, y: 0, level: 1 });
  assert.deepEqual({ x: days[8].x, y: days[8].y }, { x: 1, y: 1 });
  assert.equal(weeks, 53);
  assert.equal(months[0].name, 'Jan');
  assert.equal(new Set(months.map((m) => m.x)).size, months.length);
  assert.equal(caption(s), '1,199 contributions in the last year');
});
