/** Shared helpers for the pixel-art scenes of the hidden pages. */
export type RGB = [number, number, number];
export const TAU = Math.PI * 2;

export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const dither = (x: number, y: number) => BAYER[((y & 3) << 2) | (x & 3)];

export const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const pack = (c: RGB) => ((255 << 24) | (Math.round(c[2]) << 16) | (Math.round(c[1]) << 8) | Math.round(c[0])) >>> 0;
/** Multiply a packed color by k/256. */
export const dim = (c: number, k: number) =>
  ((255 << 24) | ((((c >> 16) & 255) * k >> 8) << 16) | ((((c >> 8) & 255) * k >> 8) << 8) | ((c & 255) * k >> 8)) >>> 0;

export function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 3D value noise: sampled on the sphere, so the texture has no seam. */
export function noise3(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const s = (t: number) => t * t * (3 - 2 * t);
  const u = s(x - xi), v = s(y - yi), w = s(z - zi);
  const h = (a: number, b: number, c: number) => {
    let n = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 1274126177);
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const l = (a: number, b: number, t: number) => a + (b - a) * t;
  return l(
    l(l(h(xi, yi, zi), h(xi + 1, yi, zi), u), l(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v),
    l(l(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), l(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v), w);
}

/** Read a hex color from a CSS variable. */
export function cssColor(name: string): RGB {
  const n = parseInt(getComputedStyle(document.documentElement).getPropertyValue(name).trim().slice(1), 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Gives the canvas a low resolution that fills its parent when scaled up by a whole number. */
export function fitCanvas(canvas: HTMLCanvasElement) {
  const cssW = canvas.parentElement!.clientWidth, cssH = canvas.parentElement!.clientHeight;
  const scale = Math.max(2, Math.round(Math.min(cssW * 1.1, cssH) / 230));
  const w = Math.ceil(cssW / scale);
  const h = Math.ceil(cssH / scale);
  canvas.width = w;
  canvas.height = h;
  canvas.style.width = `${w * scale}px`;
  canvas.style.height = `${h * scale}px`;
  return { w, h };
}

/** Shades for ships and characters: a layer stores these numbers and each scene gives them colors. 0 is empty. */
export const SHADES = { BLACK: 1, DARK: 2, SHADE: 3, MID: 4, LIGHT: 5, RIM: 6, LAMP: 7 } as const;

/** Drawing tools for shade layers. `size` is read on every call, so it can change when the canvas does. */
export function brushes(size: { w: number; h: number }) {
  const { RIM, LAMP } = SHADES;
  const dotAt = (l: Uint8Array, x: number, y: number, c: number) => {
    x = Math.round(x); y = Math.round(y);
    if (x >= 0 && x < size.w && y >= 0 && y < size.h) l[y * size.w + x] = c;
  };
  const box = (l: Uint8Array, x0: number, y0: number, x1: number, y1: number, c: number) => {
    for (let y = Math.round(y0); y < Math.round(y1); y++) for (let x = Math.round(x0); x < Math.round(x1); x++) dotAt(l, x, y, c);
  };
  const oval = (l: Uint8Array, cx: number, cy: number, rx: number, ry: number, c: number) => {
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++)
      if (((x - cx) / (rx + 0.3)) ** 2 + ((y - cy) / (ry + 0.3)) ** 2 <= 1) dotAt(l, x, y, c);
  };
  /** Limb through several points, with round ends. */
  const limb = (l: Uint8Array, r: number, c: number, ...p: [number, number][]) => {
    for (let i = 1; i < p.length; i++) {
      const [ax, ay] = p[i - 1], [bx, by] = p[i];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay)));
      for (let k = 0; k <= n; k++) {
        const x = ax + ((bx - ax) * k) / n, y = ay + ((by - ay) * k) / n;
        if (r < 1) dotAt(l, x, y, c); else oval(l, x, y, r, r, c);
      }
    }
  };
  /** Light on the top edges of whatever is drawn in the box. */
  const rim = (l: Uint8Array, x0: number, y0: number, x1: number, y1: number) => {
    for (let y = Math.min(size.h - 1, y1 | 0); y >= Math.max(1, y0 | 0); y--) for (let x = Math.max(1, x0 | 0); x < Math.min(size.w, x1); x++) {
      const i = y * size.w + x;
      if (l[i] && l[i] !== LAMP && !l[i - size.w]) l[i] = RIM;
    }
  };
  return { dotAt, box, oval, limb, rim };
}

/** Calls onDrag with the horizontal distance, in canvas pixels, while the pointer drags the canvas. */
export function onDragX(canvas: HTMLCanvasElement, onDrag: (dx: number) => void) {
  let x: number | null = null;
  canvas.addEventListener('pointerdown', (e) => { x = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => {
    if (x === null) return;
    onDrag(((e.clientX - x) / canvas.clientWidth) * canvas.width);
    x = e.clientX;
  });
  const drop = () => { x = null; };
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);
}

/** Runs frame(dt) at about 24 fps, only while the tab is visible. */
export function animate(frame: (dt: number) => void) {
  let raf = 0, last = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / 24 - 2) return;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    last = now;
    frame(dt);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    last = 0;
    if (!document.hidden) raf = requestAnimationFrame(loop);
  };
  run();
  document.addEventListener('visibilitychange', run);
}

/** What a hidden page tells its scene when a subtitle line shows. */
export interface Cue { company?: boolean; shot?: 'wide' | 'hull' | 'red' | 'travel' | 'wave' | 'hole' | 'library'; act?: 'cheer' | 'bump' | 'touch' }
export interface Scene { cue(cue: Cue): void }
