/** Reads the contribution calendar GitHub shows on a public profile. Needs no token. */
export function parse(html, user) {
  const days = [...html.matchAll(/<td[^>]*data-date="([\d-]+)"[^>]*data-level="(\d)"/g)]
    .map((m) => ({ date: m[1], level: m[2] }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const total = html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replaceAll(',', '');
  if (days.length < 300 || !total) throw new Error('The calendar markup changed');
  return { user, total: Number(total), from: days[0].date, to: days.at(-1).date, levels: days.map((d) => d.level).join('') };
}

export async function calendar(user) {
  const res = await fetch(`https://github.com/users/${user}/contributions`, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  return parse(await res.text(), user);
}
