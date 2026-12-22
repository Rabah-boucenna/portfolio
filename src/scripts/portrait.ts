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

  let kernel = KERNELS[0];
  let previous: Kernel | null = null;
  let sweep = 0;
  let spot = { x: 50, y: 101 };
  /** On light paper, dark pixels need the big dots. On black, midtones need a lift to read. */
  const tone = (k: Kernel, v: number) => (k.range === 'magnitude' ? v : light ? 1 - v : v ** 0.68);

  function draw() {
    const s = canvas.width / W;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const now = mapFor(kernel);
    const old = previous && mapFor(previous);
    ctx.fillStyle = ink;
    for (let y = 0; y < H; y++) {
      const fresh = y < sweep;
      const map = fresh ? now : old;
      const k = fresh ? kernel : previous;
      if (!map || !k) continue;
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (mask[i] < 0.5) continue;
        const a = s * (0.14 + 0.82 * tone(k, map[i]));
        ctx.fillRect(x * s + (s - a) / 2, y * s + (s - a) / 2, a, a);
      }
    }
    if (sweep < H) {
      ctx.fillStyle = hot;
      ctx.fillRect(0, sweep * s, canvas.width, Math.max(1, s * 0.35));
    }
    ctx.strokeStyle = hot;
    ctx.lineWidth = Math.max(1.5, s * 0.3);
    ctx.strokeRect((spot.x - 1) * s, (spot.y - 1) * s, 3 * s, 3 * s);
  }

  const panel = document.querySelector<HTMLElement>('[data-hud]');
  const cells = (name: string) => [...(panel?.querySelectorAll<HTMLElement>(`[data-${name}] i`) ?? [])];
  const input = cells('input');
  const weights = cells('weights');
  const output = panel?.querySelector<HTMLElement>('[data-output]');
  const note = panel?.querySelector<HTMLElement>('[data-note]');
  const buttons = [...(panel?.querySelectorAll<HTMLButtonElement>('[data-kernel]') ?? [])];

  function readout() {
    const patch = patchAt(lum, W, H, spot.x, spot.y);
    patch.forEach((v, i) => { if (input[i]) input[i].textContent = String(Math.round(v)); });
    kernel.weights.forEach((v, i) => { if (weights[i]) weights[i].textContent = String(v); });
    if (output) output.textContent = String(Math.round(dot(patch, kernel.weights)));
  }

  let queued = false;
  const paint = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  };

  const resize = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.style.width = '';
    const cell = Math.max(2, Math.floor((canvas.clientWidth * dpr) / W));
    canvas.style.width = `${(cell * W) / dpr}px`;
    if (canvas.width === cell * W && canvas.height === cell * H) return;
    canvas.width = cell * W;
    canvas.height = cell * H;
    draw();
  };

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let run = 0;
  function show(next: Kernel) {
    previous = sweep >= H ? kernel : previous;
    kernel = next;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kernel === next.id)));
    if (note) note.textContent = next.note;
    readout();
    const id = ++run;
    if (still.matches) { sweep = H; paint(); return; }
    const t0 = performance.now();
    const step = (t: number) => {
      if (id !== run) return;
      sweep = Math.min(H, Math.max(0, ((t - t0) / 900) * H));
      draw();
      if (sweep < H) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  buttons.forEach((b) => b.addEventListener('click', () => show(kernelById(b.dataset.kernel!))));

  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * W);
    const y = Math.floor(((e.clientY - r.top) / r.height) * H);
    if (x === spot.x && y === spot.y) return;
    spot = { x: Math.min(W - 2, Math.max(1, x)), y: Math.min(H - 2, Math.max(1, y)) };
    readout();
    paint();
  });

  addEventListener('themechange', () => { readTheme(); draw(); });

  readTheme();
  new ResizeObserver(resize).observe(root);
  resize();
  show(kernel);
}

const root = document.querySelector<HTMLElement>('[data-portrait]');
if (root) start(root);
