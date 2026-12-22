import edges from '../data/silhouette.json';
import { glide, stepAt } from '../lib/wrap';

const stage = document.querySelector<HTMLElement>('[data-stage]')!;
const story = stage.querySelector<HTMLElement>('[data-story]')!;
const figure = stage.querySelector<HTMLCanvasElement>('[data-portrait] canvas')!;
const halves = [...story.querySelectorAll<HTMLElement>('.half')];
const wide = matchMedia('(min-width: 1024px)');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const STEPS = ['identity', 'sobel-x', 'laplacian', 'emboss', 'identity'];

interface Line { el: HTMLElement; y: number; half: number; side: number }
let lines: Line[] = [];

function measure() {
  const top = story.getBoundingClientRect().top;
  lines = halves.flatMap((half, h) =>
    [...half.querySelectorAll<HTMLElement>('.line')].map((el) => {
      const r = el.getBoundingClientRect();
      return { el, y: r.top - top + r.height / 2, half: r.height / 2, side: h ? 1 : -1 };
    }),
  );
  update();
}

let step = 'identity';
let queued = false;
function update() {
  queued = false;
  const box = story.getBoundingClientRect();
  const view = innerHeight;
  if (box.top > view * 1.2 && step === 'identity') { stage.style.setProperty('--p', '0'); return; }

  const p = Math.min(1, Math.max(0, (view - box.top) / (view * 0.45)));
  const f = wide.matches ? figure.getBoundingClientRect() : null;

  for (const { el, y, half, side } of lines) {
    const at = box.top + y;
    if (at < -160 || at > view + 160) continue;
    let x: number;
    if (f) {
      const gap = Math.max(20, innerWidth * 0.018);
      x = side * (glide(side < 0 ? edges.left : edges.right, (at - f.top) / f.height, half / f.height) * f.width + gap);
    } else {
      // Slides home as it rises through the lower third of the screen.
      const t = Math.min(1, Math.max(0, (view - at) / (view * 0.34)));
      x = still.matches ? 0 : side * (1 - t) ** 2 * innerWidth * 0.7;
    }
    el.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
  }

  stage.style.setProperty('--p', p.toFixed(3));
  stage.toggleAttribute('data-gone', p > 0.6);

  const through = (view * 0.55 - box.top) / box.height;
  const next = through <= 0 ? 'identity' : stepAt(STEPS, through);
  if (next !== step) {
    step = next;
    dispatchEvent(new CustomEvent('kernel', { detail: next }));
  }
}

const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
};
addEventListener('scroll', queue, { passive: true });
new ResizeObserver(() => {
  lines.forEach(({ el }) => { el.style.transform = ''; });
  measure();
}).observe(stage);
document.fonts?.ready.then(measure);
