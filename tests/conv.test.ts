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
