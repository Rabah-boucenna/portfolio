import { caption, isSnapshot, layout, type Snapshot } from '../lib/calendar';

const root = document.querySelector<HTMLElement>('[data-calendar]')!;
const svg = root.querySelector('svg')!;
const label = root.querySelector<HTMLElement>('[data-caption]')!;
const still = matchMedia('(prefers-reduced-motion: reduce)');
let shown = JSON.parse(root.dataset.calendar!) as Snapshot;

const make = (name: string, attrs: Record<string, string | number>) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
};

function render(s: Snapshot) {
  const { days, months, weeks } = layout(s);
  svg.setAttribute('viewBox', `0 0 ${weeks * 12 - 3} 97`);
  svg.setAttribute('aria-label', `GitHub activity: ${caption(s)}.`);
  svg.querySelector('.months')!.replaceChildren(...months.map((m) => {
    const t = make('text', { x: m.x * 12, y: 9 });
    t.textContent = m.name;
    return t;
  }));
  svg.querySelector('.days')!.replaceChildren(...days.map((d) =>
    make('rect', { x: d.x * 12, y: d.y * 12 + 16, width: 9, height: 9, class: d.level ? `l${d.level}` : '', style: `--w:${d.x}` })));
  label.textContent = caption(s);
  shown = s;
}

/** Counts up to the total while the weeks light up from the left. */
function play() {
  if (still.matches) return;
  svg.classList.add('play');
  const { total } = shown;
  const t0 = performance.now();
  const step = (t: number) => {
    const p = Math.min(1, (t - t0) / 1300);
    label.textContent = caption({ ...shown, total: Math.round(total * (1 - (1 - p) ** 3)) });
    if (p < 1) requestAnimationFrame(step);
    else label.textContent = caption(shown);
  };
  requestAnimationFrame(step);
}

/** Asks for today's numbers. If that fails, the ones the page was built with stay. */
async function refresh() {
  try {
    const res = await fetch('/api/contributions/');
    if (!res.ok) return;
    const next: unknown = await res.json();
    if (isSnapshot(next) && (next.total !== shown.total || next.levels !== shown.levels)) render(next);
  } catch { /* Offline, or a preview without the API. */ }
}

let fresh: Promise<void> | undefined;
new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return;
  o.disconnect();
  fresh = refresh();
}, { rootMargin: '1500px' }).observe(root);

new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return;
  o.disconnect();
  // Waits briefly for the fresh numbers, so the count doesn't jump half way.
  Promise.race([fresh, new Promise((r) => setTimeout(r, 900))]).then(play);
}, { threshold: 0.4 }).observe(svg);
