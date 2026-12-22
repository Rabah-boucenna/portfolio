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
