/** The convolution that drives the hero portrait. Pure functions, no DOM. */
export interface Kernel {
  id: string;
  label: string;
  /** Row-major 3x3 weights. */
  weights: readonly number[];
  /** How raw output maps to 0..1: as brightness, as edge strength, or around mid grey. */
  range: 'tone' | 'magnitude' | 'signed';
  note: string;
}

const identity: Kernel = {
  id: 'identity',
  label: 'Identity',
  weights: [0, 0, 0, 0, 1, 0, 0, 0, 0],
  range: 'tone',
  note: 'Passes every pixel through untouched.',
};
