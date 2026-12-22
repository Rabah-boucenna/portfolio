// Usage: npm run sync:github
import { writeFile } from 'node:fs/promises';

const user = 'Rabah-boucenna';
const res = await fetch(`https://github.com/users/${user}/contributions`);
if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
const html = await res.text();

const days = [...html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*data-level="(\d)"/g)]
  .map((m) => ({ date: m[1], level: m[2] }))
  .sort((a, b) => a.date.localeCompare(b.date));
const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replaceAll(',', '');
if (days.length < 300 || !total) throw new Error('The calendar markup changed. Snapshot left as it was.');

const snapshot = { user, total: Number(total), from: days[0].date, to: days.at(-1).date, levels: days.map((d) => d.level).join('') };
await writeFile(new URL('../src/data/contributions.json', import.meta.url), `${JSON.stringify(snapshot)}\n`);
console.log(`${total} contributions, ${snapshot.from} to ${snapshot.to}`);
