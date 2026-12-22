/** Geometry of the endless work field. Pure functions, no DOM. */
export interface Lattice {
  cellW: number;
  cellH: number;
  viewW: number;
  viewH: number;
}

export const mod = (a: number, n: number): number => ((a % n) + n) % n;

/** Which project sits in a cell. Each row shifts by three, so a tile never touches its own copy. */
export function projectAt(col: number, row: number, count: number, shift = 3): number {
  return mod(col + row * shift, count);
}

export interface Range { c0: number; c1: number; r0: number; r1: number }

/** Cells overlapping the viewport when the camera centre is at (x, y). */
export function visible(l: Lattice, x: number, y: number): Range {
  return {
    c0: Math.floor((x - l.viewW / 2) / l.cellW + 0.5),
    c1: Math.floor((x + l.viewW / 2) / l.cellW + 0.5),
    r0: Math.floor((y - l.viewH / 2) / l.cellH + 0.5),
    r1: Math.floor((y + l.viewH / 2) / l.cellH + 0.5),
  };
}

export function nearest(l: Lattice, x: number, y: number): { col: number; row: number } {
  return { col: Math.round(x / l.cellW) + 0, row: Math.round(y / l.cellH) + 0 };
}

/** One tile fills a phone; a desktop shows about three across. */
export function cellSize(viewW: number, viewH: number): { cellW: number; cellH: number } {
  const share = viewW < 640 ? 0.86 : viewW < 1024 ? 0.56 : 0.38;
  const cellW = Math.round(Math.min(viewW * share, viewH * 1.05, 760));
  return { cellW, cellH: Math.round(cellW * 0.8) };
}
