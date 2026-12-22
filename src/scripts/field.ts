import { letGo, spot } from './spot';
import { cellSize, nearest, projectAt, visible, type Lattice } from '../lib/lattice';

const html = document.documentElement;
const field = document.querySelector<HTMLElement>('[data-field]')!;
const plane = field.querySelector<HTMLElement>('.plane')!;
const live = document.querySelector<HTMLElement>('[data-live]')!;
const cursor = document.querySelector<HTMLElement>('.cursor')!;
const tiles = [...document.querySelectorAll<HTMLAnchorElement>('[data-list] .tile')];
const still = matchMedia('(prefers-reduced-motion: reduce)');

const grid: Lattice = { cellW: 1, cellH: 1, viewW: 1, viewH: 1 };
const cam = { x: 0, y: 0 };
const goal = { x: 0, y: 0 };

const cells = new Map<string, HTMLElement>();
const spare = new Map<number, HTMLElement[]>();

function makeCell(index: number): HTMLElement {
  const old = spare.get(index)?.pop();
  if (old) return old;
  const cell = document.createElement('div');
  cell.className = 'cell';
  const tile = tiles[index].cloneNode(true) as HTMLAnchorElement;
  tile.tabIndex = -1;
  tile.draggable = false;
  tile.querySelectorAll('img').forEach((img) => { img.draggable = false; img.loading = 'eager'; });
  cell.append(tile);
  cell.dataset.index = String(index);
  return cell;
}

let active = '';
function render() {
  const v = visible(grid, cam.x, cam.y);
  for (const [key, el] of cells) {
    const [c, r] = key.split(',').map(Number);
    if (c >= v.c0 && c <= v.c1 && r >= v.r0 && r <= v.r1) continue;
    el.remove();
    el.classList.remove('is-active');
    cells.delete(key);
    const i = Number(el.dataset.index);
    spare.set(i, [...(spare.get(i) ?? []), el]);
  }
  for (let r = v.r0; r <= v.r1; r++) {
    for (let c = v.c0; c <= v.c1; c++) {
      const key = `${c},${r}`;
      if (cells.has(key)) continue;
      const el = makeCell(projectAt(c, r, tiles.length));
      el.style.transform = `translate(${c * grid.cellW}px, ${r * grid.cellH}px)`;
      cells.set(key, el);
      plane.append(el);
    }
  }
  plane.style.transform = `translate3d(${-cam.x}px, ${-cam.y}px, 0)`;
  const n = nearest(grid, cam.x, cam.y);
  const key = `${n.col},${n.row}`;
  if (key !== active) {
    cells.get(active)?.classList.remove('is-active');
    cells.get(key)?.classList.add('is-active');
    active = key;
  }
}

/** Lights the tile under the mouse. After a move, or on touch and keyboard, the one left in the centre takes it. */
let settle = false;
let mouse: { x: number; y: number } | null = null;
function light(moved = false) {
  const under = settle || !mouse ? null : document.elementFromPoint(mouse.x, mouse.y)?.closest<HTMLElement>('.field .tile');
  const tile = under ?? (settle || moved ? cells.get(active)?.querySelector<HTMLElement>('.tile') : null);
  spot(tile ?? null, tile ? 120 : 500);
}

let running = false;
function move() {
  letGo();
  if (running) return;
  running = true;
  let last = performance.now();
  const step = (t: number) => {
    // Based on elapsed time, so it feels the same at 30, 60 or 120 frames a second.
    const k = still.matches ? 1 : 1 - Math.exp(-Math.max(0, t - last) / 110);
    last = Math.max(last, t);
    cam.x += (goal.x - cam.x) * k;
    cam.y += (goal.y - cam.y) * k;
    if (Math.abs(goal.x - cam.x) + Math.abs(goal.y - cam.y) < 0.3) {
      cam.x = goal.x;
      cam.y = goal.y;
      running = false;
    }
    render();
    if (!running) light(true);
    if (running) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function measure() {
  const viewW = field.clientWidth;
  const viewH = field.clientHeight;
  if (!viewW || (viewW === grid.viewW && viewH === grid.viewH)) return;
  const col = cam.x / grid.cellW;
  const row = cam.y / grid.cellH;
  Object.assign(grid, { viewW, viewH }, cellSize(viewW, viewH));
  field.style.setProperty('--cw', `${grid.cellW}px`);
  field.style.setProperty('--ch', `${grid.cellH}px`);
  goal.x = cam.x = col * grid.cellW;
  goal.y = cam.y = row * grid.cellH;
  for (const el of cells.values()) el.remove();
  cells.clear();
  spare.clear();
  active = '';
  render();
}

field.addEventListener('wheel', (e) => {
  if (e.ctrlKey) return;
  e.preventDefault();
  settle = false;
  mouse = { x: e.clientX, y: e.clientY };
  const unit = e.deltaMode === 1 ? 32 : 1;
  goal.x += (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * unit;
  goal.y += (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * unit;
  move();
}, { passive: false });

let drag: { id: number; x: number; y: number; moved: boolean; vx: number; vy: number; t: number } | null = null;
let blockClick = false;

field.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || drag) return;
  blockClick = false;
  settle = e.pointerType !== 'mouse';
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, vx: 0, vy: 0, t: e.timeStamp };
});

