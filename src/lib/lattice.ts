/** Geometry of the endless work field. Pure functions, no DOM. */
export interface Lattice {
  cellW: number;
  cellH: number;
  viewW: number;
  viewH: number;
}

export const mod = (a: number, n: number): number => ((a % n) + n) % n;
