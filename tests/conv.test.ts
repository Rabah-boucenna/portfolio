import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KERNELS, convolve, dot, kernelById, normalise, patchAt, sample } from '../src/lib/conv.ts';

const ramp = Float32Array.from([0, 10, 20, 0, 10, 20, 0, 10, 20]);

test('identity returns the input', () => {
  assert.deepEqual([...convolve(ramp, 3, 3, kernelById('identity'))], [...ramp]);
});

test('sobel x sees a horizontal ramp and sobel y does not', () => {
  assert.equal(convolve(ramp, 3, 3, kernelById('sobel-x'))[4], 80);
  assert.equal(convolve(ramp, 3, 3, kernelById('sobel-y'))[4], 0);
});

test('edge kernels are silent on a flat image', () => {
  const flat = new Float32Array(25).fill(77);
  for (const id of ['sobel-x', 'sobel-y', 'laplacian', 'emboss']) {
    assert.ok(convolve(flat, 5, 5, kernelById(id)).every((v) => v === 0), id);
  }
});

test('reads past the border repeat the edge pixel', () => {
  assert.equal(sample(ramp, 3, 3, -4, 1), 0);
  assert.equal(sample(ramp, 3, 3, 9, 9), 20);
  assert.equal(patchAt(ramp, 3, 3, 0, 0).length, 9);
});

test('normalised output stays between 0 and 1', () => {
  const noisy = Float32Array.from({ length: 64 }, (_, i) => (i * 97) % 256);
  for (const k of KERNELS) {
    const out = normalise(convolve(noisy, 8, 8, k), k.range);
    assert.ok(out.every((v) => v >= 0 && v <= 1), k.id);
  }
});

test('unknown kernels fall back to identity', () => {
  assert.equal(kernelById('nope').id, 'identity');
  assert.equal(dot([1, 2, 3, 4, 5, 6, 7, 8, 9], KERNELS[0].weights), 5);
});
