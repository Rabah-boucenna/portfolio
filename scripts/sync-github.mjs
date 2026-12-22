// Usage: npm run sync:github
import { writeFile } from 'node:fs/promises';

const user = 'Rabah-boucenna';
const res = await fetch(`https://github.com/users/${user}/contributions`);
if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
const html = await res.text();
