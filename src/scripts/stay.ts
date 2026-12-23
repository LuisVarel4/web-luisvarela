/**
 * Pixel-art scenes for the hidden page /stay, a homage to Interstellar. Same technique as lonely.ts
 * (low-resolution software renderer). Four shots, joined by an iris that closes and opens:
 *
 * - `travel`: the ring ship in front of a nebula bent by a wormhole
 * - `wave`: two astronauts and a robot on the water planet, with the wave growing behind
 * - `hole`: the ship next to the black hole. Light paths are really bent: each pixel is traced once
 *   through the hole's gravity, and then only the disk texture moves.
 * - `library`: an astronaut floating in an endless lattice of bookshelves
 */
import { animate, brushes, cssColor, dither, fitCanvas, mix, noise3, onDragX, pack, SHADES, TAU, type Cue, type RGB, type Scene } from './pixel';

type V = [number, number, number];
type Shot = 'travel' | 'wave' | 'hole' | 'library';
/** A 3D box: center and three half-axes. `lamp` draws a light on its faces. */
interface Solid { c: V; ax: [V, V, V]; panel?: boolean; lamp?: boolean }

const { BLACK, DARK, SHADE, MID, LIGHT, RIM, LAMP } = SHADES;
const RT = 220, AT = 1024; // nebula texture: radius x angle
const DR = 96, DA = 768; // disk texture: radius x angle
const DISK_IN = 2.6, DISK_OUT = 9.5, CAM = 21; // in black-hole radii
const HITS = 3; // times a light path can cross the disk

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (v: number) => { v = clamp(v); return v * v * (3 - 2 * v); };
const hash = (a: number, b: number, c = 0, d = 0) => {
  let n = Math.imul(a, 374761393) + Math.imul(b, 668265263) + Math.imul(c, 1274126177) + Math.imul(d, 961748927);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};