field.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  const dy = e.clientY - drag.y;
  if (!drag.moved) {
    if (Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    field.setPointerCapture(e.pointerId);
    field.classList.add('is-dragging');
    letGo();
  }
  const dt = Math.max(1, e.timeStamp - drag.t);
  Object.assign(drag, { x: e.clientX, y: e.clientY, t: e.timeStamp, vx: dx / dt, vy: dy / dt });
  goal.x -= dx;
  goal.y -= dy;
  cam.x -= dx;
  cam.y -= dy;
  render();
});

function drop(e: PointerEvent) {
  if (!drag || e.pointerId !== drag.id) return;
  if (drag.moved) {
    blockClick = true;
    field.classList.remove('is-dragging');
    if (!still.matches && e.timeStamp - drag.t < 60) {
      goal.x -= drag.vx * 260;
      goal.y -= drag.vy * 260;
    }
    if (settle) {
      // A finger flick lands on a project, so the one that lights up is never half off the screen.
      const n = nearest(grid, goal.x, goal.y);
      goal.x = n.col * grid.cellW;
      goal.y = n.row * grid.cellH;
    }
    move();
  }
  drag = null;
}
field.addEventListener('pointerup', drop);
field.addEventListener('pointercancel', drop);

field.addEventListener('click', (e) => {
  if (blockClick) { e.preventDefault(); e.stopPropagation(); blockClick = false; }
}, true);
field.addEventListener('dragstart', (e) => e.preventDefault());

field.addEventListener('click', (e) => {
  const tile = (e.target as Element).closest('.tile');
  tile?.querySelector<HTMLElement>('.art-frame')?.style.setProperty('view-transition-name', 'art');
  remember();
});

const arrows: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
document.addEventListener('keydown', (e) => {
  // Works before anything is focused too, but never steals keys from the buttons and links.
  if (html.dataset.view !== 'field' || !(e.target === document.body || field.contains(e.target as Node))) return;
  const dir = arrows[e.key];
  if (dir) {
    e.preventDefault();
    settle = true;
    const n = nearest(grid, goal.x, goal.y);
    goal.x = (n.col + dir[0]) * grid.cellW;
    goal.y = (n.row + dir[1]) * grid.cellH;
    const tile = tiles[projectAt(n.col + dir[0], n.row + dir[1], tiles.length)];
    live.textContent = tile.dataset.title ?? '';
    move();
  } else if (e.key === 'Enter') {
    cells.get(active)?.querySelector<HTMLAnchorElement>('.tile')?.click();
  }
});

field.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  mouse = { x: e.clientX, y: e.clientY };
  const over = !drag?.moved && (e.target as Element).closest?.('.tile');
  cursor.classList.toggle('on', Boolean(over));
  cursor.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 16}px)`;
});
field.addEventListener('pointerleave', () => {
  cursor.classList.remove('on');
  mouse = null;
  if (!settle && !running) spot(null);
});

field.addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse' || running || drag?.moved) return;
  settle = false;
  mouse = { x: e.clientX, y: e.clientY };
  light();
});
field.addEventListener('blur', () => { if (settle) spot(null); });

function remember() {
  try { sessionStorage.setItem('field', JSON.stringify([goal.x / grid.cellW, goal.y / grid.cellH])); } catch { /* private mode */ }
}
function restore() {
  try {
    const at = JSON.parse(sessionStorage.getItem('field') ?? 'null');
    if (Array.isArray(at) && at.every(Number.isFinite)) {
      goal.x = cam.x = at[0] * grid.cellW;
      goal.y = cam.y = at[1] * grid.cellH;
    }
  } catch { /* private mode */ }
}
addEventListener('pagehide', remember);
addEventListener('pageshow', () => {
  field.querySelectorAll<HTMLElement>('.art-frame').forEach((el) => el.style.removeProperty('view-transition-name'));
});

const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-set-view]')];
function setView(view: string) {
  html.dataset.view = view;
  spot(null, 0);
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.setView === view)));
  try { localStorage.setItem('view', view); } catch { /* private mode */ }
  if (view === 'field') { scrollTo(0, 0); measure(); }
}
buttons.forEach((b) => b.addEventListener('click', () => setView(b.dataset.setView!)));

setView(html.dataset.view ?? 'field');
restore();
render();
new ResizeObserver(measure).observe(field);
