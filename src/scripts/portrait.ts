import { KERNELS, convolve, dot, kernelById, normalise, patchAt, type Kernel } from '../lib/conv';

const W = 192;
const H = 216;
/** How strong a response has to be before it is drawn. */
const EDGE = 0.36;
/** The eyes, nose and mouth stay as photographed: coloured edges there spoil a face. */
const onFace = (i: number) => (((i % W) - 94) / 27) ** 4 + ((Math.floor(i / W) - 75) / 38) ** 4 < 1;

/** The image keeps brightness in red, the cut-out mask in green and where the hair is in blue. */
async function load(src: string): Promise<{ lum: Float32Array; mask: Float32Array; hair: Float32Array }> {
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
  const hair = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    lum[i] = d[i * 4];
    mask[i] = d[i * 4 + 1] / 255;
    hair[i] = d[i * 4 + 2] / 255;
  }
  return { lum, mask, hair };
}

/** The colour photo behind the first kernel. Without it the portrait still works, in one colour. */
async function loadPhoto(src: string): Promise<HTMLImageElement | null> {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img, () => null);
}

async function start(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const [{ lum, mask, hair }, photo] = await Promise.all([load(canvas.dataset.src!), loadPhoto(canvas.dataset.photo!)]);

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
  let spot = { x: 75, y: 151 };
  /** The photo itself. On light paper, dark pixels need the big dots, and hair is darkest of all. On black, midtones need a lift to read. */
  const face = (v: number, i: number) => (light ? 1 - v * (1 - 0.55 * hair[i]) : v ** 0.62);
  /** The dot under every kernel. Emboss relights the photo; edge detectors leave it as it is and draw on top. */
  const tone = (k: Kernel, i: number) => {
    const base = face(lum[i] / 255, i);
    if (k.range !== 'signed') return base;
    const relief = (mapFor(k)[i] - 0.42) * (light ? -1 : 1);
    return Math.min(1, Math.max(0.08, base + relief * 0.75));
  };

  /** Every dot of one kernel, drawn once and reused, so a sweep only copies two slices per frame. */
  const sheets = new Map<string, HTMLCanvasElement>();
  function sheet(k: Kernel): HTMLCanvasElement {
    const ready = sheets.get(k.id);
    if (ready) return ready;
    const c = document.createElement('canvas');
    c.width = canvas.width;
    c.height = canvas.height;
    const g = c.getContext('2d')!;
    const s = c.width / W;
    const dab = (i: number, v: number) => {
      const a = s * (0.1 + 0.86 * v);
      g.fillRect((i % W) * s + (s - a) / 2, Math.floor(i / W) * s + (s - a) / 2, a, a);
    };
    if (k.range === 'tone' && photo) {
      // Untouched pixels keep their real colours: same dots, all one size, over a fainter copy that fills the gaps.
      for (let i = 0; i < W * H; i++) dab(i, 0.86);
      g.globalCompositeOperation = 'source-in';
      g.drawImage(photo, 0, 0, c.width, c.height);
      g.globalCompositeOperation = 'destination-over';
      g.globalAlpha = 0.68;
      g.drawImage(photo, 0, 0, c.width, c.height);
      sheets.set(k.id, c);
      return c;
    }
    g.fillStyle = ink;
    for (let i = 0; i < W * H; i++) if (mask[i] >= 0.5) dab(i, tone(k, i));
    if (k.range === 'magnitude') {
      // What the kernel found, in colour over the photo, so the face stays lit under every filter.
      const map = mapFor(k);
      g.fillStyle = hot;
      for (let i = 0; i < W * H; i++) if (mask[i] >= 0.5 && map[i] > EDGE && !onFace(i)) dab(i, 0.55 + 0.45 * map[i]);
    }
    sheets.set(k.id, c);
    return c;
  }

  const mirror = document.querySelector<HTMLCanvasElement>('[data-mirror]');

  function draw() {
    const s = canvas.width / W;
    const { width, height } = canvas;
    const cut = Math.round(sweep) * s;
    ctx.clearRect(0, 0, width, height);
    if (cut > 0) ctx.drawImage(sheet(kernel), 0, 0, width, cut, 0, 0, width, cut);
    if (previous && cut < height) ctx.drawImage(sheet(previous), 0, cut, width, height - cut, 0, cut, width, height - cut);
    if (mirror?.offsetParent) {
      if (mirror.width !== width) Object.assign(mirror, { width, height });
      const m = mirror.getContext('2d')!;
      m.clearRect(0, 0, width, height);
      m.drawImage(canvas, 0, 0);
    }
    if (sweep < H) {
      ctx.fillStyle = hot;
      ctx.fillRect(0, sweep * s, canvas.width, Math.max(1, s * 0.35));
    }
    ctx.strokeStyle = hot;
    ctx.lineWidth = Math.max(1.5, s * 0.3);
    ctx.strokeRect((spot.x - 1.5) * s, (spot.y - 1.5) * s, 4 * s, 4 * s);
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
    const dpr = Math.min(3, devicePixelRatio || 1);
    canvas.style.width = '';
    // Whole pixels per dot keep the grid even. Round up only when it barely grows.
    const exact = (canvas.clientWidth * dpr) / W;
    const up = Math.ceil(exact);
    const cell = Math.max(2, up / exact < 1.05 ? up : Math.floor(exact));
    canvas.style.width = `${(cell * W) / dpr}px`;
    if (canvas.width === cell * W && canvas.height === cell * H) return;
    canvas.width = cell * W;
    canvas.height = cell * H;
    sheets.clear();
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

  addEventListener('themechange', () => { readTheme(); sheets.clear(); draw(); });
  addEventListener('kernel', (e) => {
    const next = kernelById((e as CustomEvent<string>).detail);
    if (next !== kernel) show(next);
  });

  readTheme();
  new ResizeObserver(resize).observe(root);
  resize();
  show(kernel);
}

const root = document.querySelector<HTMLElement>('[data-portrait]');
if (root) start(root);
