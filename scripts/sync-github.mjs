// Usage: npm run sync:github
// Refreshes the snapshot the page is built with. Vercel runs it before every build.
import { writeFile } from 'node:fs/promises';
import { calendar } from '../api/_calendar.js';

const snapshot = await calendar('Rabah-boucenna');
await writeFile(new URL('../src/data/contributions.json', import.meta.url), `${JSON.stringify(snapshot)}\n`);
console.log(`${snapshot.total} contributions, ${snapshot.from} to ${snapshot.to}`);
