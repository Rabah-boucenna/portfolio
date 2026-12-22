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

}
