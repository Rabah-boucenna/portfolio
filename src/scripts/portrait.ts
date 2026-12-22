import { KERNELS, convolve, dot, kernelById, normalise, patchAt, type Kernel } from '../lib/conv';

const W = 128;
const H = 144;

/** The PNG keeps brightness in red and the cut-out mask in green. */
async function load(src: string): Promise<{ lum: Float32Array; mask: Float32Array }> {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0);
  const d = ctx.getImageData(0, 0, W, H).data;
  const lum = new Float32Array(W * H);
  const mask = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    lum[i] = d[i * 4];
    mask[i] = d[i * 4 + 1] / 255;
  }
  return { lum, mask };
}

async function start(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const { lum, mask } = await load(canvas.dataset.src!);

  const cache = new Map<string, Float32Array>();
  const mapFor = (k: Kernel) => {
    let m = cache.get(k.id);
    if (!m) cache.set(k.id, (m = normalise(convolve(lum, W, H, k), k.range)));
    return m;
  };

  let ink = '';
  let hot = '';
  let light = false;
  const readTheme = () => {
    const s = getComputedStyle(document.documentElement);
    ink = s.getPropertyValue('--ink').trim();
    hot = s.getPropertyValue('--hot').trim();
    light = document.documentElement.dataset.theme === 'light';
  };

  }

  readTheme();
  new ResizeObserver(resize).observe(canvas);
  resize();
  show(kernel);
}

const root = document.querySelector<HTMLElement>('[data-portrait]');
if (root) start(root);
