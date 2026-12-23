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
  note: 'Passes every pixel through untouched, so you see the real colours.',
};

const sobelX: Kernel = {
  id: 'sobel-x',
  label: 'Sobel X',
  weights: [-1, 0, 1, -2, 0, 2, -1, 0, 1],
  range: 'magnitude',
  note: 'Finds vertical edges, drawn in red.',
};

const sobelY: Kernel = {
  id: 'sobel-y',
  label: 'Sobel Y',
  weights: [-1, -2, -1, 0, 0, 0, 1, 2, 1],
  range: 'magnitude',
  note: 'Finds horizontal edges, drawn in red.',
};

const laplacian: Kernel = {
  id: 'laplacian',
  label: 'Laplacian',
  weights: [-1, -1, -1, -1, 8, -1, -1, -1, -1],
  range: 'magnitude',
  note: 'Finds edges in every direction, drawn in red.',
};

const emboss: Kernel = {
  id: 'emboss',
  label: 'Emboss',
  weights: [-2, -1, 0, -1, 0, 1, 0, 1, 2],
  range: 'signed',
  note: 'Lights the image from one corner.',
};

export const KERNELS: readonly Kernel[] = [identity, sobelX, sobelY, laplacian, emboss];

export function kernelById(id: string): Kernel {
  return KERNELS.find((k) => k.id === id) ?? identity;
}

/** Reads a pixel, repeating the border when the window hangs over the edge. */
export function sample(src: ArrayLike<number>, w: number, h: number, x: number, y: number): number {
  const cx = Math.min(w - 1, Math.max(0, x));
  const cy = Math.min(h - 1, Math.max(0, y));
  return src[cy * w + cx];
}

export function patchAt(src: ArrayLike<number>, w: number, h: number, x: number, y: number): number[] {
  const out: number[] = [];
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) out.push(sample(src, w, h, x + i, y + j));
  return out;
}

export function dot(patch: readonly number[], weights: readonly number[]): number {
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += patch[i] * weights[i];
  return sum;
}

/** Cross-correlation, which is what every deep learning framework calls a convolution. */
export function convolve(src: ArrayLike<number>, w: number, h: number, k: Kernel): Float32Array {
  const out = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) out[y * w + x] = dot(patchAt(src, w, h, x, y), k.weights);
  }
  return out;
}

/** Maps raw output (0..255 input scale) to 0..1 for drawing. */
export function normalise(raw: Float32Array, range: Kernel['range']): Float32Array {
  const out = new Float32Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    const v =
      range === 'tone' ? raw[i] / 255
      : range === 'magnitude' ? Math.abs(raw[i]) / 340
      : 0.42 + raw[i] / 620;
    out[i] = Math.min(1, Math.max(0, v));
  }
  return out;
}