export function initStay(canvas: HTMLCanvasElement): Scene | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- colors
  const night = cssColor('--color-garg-night'), fire = cssColor('--color-garg-fire'), cream = cssColor('--color-garg-cream');
  const nebula = cssColor('--color-garg-nebula'), teal = cssColor('--color-garg-teal'), sea = cssColor('--color-garg-sea');
  const book = cssColor('--color-garg-book'), ink = cssColor('--color-ink'), orange = cssColor('--color-accent');
  const black: RGB = [0, 0, 0];
  const ramp = (...c: RGB[]) => Uint32Array.from(c, pack);
  const WARM = ramp(night, mix(night, nebula, 0.16), mix(night, nebula, 0.34), mix(night, nebula, 0.6), nebula, mix(nebula, cream, 0.4), cream);
  const COOL = ramp(night, mix(night, teal, 0.14), mix(night, teal, 0.3), mix(night, teal, 0.55), teal, mix(teal, cream, 0.45), cream);
  const WATER = ramp(mix(night, sea, 0.25), mix(night, sea, 0.6), sea, mix(sea, cream, 0.16), mix(sea, cream, 0.34), mix(sea, cream, 0.6), mix(cream, fire, 0.12));
  const FIRE = ramp(night, mix(night, fire, 0.13), mix(night, fire, 0.32), mix(night, fire, 0.62), fire, mix(fire, cream, 0.55), cream);
  const SHELF = ramp(black, mix(night, book, 0.4), book, mix(book, cream, 0.22), mix(book, cream, 0.48), mix(book, cream, 0.75), cream);
  const SLATE = ramp(black, mix(night, sea, 0.35), mix(night, sea, 0.9), mix(sea, ink, 0.3), mix(sea, ink, 0.55), mix(sea, ink, 0.8), ink);
  const lut = (dark: RGB, light: RGB, rim: RGB, lamp: RGB, lit = 1) =>
    ramp(black, mix(black, dark, 0.7), mix(dark, light, 0.1 * lit), mix(dark, light, 0.28 * lit), mix(dark, light, 0.5 * lit), mix(dark, light, 0.78 * lit), rim, lamp);
  const LUT: Record<Shot, Uint32Array> = {
    travel: lut(night, ink, mix(ink, nebula, 0.15), cream),
    wave: lut(mix(night, sea, 0.4), mix(cream, ink, 0.5), cream, orange),
    hole: lut(night, mix(ink, fire, 0.3), mix(fire, cream, 0.6), mix(teal, ink, 0.6), 0.75),
    library: lut(night, mix(ink, book, 0.25), mix(cream, ink, 0.4), fire, 0.9),
  };
  /** Ramp color for a brightness between 0 and 1, dithered. */
  const tone = (r: Uint32Array, v: number, x: number, y: number) => {
    v = clamp(v, 0, 0.999) * 6;
    const lo = v | 0;
    return r[lo + (v - lo > dither(x, y) ? 1 : 0)];
  };

  // ---------------------------------------------------------------- textures
  const nebTone = new Float32Array(RT * AT), nebHue = new Float32Array(RT * AT);
  for (let r = 0; r < RT; r++) for (let a = 0; a < AT; a++) {
    const c = Math.cos((a / AT) * TAU), s = Math.sin((a / AT) * TAU), i = r * AT + a;
    const cloud = noise3(c * 2.4 + 9, s * 2.4 + 9, r / 26);
    const streak = noise3(c * 7 + 30, s * 7 + 30, r / 1.7);
    nebTone[i] = cloud * 0.95 + (streak - 0.5) * 0.42 - 0.12;
    if (hash(r, a >> 2, 5) < 0.0022) nebTone[i] = 1; // stars, smeared by the speed
    nebHue[i] = noise3(c * 1.5 + 50, s * 1.5 + 50, r / 60);
  }
  const disk = new Float32Array(DR * DA);
  for (let r = 0; r < DR; r++) for (let a = 0; a < DA; a++) {
    const c = Math.cos((a / DA) * TAU), s = Math.sin((a / DA) * TAU);
    disk[r * DA + a] = noise3(c * 4 + 9, s * 4 + 9, r / 5) * 0.55 + noise3(c * 12 + 30, s * 12 + 30, r / 1.8) * 0.45;
  }

  // ---------------------------------------------------------------- layout
  let w = 0, h = 0, tall = false;
  let img: ImageData, buf: Uint32Array, cast: Uint8Array;
  let iris: Float32Array; // distance to the center, 0 to 1
  let nebR: Int32Array, nebA: Float32Array, arc: Float32Array;
  let wall: Float32Array, water: Float32Array, hz = 0;
  let hitR: Float32Array, hitA: Float32Array, back: Float32Array, baked = 0;
  const size = { w: 0, h: 0 };
  const { dotAt, box, oval, limb, rim } = brushes(size);

  function layout() {
    ({ w, h } = fitCanvas(canvas));
    Object.assign(size, { w, h });
    tall = h > w;
    img = ctx!.createImageData(w, h);
    buf = new Uint32Array(img.data.buffer);
    const n = w * h;
    cast = new Uint8Array(n);
    iris = new Float32Array(n);
    nebR = new Int32Array(n); nebA = new Float32Array(n); arc = new Float32Array(n);
    wall = new Float32Array(n); water = new Float32Array(n);
    hz = Math.round(h * (tall ? 0.56 : 0.58));
    const nx = w * -0.1, ny = h * 0.46, far = Math.hypot(w * 1.1, h * 0.56);
    const lens = w * (tall ? 0.78 : 0.86);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      iris[i] = Math.hypot(x - w / 2, y - h * 0.45) / Math.hypot(w / 2, h * 0.55) + (dither(x, y) - 0.5) * 0.07;
      const r = Math.hypot(x - nx, y - ny), a = Math.atan2(y - ny, x - nx);
      nebR[i] = Math.min(RT - 1, (r / far) * RT | 0) * AT;
      nebA[i] = (a / TAU + 1) * AT;
      // The bright edge of the wormhole
      const side = smooth((Math.cos(a) - 0.2) * 1.6);
      arc[i] = side * (Math.exp(-(((r - lens) / 1.6) ** 2)) * 1.1 + Math.exp(-(((r - lens - 7) / 9) ** 2)) * 0.32 + Math.exp(-(((r - lens * 1.13) / 1.2) ** 2)) * 0.45);
      wall[i] = noise3(x / 24, y / 15, 1) * 0.5 + noise3(x / 5 + y / 14, y / 11, 2) * 0.3 + noise3(x / 1.8 + y / 7, y / 9, 3) * 0.2;
      const d = Math.max(0, y - hz) / (h - hz);
      water[i] = noise3(x / (7 + d * 34), Math.log(d + 0.05) * 9, 5) * 0.6 + noise3(x / (3 + d * 13), Math.log(d + 0.05) * 20, 6) * 0.4;
    }
    hitR = new Float32Array(n * HITS); hitA = new Float32Array(n * HITS); back = new Float32Array(n);
    baked = 0;
  }

  /** Trace the light path of every pixel of some rows around the black hole. */
  function bake(rows: number) {
    const cx = w * (tall ? 0.6 : 0.64), cy = h * (tall ? 0.4 : 0.42);
    const zoom = 0.128 / (tall ? w * 0.2 : h * 0.2);
    const inc = 0.15, roll = -0.3, ci = Math.cos(inc), si = Math.sin(inc), cr = Math.cos(roll), sr = Math.sin(roll);
    const end = Math.min(h, baked + rows);
    for (let y = baked; y < end; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const sx = (x - cx) * zoom, sy = (cy - y) * zoom;
      const u = sx * cr - sy * sr, v = sx * sr + sy * cr;
      const len = Math.hypot(u, v, 1);
      let px = 0, py = CAM * si, pz = CAM * ci;
      let vx = u / len, vy = (v * ci - si) / len, vz = (-v * si - ci) / len;
      const lx = py * vz - pz * vy, ly = pz * vx - px * vz, lz = px * vy - py * vx;
      const pull = -1.5 * (lx * lx + ly * ly + lz * lz);
      let hits = 0, near = CAM, fell = false;
      for (let k = 0; k < 260; k++) {
        const r = Math.hypot(px, py, pz);
        near = Math.min(near, r);
        if (r < 1.02) { fell = true; break; }
        if (r > CAM + 1) break;
        const dt = r > 6 ? r * 0.08 : r * 0.05, g = (pull / r ** 5) * dt;
        vx += px * g; vy += py * g; vz += pz * g;
        const qy = py + vy * dt;
        if (qy * py < 0 && hits < HITS) {
          const f = (py / (py - qy)) * dt, hx = px + vx * f, hzz = pz + vz * f, hr = Math.hypot(hx, hzz);
          if (hr > DISK_IN && hr < DISK_OUT) {
            hitR[i * HITS + hits] = hr;
            hitA[i * HITS + hits++] = (Math.atan2(hzz, hx) / TAU + 1) * DA;
          }
        }
        px += vx * dt; py = qy; pz += vz * dt;
      }
      // Light that circled the hole makes a thin ring. The rest of the sky gets a few stars.
      back[i] = fell ? 0 : near < 1.85 ? 0.85 : Math.max(0, 0.2 - (near - 1.85) * 0.09) + (hash(Math.round(vx * 340), Math.round(vy * 340), Math.round(vz * 340)) < 0.003 ? 0.6 : 0);
    }
    baked = end;
  }

  // ---------------------------------------------------------------- 3D boxes
  function polygon(l: Uint8Array, p: [number, number][], c: number) {
    const y0 = Math.max(0, Math.ceil(Math.min(...p.map((q) => q[1])))), y1 = Math.min(h - 1, Math.max(...p.map((q) => q[1])));
    for (let y = y0; y <= y1; y++) {
      const xs: number[] = [];
      p.forEach(([ax, ay], k) => {
        const [bx, by] = p[(k + 1) % p.length];
        if ((ay <= y) !== (by <= y)) xs.push(ax + ((bx - ax) * (y - ay)) / (by - ay));
      });
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x <= Math.round(xs[k + 1]); x++) dotAt(l, x, y, c);
    }
  }
  /** Draws boxes from back to front. +z points at the viewer; `sun` is the direction of the light. */
  function solids(l: Uint8Array, list: Solid[], x: number, y: number, s: number, sun: V) {
    const faces: { p: V[]; z: number; lum: number; k: Solid }[] = [];
    for (const k of list) for (let i = 0; i < 3; i++) for (const f of [-1, 1]) {
      const n = k.ax[i], A = k.ax[(i + 1) % 3], B = k.ax[(i + 2) % 3], m = Math.hypot(...n) * f;
      if (n[2] * f <= 0) continue;
      const at = (a: number, b: number): V => [0, 1, 2].map((q) => k.c[q] + n[q] * f + A[q] * a + B[q] * b) as V;
      faces.push({ p: [at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)], z: k.c[2] + n[2] * f, lum: (n[0] * sun[0] + n[1] * sun[1] + n[2] * sun[2]) / m, k });
    }
    faces.sort((a, b) => a.z - b.z);
    const flat = ([X, Y, Z]: V): [number, number] => { const q = s / (1 - Z * 0.14); return [x + X * q, y - Y * q]; };
    for (const { p, lum, k } of faces) {
      const c = lum > 0.72 ? RIM : lum > 0.42 ? LIGHT : lum > 0.1 ? MID : lum > -0.3 ? SHADE : DARK;
      const q = p.map(flat);
      polygon(l, q, c);
      const mid: V = [0, 1, 2].map((a) => (p[0][a] + p[2][a]) / 2) as V;
      if (k.panel && s > 25) {
        polygon(l, p.map((v) => flat(v.map((e, a) => mid[a] + (e - mid[a]) * 0.6) as V)), Math.max(DARK, c - 2));
        const e = (a: V, b: V, g: number) => flat(a.map((_, o) => a[o] + (b[o] - a[o]) * g) as V);
        for (const g of [0.36, 0.64]) limb(l, 0, c, e(p[0], p[1], g), e(p[3], p[2], g));
      }
      if (s > 25) for (let a = 0; a < 4; a++) limb(l, 0, Math.max(BLACK, c - 2), q[a], q[(a + 1) % 4]);
      if (k.lamp) { const [a, b] = flat(mid); dotAt(l, a, b, LAMP); }
    }
  }
  const spinner = (spin: number, tx: number, ty: number) => {
    const cs = Math.cos(spin), ss = Math.sin(spin), cx = Math.cos(tx), sx = Math.sin(tx), cy = Math.cos(ty), sy = Math.sin(ty);
    return ([a, b, c]: V): V => {
      const x = a * cs - b * ss, y0 = a * ss + b * cs;
      const y = y0 * cx - c * sx, z = y0 * sx + c * cx;
      return [x * cy + z * sy, y, z * cy - x * sy];
    };
  };

  /** The ring ship: twelve modules around a core with two landers. */
  function ringShip(x: number, y: number, R: number, spin: number, tx: number, ty: number, sun: V, lamps: boolean) {
    const turnBy = spinner(spin, tx, ty);
    const list: Solid[] = [];
    const add = (c: V, a: V, b: V, d: V, more: Partial<Solid> = {}) => list.push({ c: turnBy(c), ax: [turnBy(a), turnBy(b), turnBy(d)], ...more });
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * TAU, c = Math.cos(a), s = Math.sin(a), e = a + TAU / 24, C = Math.cos(e), S = Math.sin(e);
      add([c, s, 0], [c * 0.15, s * 0.15, 0], [-s * 0.17, c * 0.17, 0], [0, 0, 0.2], { panel: true, lamp: lamps });
      add([C * 0.97, S * 0.97, 0], [C * 0.05, S * 0.05, 0], [-S * 0.12, C * 0.12, 0], [0, 0, 0.06]);
    }
    add([0, 0, 0], [0.13, 0, 0], [0, 0.13, 0], [0, 0, 0.34], { panel: true });
    add([0.5, 0, 0], [0.37, 0, 0], [0, 0.035, 0], [0, 0, 0.035]);
    add([-0.5, 0, 0], [0.37, 0, 0], [0, 0.035, 0], [0, 0, 0.035]);
    add([0, 0.27, 0.12], [0.11, 0, 0], [0, 0.13, 0], [0, 0, 0.24], { panel: true });
    add([0, -0.27, 0.12], [0.11, 0, 0], [0, 0.13, 0], [0, 0, 0.24], { panel: true });
    solids(cast, list, x, y, R, sun);
  }

  const stamp = (colors: Uint32Array) => {
    for (let i = 0; i < cast.length; i++) if (cast[i]) buf[i] = colors[cast[i]];
    cast.fill(0);
  };

  // ---------------------------------------------------------------- shots
  let t = 0, age = 0; // seconds in total, and in the current shot
  let twist = 0, kick = 0; // what the visitor adds by dragging
  let touch = 0;

  function travel() {
    const turn = t * 9 + twist * 0.6;
    const shift = ((turn % AT) + AT) % AT;
    for (let i = 0; i < buf.length; i++) {
      const y = (i / w) | 0, x = i - y * w;
      const k = nebR[i] + (((nebA[i] - shift + AT) | 0) % AT);
      // Red to the left, blue above, dark corners
      const hue = nebHue[k] + (0.4 - y / h) * 0.7 + (x / w - 0.42) * 0.45;
      const v = nebTone[k] * (1.15 - Math.abs(x / w - 0.4) * 0.55) + arc[i];
      buf[i] = tone(hue > 0.42 + dither(x + 2, y + 1) * 0.16 ? COOL : WARM, v, x, y);
    }
    const R = tall ? w * 0.27 : Math.min(h * 0.25, w * 0.2);
    ringShip(w * (tall ? 0.56 : 0.7) + Math.sin(t * 0.3) * 3, h * (tall ? 0.4 : 0.42) + Math.sin(t * 0.45) * 2, R, t * 0.22 + twist * 0.01, -0.5, 0.62 + Math.sin(t * 0.17) * 0.12, [-0.5, 0.45, 0.74], false);
    stamp(LUT.travel);
  }

  /** Cuts whatever is drawn below the waterline and adds foam around it. */
  function wade(x: number, line: number, half: number, splash: number) {
    const s = Math.floor(t * 9);
    for (let y = Math.max(0, line); y < h; y++) for (let X = 0; X < w; X++) cast[y * w + X] = 0;
    for (let k = -half; k <= half; k++) {
      const n = hash(k, s, line), lift = (1 - Math.abs(k) / half) * splash * n;
      if (n > 0.35) dotAt(cast, x + k, line - 1, n > 0.7 ? RIM : LIGHT);
      if (n > 0.6 && lift > 1) { dotAt(cast, x + k, line - 1 - lift, RIM); dotAt(cast, x + k, line - lift * 0.5, LIGHT); }
    }
  }

  /** Astronaut in a white suit, seen from behind. `u` scales it. */
  function suit(x: number, y: number, u: number, phase: number) {
    const l = cast, sway = Math.sin(t * 1.6 + phase), px = (a: number) => a * u;
    const at = (a: number, b: number): [number, number] => [x + px(a), y + px(b)];
    y += Math.round(Math.abs(sway) * u);
    limb(l, px(4.2), MID, at(-4, -14), at(-5, 4)); limb(l, px(4.2), SHADE, at(4, -14), at(5, 4));
    limb(l, px(3.2), LIGHT, at(-10, -34), at(-15, -25), at(-14 + sway * 2, -15));
    limb(l, px(3.2), MID, at(10, -34), at(15, -25), at(14 + sway * 2, -15));
    limb(l, px(1.6), DARK, at(-14, -29), at(-15, -22)); limb(l, px(1.6), DARK, at(14, -29), at(15, -22));
    oval(l, x, y - px(26), px(10.5), px(13), LIGHT);
    box(l, x - px(8), y - px(37), x + px(9), y - px(17), RIM);
    if (u > 0.8) {
      box(l, x - 6, y - 33, x + 7, y - 27, MID); box(l, x - 4, y - 24, x + 5, y - 20, MID);
      dotAt(l, x - 4, y - 31, LAMP); dotAt(l, x + 4, y - 31, LAMP);
      box(l, x - 8, y - 18, x + 9, y - 17, SHADE);
    }
    oval(l, x, y - px(40), px(6), px(3), DARK);
    oval(l, x, y - px(47), px(7.5), px(7.5), RIM);
    oval(l, x, y - px(45), px(6.6), px(2.4), DARK);
    if (u > 0.8) { limb(l, 0, BLACK, [x - 2, y - 50], [x - 2, y - 38]); limb(l, 0, BLACK, [x + 2, y - 50], [x + 2, y - 38]); }
    for (let k = 0; k < px(8); k++) { dotAt(l, x + px(7.5) - (k < px(3) ? px(3) - k : 0), y - px(51) + k, RIM); }
  }

  function wave() {
    const grow = smooth(age / 11), high = hz * (0.42 + grow * 0.5);
    const slide = age * 5;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, r = x / w;
      if (y >= hz) {
        const d = (y - hz) / (h - hz);
        const sx = clamp(Math.round(x + Math.sin(t * 0.9 + y * 0.6) * (1 + d * 4)), 0, w - 1);
        const v = 0.16 + (water[y * w + sx] - 0.42) * 1.25 + Math.sin(t * 1.4 + x * 0.09 + y * 0.8) * 0.07 + r * r * 0.32 * (1.1 - d) + Math.exp(-d * 14) * 0.2;
        buf[i] = tone(WATER, v, x, y);
        continue;
      }
      // The wall of water: tall on the left, falling away towards the sun
      const top = hz - high * (1 - smooth((r - 0.42) / 0.75) * 0.72) - (noise3(x / 21, age * 0.12, 8) - 0.5) * 7;
      if (y < top) {
        const sun = Math.max(0, 1 - Math.hypot((r - 1) * 1.1, y / h - 0.12) * 0.85);
        buf[i] = tone(WATER, 0.34 + sun * 0.66 + (wall[i] - 0.5) * 0.12, x, y);
        continue;
      }
      let yy = Math.floor(y + slide) % (2 * h); // the texture climbs
      if (yy >= h) yy = 2 * h - 1 - yy;
      const base = Math.exp(-(hz - y) / (h * 0.07)), edge = Math.exp(-(y - top) / 2.2);
      buf[i] = tone(WATER, 0.06 + (wall[yy * w + x] - 0.3) * 0.62 + base * 0.34 + edge * (0.12 + r * 0.6) + r * r * 0.14, x, y);
    }
    const sun: V = [0.72, 0.55, 0.42], L = LUT.wave;

    // The lander, waiting on the right
    if (!tall) {
      const X = w * 0.84, Y = hz + h * 0.05;
      polygon(cast, [[X, Y], [X + 6, Y - 14], [X + 22, Y - 23], [w + 9, Y - 27], [w + 9, Y + 4], [X + 8, Y + 4]], LIGHT);
      polygon(cast, [[X, Y], [X + 3, Y - 7], [X + 26, Y - 9], [X + 28, Y - 3], [w + 9, Y - 3], [w + 9, Y + 5], [X + 8, Y + 5]], SHADE);
      polygon(cast, [[X + 26, Y - 27], [w + 9, Y - 42], [w + 9, Y - 6], [X + 40, Y - 17]], MID);
      limb(cast, 0, RIM, [X + 26, Y - 27], [w, Y - 41]); limb(cast, 0, RIM, [X + 6, Y - 14], [X + 22, Y - 23]);
      for (const d of [9, 14]) oval(cast, X + d, Y - 6, 1, 3, BLACK);
      limb(cast, 1, DARK, [X + 20, Y + 4], [X + 17, Y + 14]); limb(cast, 1, DARK, [w - 4, Y + 4], [w - 2, Y + 14]);
      wade(X + 18, Math.round(Y + 12), 9, 2);
      stamp(L);
    }
    // Wreckage
    const bx = Math.round(w * 0.09), by = Math.round(hz + h * 0.1);
    oval(cast, bx, by + Math.sin(t) * 1, 9, 5, LAMP);
    limb(cast, 0, RIM, [bx - 2, by - 5], [bx + 5, by - 4]);
    wade(bx, by, 11, 0);
    stamp(L);
    // The other astronaut, further away
    const ax = Math.round(w * (tall ? 0.36 : 0.45) - smooth(age / 14) * 8), ay = Math.round(hz + h * 0.055);
    suit(ax, ay, 0.45, 2);
    wade(ax, ay - 1, 7, 2);
    stamp(L);
    // The robot rolls in: four slabs spinning around one axis
    const go = smooth(age / 7), rx = -30 + (w * (tall ? 0.3 : 0.29) + 30) * go, line = Math.round(hz + h * 0.13);
    const turnBy = spinner(-go * 9 - Math.max(0, age - 6) * 0.35 - twist * 0.02, 0.22, -0.6);
    const slabs: Solid[] = [0, 1, 2, 3].map((k) => {
      const a = (k * TAU) / 8 + 0.2, c = Math.cos(a), s = Math.sin(a), z = (k - 1.5) * 0.27;
      return { c: turnBy([0, 0, z]), ax: [turnBy([c, s, 0]), turnBy([-s * 0.21, c * 0.21, 0]), turnBy([0, 0, 0.13])], lamp: k === 1 };
    });
    solids(cast, slabs, rx, line - 15, 25, sun);
    wade(Math.round(rx), line, 22, go < 1 ? 13 : 5);
    stamp(L);
    // The astronaut closest to us
    const mx = Math.round(w * (tall ? 0.68 : 0.6)), my = Math.round(hz + h * 0.2);
    suit(mx, my, tall ? 1 : 1.15, 0);
    wade(mx, my - 2, 19, 6);
    stamp(L);
    // Spray
    for (let k = 0; k < 46; k++) {
      const X = (hash(k, 1) * w + t * (14 + hash(k, 2) * 20)) % w, Y = (hash(k, 3) * h + t * (20 + hash(k, 4) * 26)) % (hz + 20);
      buf[(Y | 0) * w + (X | 0)] = WATER[4 + (k % 2)];
    }
  }

  function hole() {
    if (baked < h) bake(h);
    const turn = t * 13 + twist * 0.8;
    for (let i = 0; i < buf.length; i++) {
      const y = (i / w) | 0, x = i - y * w;
      let dark = 1 - back[i];
      for (let k = i * HITS; k < i * HITS + HITS && hitR[k]; k++) {
        const r = (hitR[k] - DISK_IN) / (DISK_OUT - DISK_IN);
        // The inside of the disk moves faster
        const a = ((((hitA[k] + turn * (1.7 - r)) | 0) % DA) + DA) % DA;
        const n = disk[((r * DR) | 0) * DA + a];
        const body = clamp((1 - r) ** 0.8 * 1.35 + (n - 0.5) * (0.5 + r * 1.9) - r * 0.1) * smooth(r * 14);
        dark *= 1 - body * 0.94;
      }
      buf[i] = tone(FIRE, 1 - dark, x, y);
    }
    // A small planet, and the ship on its way
    const px = Math.round(w * (tall ? 0.36 : 0.33)), py = Math.round(h * (tall ? 0.21 : 0.3));
    oval(cast, px, py, 4, 4, BLACK); limb(cast, 0, RIM, [px + 4, py - 2], [px + 4, py + 2]); limb(cast, 0, LIGHT, [px + 2, py + 4], [px + 3, py + 3]);
    const go = Math.min(1, age / 30);
    ringShip(w * (tall ? 0.2 : 0.17) + go * w * 0.06, h * (tall ? 0.3 : 0.36) + go * h * 0.05, (tall ? 15 : 19) * (1 - go * 0.25), t * 0.5, -0.35, 0.4, [0.85, -0.2, 0.3], true);
    stamp(LUT.hole);
  }

  function library() {
    const F = tall ? w * 0.72 : h * 0.62, cx = w * 0.5, cy = h * 0.44;
    const roll = Math.sin(t * 0.11) * 0.16 - 0.06, cr = Math.cos(roll), sr = Math.sin(roll);
    const yaw = Math.sin(t * 0.13) * 0.16 + twist * 0.004, cw = Math.cos(yaw), sw = Math.sin(yaw);
    const ox = Math.sin(t * 0.2) * 0.25, oy = Math.cos(t * 0.17) * 0.2, oz = t * 0.32;
    const pulse = touch * ((t * 2.6) % 7);
    for (let i = 0; i < buf.length; i++) {
      const y = (i / w) | 0, x = i - y * w;
      const a = (x - cx) / F, b = (cy - y) / F;
      const u = a * cr - b * sr, dy = a * sr + b * cr;
      const dx = u * cw + sw, dz = cw - u * sw;
      // Walk through the lattice of rooms until a wall is closed
      let gx = 0, gy = 0, v = 0, cool = false;
      for (let k = 0; k < 6; k++) {
        const tx = dx > 0 ? (gx * 2 + 1 - ox) / dx : dx < 0 ? (gx * 2 - 1 - ox) / dx : 1e9;
        const ty = dy > 0 ? (gy * 2 + 1 - oy) / dy : dy < 0 ? (gy * 2 - 1 - oy) / dy : 1e9;
        const side = tx < ty, d = side ? tx : ty;
        if (d > 16) break;
        const z = oz + dz * d, cell = Math.floor(z / 2.4);
        const wallId = side ? gx * 2 + Math.sign(dx) : gy * 2 + Math.sign(dy);
        if (hash(wallId, side ? gy : gx, cell, side ? 1 : 2) < 0.36) {
          if (side) gx += Math.sign(dx); else gy += Math.sign(dy);
          continue;
        }
        const fog = Math.exp(-d * 0.24);
        if (side) {
          const Y = (oy + dy * d - gy * 2 + 1) * 2.5, row = Math.floor(Y), f = Y - row;
          const spine = Math.floor(z * 9), g = z * 9 - spine, s = hash(spine, row + gy * 9, wallId);
          if (f < 0.09) v = 0.62;
          else if (hash(Math.floor(z * 1.9), row, wallId, 7) < 0.055) { v = 1.5; cool = true; } // light from a bedroom
          else if (f > 0.6 + s * 0.36) v = 0.03;
          else v = g < 0.16 ? 0.05 : 0.18 + hash(spine, row, 3) * 0.5 + (f > 0.5 && f < 0.56 ? 0.12 : 0);
          if (hash(spine, wallId, 11) < 0.07 && g < 0.5) { v = 0.8; cool = true; } // a line of time, across every shelf
        } else {
          const bar = z * 3.6, f = bar - Math.floor(bar);
          cool = true;
          v = f < 0.2 ? 0.55 + hash(Math.floor(bar), wallId, 4) * 0.6 : 0.07 + hash(Math.floor((ox + dx * d) * 9), wallId, 5) * 0.13;
        }
        v *= fog;
        if (touch) { const near = Math.abs(d - pulse); if (near < 0.7) { v += (0.7 - near) * 0.95 * touch; cool = false; } }
        break;
      }
      buf[i] = tone(cool ? SLATE : SHELF, v * 1.1, x, y);
    }

    // The astronaut, floating and reaching out
    const l = cast, mx = w * 0.5 + Math.sin(t * 0.5) * 3, my = h * (tall ? 0.42 : 0.45) + Math.sin(t * 0.7) * 3;
    const lean = -0.12 + Math.sin(t * 0.37) * 0.1, cl = Math.cos(lean), sl = Math.sin(lean), g = tall ? 0.95 : 1.25;
    const at = (a: number, b: number): [number, number] => [mx + (a * cl - b * sl) * g, my + (a * sl + b * cl) * g];
    const kickLeg = Math.sin(t * 1.1) * 2;
    limb(l, 2.6 * g, SHADE, at(-8, 3), at(-19, 7 + kickLeg), at(-30, 12)); limb(l, 2 * g, DARK, at(-30, 12), at(-32, 14));
    limb(l, 2.3 * g, SHADE, at(12, 3), at(19, 11), at(29, 11 - touch * 5));
    limb(l, 6 * g, MID, at(11, 0), at(-5, 2));
    limb(l, 3.2 * g, LIGHT, at(-7, 1), at(-19, 0 - kickLeg), at(-31, 4)); limb(l, 2.4 * g, DARK, at(-31, 4), at(-34, 6));
    limb(l, 3 * g, LIGHT, at(10, -7), at(-4, -5)); limb(l, 1 * g, SHADE, at(6, -5), at(-3, -4));
    oval(l, ...at(20, -3), 6 * g, 6 * g, LIGHT);
    oval(l, ...at(23, -1), 3.6 * g, 4.4 * g, BLACK);
    limb(l, 0, RIM, at(24, -4), at(25, -1));
    limb(l, 2.7 * g, LIGHT, at(10, 1), at(20, 6), at(32 + touch * 3, 2 - touch * 2));
    oval(l, ...at(34 + touch * 3, 2 - touch * 2), 2.2 * g, 2 * g, MID);
    rim(l, 0, 0, w, h);
    if (touch) {
      const [hx, hy] = at(39, 0);
      for (let k = 0; k < 9; k++) { // threads of light from the hand
        const a = (k / 9) * TAU + t * 0.4, r = (6 + hash(k, Math.floor(t * 6)) * 9) * touch;
        limb(l, 0, k % 2 ? LAMP : RIM, [hx + Math.cos(a) * 3, hy + Math.sin(a) * 3], [hx + Math.cos(a) * r, hy + Math.sin(a) * r]);
      }
    }
    stamp(LUT.library);
  }

  // ---------------------------------------------------------------- frame
  const shots = { travel, wave, hole, library };
  let shot: Shot = 'travel', want: Cue = { shot: 'travel' };
  let shut = still ? 0 : 1; // the iris: 1 is closed
  const target = () => (want.shot ?? 'travel') as Shot;

  function draw() {
    shots[shot]();
    if (shut > 0) {
      const open = (1 - smooth(shut)) * 1.12;
      for (let i = 0; i < buf.length; i++) {
        const d = iris[i] - open;
        if (d > 0) buf[i] = d < 0.018 ? FIRE[6] : d < 0.05 ? FIRE[4] : FIRE[0];
      }
    }
    ctx!.putImageData(img, 0, 0);
  }

  function step(dt: number) {
    t += dt;
    age += dt;
    kick *= Math.exp(-dt * 1.5);
    twist += kick * dt;
    if (baked < h) bake(8); // spread the slow part over the first shots
    const away = shot !== target();
    shut = clamp(shut + (away ? dt : -dt) / 0.8);
    if (away && shut === 1) { shot = target(); age = 0; twist = 0; kick = 0; }
    touch = clamp(touch + (want.act === 'touch' && shot === 'library' ? dt : -dt) / 1.2);
  }

  onDragX(canvas, (dx) => {
    twist += dx;
    kick = clamp(dx * 14, -300, 300);
    if (still) draw();
  });

  layout();
  draw();
  if (!still) animate((dt) => { step(dt); draw(); });
  new ResizeObserver(() => { layout(); draw(); }).observe(canvas.parentElement!);

  return {
    cue(cue) {
      want = cue;
      if (!still) return;
      shot = target();
      age = 12;
      touch = cue.act === 'touch' ? 1 : 0;
      draw();
    },
  };
}
