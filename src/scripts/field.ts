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

}
