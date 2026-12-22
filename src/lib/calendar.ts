/** Lays a year of GitHub activity out as columns of weeks, Sunday first. */
export interface Snapshot { user: string; total: number; from: string; to: string; levels: string }
export interface Day { x: number; y: number; level: number }
export interface Month { x: number; name: string }

const DAY = 86_400_000;
const start = (s: Snapshot) => Date.parse(`${s.from}T00:00:00Z`);

export function layout(s: Snapshot): { days: Day[]; months: Month[]; weeks: number } {
  const lead = new Date(start(s)).getUTCDay();
  const days = [...s.levels].map((l, i) => ({ x: Math.floor((i + lead) / 7), y: (i + lead) % 7, level: Number(l) }));
  const weeks = days.at(-1)!.x + 1;
  const months: Month[] = [];
  days.forEach(({ x }, i) => {
    const d = new Date(start(s) + i * DAY);
    if (d.getUTCDate() !== 1) return;
    // A month that starts mid-week gets its label on the first full week.
    const at = d.getUTCDay() === 0 ? x : x + 1;
    if (at < weeks - 1) months.push({ x: at, name: d.toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' }) });
  });
  return { days, months, weeks };
}

export const caption = (s: Snapshot): string =>
  `${s.total.toLocaleString('en-GB')} contributions in the last year`;

export const isSnapshot = (v: unknown): v is Snapshot => {
  const s = v as Snapshot;
  return Boolean(s) && Number.isFinite(s.total) && /^\d{4}-\d\d-\d\d$/.test(s.from) && /^[0-4]{300,380}$/.test(s.levels);
};
