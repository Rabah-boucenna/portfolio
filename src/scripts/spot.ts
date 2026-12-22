import { decode } from '../lib/scramble';

const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)');
let current: HTMLElement | null = null;
let timer = 0;

function unscramble(tile: HTMLElement) {
  const title = tile.querySelector('b');
  if (!title || still.matches) return;
  const text = tile.dataset.title ?? '';
  const t0 = performance.now();
  const step = (t: number) => {
    const p = current === tile ? (t - t0) / 420 : 1;
    title.textContent = p >= 1 ? text : decode(text, p);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Puts one tile in the spotlight, or none. The wait stops the page flickering while the pointer passes over. */
export function spot(tile: HTMLElement | null, wait = tile ? 140 : 220) {
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    if (tile && tile === current) return;
    current?.classList.remove('is-spot');
    current = tile;
    root.toggleAttribute('data-spot', Boolean(tile));
    if (!tile) return;
    tile.classList.add('is-spot');
    unscramble(tile);
  }, wait);
}

/** Lets go of the tile but leaves the page dark, for while the field is moving. */
export function letGo() {
  clearTimeout(timer);
  current?.classList.remove('is-spot');
  current = null;
}

/** Mouse only: touch screens have no hover, so the work field spots its centre tile instead. */
export function watch(area: HTMLElement) {
  area.addEventListener('pointerover', (e) => {
    if (e.pointerType === 'mouse' && !e.buttons) spot((e.target as Element).closest<HTMLElement>('.tile'));
  });
  area.addEventListener('pointerleave', () => spot(null));
}
addEventListener('pageshow', () => spot(null, 0));
