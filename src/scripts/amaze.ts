/**
 * Pixel-art scene for the hidden page /amaze, a homage to Project Hail Mary: an astronaut and a rocky
 * friend in front of a green planet. Same technique as lonely.ts (low-resolution software renderer).
 *
 * Three shots: `wide` (the ship and the planet), `hull` (both on top of the ship) and `red` (the hull
 * in infrared, full of floating dots). Every change of shot goes through a wave of red.
 */
import { animate, brushes, cssColor, fitCanvas, SHADES, dither, mix, noise3, onDragX, pack, rng, TAU, type Cue, type RGB, type Scene } from './pixel';

const TW = 480, TH = 300; // texture: half a turn of longitude, repeated twice

// Shades for the ship and the characters. Each has a color in normal light and one in red light.
const { BLACK, DARK, SHADE, MID, LIGHT, RIM, LAMP } = SHADES;
const ROCK_D = 8, ROCK = 9, ROCK_L = 10;

interface View { cx: number; cy: number; R: number; idx: Int32Array; lat: Int32Array; lon: Float32Array; light: Float32Array; stars: Uint8Array }
interface Dot { x: number; y: number; r: number; v: number; hot: number; at: number; ph: number }

export function initAmaze(canvas: HTMLCanvasElement): Scene | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- colors
  const night = cssColor('--color-adrian-night'), deep = cssColor('--color-adrian-deep');
  const green = cssColor('--color-adrian-green'), lime = cssColor('--color-adrian-lime');
  const rust = cssColor('--color-adrian-rust'), hot = cssColor('--color-astrophage'), ink = cssColor('--color-ink');
  const black: RGB = [0, 0, 0];
  const ramp = (...c: RGB[]) => Uint32Array.from(c, pack);
  const GAS = ramp(night, mix(night, deep, 0.55), deep, mix(deep, green, 0.45), green, mix(green, lime, 0.5), lime);
  const STORM = ramp(night, mix(night, rust, 0.18), mix(night, rust, 0.38), mix(night, rust, 0.65), rust, mix(rust, lime, 0.35), mix(rust, lime, 0.7));
  const RED = ramp(mix(black, hot, 0.05), mix(black, hot, 0.13), mix(black, hot, 0.24), mix(black, hot, 0.4), mix(black, hot, 0.62), hot, mix(hot, ink, 0.45), mix(hot, ink, 0.85));
  const steel = mix(ink, green, 0.3);
  const rock = mix(rust, ink, 0.25);
  const LIT = ramp(black, mix(night, black, 0.5), mix(night, steel, 0.12), mix(night, steel, 0.24), mix(night, steel, 0.42), mix(night, steel, 0.72), mix(lime, ink, 0.25), mix(rust, ink, 0.35),
    mix(night, rock, 0.22), mix(night, rock, 0.42), mix(night, rock, 0.68));
  const LIT_RED = Uint32Array.from([0, 1, 2, 3, 5, 6, 7, 7, 3, 5, 6], (i) => RED[i]);
  const STAR = pack(mix(night, ink, 0.75));

  // ---------------------------------------------------------------- planet texture: noise stirred by noise
  const tone = new Float32Array(TW * TH), storm = new Float32Array(TW * TH);
  for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
    const a = (x / TW) * TAU, i = y * TW + x;
    let X = Math.cos(a) * 1.5 + 20, Y = (y / TH) * 9 + 20, Z = Math.sin(a) * 1.5 + 20;
    storm[i] = Math.max(0, Math.min(1, (noise3(X * 0.95, Y * 0.75, Z * 0.95) - 0.6) * 7));
    for (let k = 0; k < 2; k++) {
      const f = 1.5 + k * 1.7, amp = 0.85 / (k + 1);
      const p = noise3(X * f, Y * f, Z * f) * TAU * 1.5, q = noise3(X * f + 40, Y * f, Z * f) * TAU;
      X += Math.cos(p) * amp * 0.6; Y += Math.sin(p) * amp * 0.5; Z += Math.cos(q) * amp * 0.6;
    }
    const n = noise3(X * 1.6, Y * 1.6, Z * 1.6);
    const thread = 1 - Math.abs(Math.sin(n * 17)); // thin bright filaments
    tone[i] = (n - 0.5) * 0.85 + thread ** 4 * 0.24;
  }

  // ---------------------------------------------------------------- layout
  let w = 0, h = 0, tall = false, feet = 0, mx = 0;
  let img: ImageData, buf: Uint32Array;
  let wide: View, near: View;
  let ship: Uint8Array, hull: Uint8Array, cast: Uint8Array;
  let wave: Float32Array; // order in which pixels turn red
  let glow: Float32Array; // red haze
  let dots: Dot[] = [];

  function layout() {
    ({ w, h } = fitCanvas(canvas));
    Object.assign(size, { w, h });
    img = ctx!.createImageData(w, h);
    buf = new Uint32Array(img.data.buffer);
    tall = h > w;
    feet = Math.round(h * (tall ? 0.63 : 0.68));
    mx = Math.round(w * 0.5);
    wide = tall ? view(w * 0.8, h * 0.3, w * 0.78) : view(w * 0.68, h * 0.34, h * 0.72);
    near = view(w * 0.5, h * 0.62, Math.max(w * 0.72, h * 0.85));
    cast = new Uint8Array(w * h);
    buildShip();
    buildHull();
    wave = new Float32Array(w * h);
    glow = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      wave[i] = 0.12 + 0.84 * Math.max(0, Math.min(1, (noise3(x / 26, y / 26, 9) * 0.75 + dither(x, y) * 0.25 - 0.12) / 0.76));
      glow[i] = noise3(x / 40, y / 30, 3) ** 1.5 * 3.4 + Math.max(0, 1 - Math.hypot((x - w * 0.8) / (w * 0.42), (y - h * 0.86) / (h * 0.4))) * 2.6;
    }
    const rand = rng(31);
    dots = Array.from({ length: Math.round((w * h) / 48) }, (_, i) => {
      const big = i % 15 === 0;
      return {
        x: rand() * w, y: rand() * h, r: big ? 1.4 + rand() ** 3 * 9 : rand() < 0.16 ? 1 : 0,
        v: big ? 5 + rand() * 9 : 1.5 + rand() * 4, hot: rand(), at: 0.03 + rand() * 0.9, ph: rand() * TAU,
      };
    });
  }

  function view(cx: number, cy: number, R: number): View {
    cx = Math.round(cx); cy = Math.round(cy);
    const tilt = -0.3, ct = Math.cos(tilt), st = Math.sin(tilt);
    const idx: number[] = [], lat: number[] = [], lon: number[] = [], light: number[] = [];
    const stars = new Uint8Array(w * h);
    const rand = rng(17);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const nx = (x - cx) / R, ny = (cy - y) / R, d = nx * nx + ny * ny;
      const lucky = rand() < 0.004;
      if (d > 1) { if (lucky && d > 1.02) stars[y * w + x] = 1; continue; }
      const nz = Math.sqrt(1 - d);
      const rx = nx * ct - ny * st, ry = nx * st + ny * ct;
      idx.push(y * w + x);
      lat.push(Math.min(TH - 1, Math.floor((0.5 - Math.asin(ry) / Math.PI) * TH)) * TW);
      lon.push((Math.atan2(rx, nz) / Math.PI) * TW + TW * 2);
      light.push(nx * -0.42 + ny * 0.72 + nz * 0.5 + (1 - nz) ** 4 * 0.25);
    }
    return { cx, cy, R, idx: Int32Array.from(idx), lat: Int32Array.from(lat), lon: Float32Array.from(lon), light: Float32Array.from(light), stars };
  }

  // ---------------------------------------------------------------- drawing on shade layers
  const size = { w: 0, h: 0 };
  const { dotAt, box, oval, limb, rim } = brushes(size);

  /** Side view of the ship: three pressurized tubes and long thin panels. */
  function buildShip() {
    ship = new Uint8Array(w * h);
    const x = Math.round(w * (tall ? 0.24 : 0.17)), y = Math.round(h * (tall ? 0.42 : 0.46));
    const k = tall ? 0.7 : 1;
    [[-6, 88, 0], [0, 88, 4], [6, 82, 8]].forEach(([dx, len, off]) => {
      const L = len * k;
      for (let s = 0; s < L; s++) {
        dotAt(ship, x + dx - s * 0.05, y - 7 - s, s % 6 ? MID : LIGHT);
        dotAt(ship, x + dx + 3 + s * 0.07, y + 11 + off + s, s % 6 ? SHADE : MID);
      }
    });
    const tube = (x0: number, y0: number, len: number, r: number, slope: number) => {
      for (let s = 0; s < len; s++) for (let d = -r; d <= r; d++) {
        const ring = s % 11 === 0 || s > len - 3;
        dotAt(ship, x0 + s, y0 + s * slope + d, d === -r ? RIM : ring ? DARK : d < 0 ? LIGHT : d < r - 1 ? MID : SHADE);
      }
    };
    tube(x + 6, y + 1, 36 * k, 2, 0.03);
    tube(x + 2, y - 8, 38 * k, 3, 0.12);
    tube(x + 8, y + 9, 42 * k, 3, 0.12);
    box(ship, x - 9, y - 6, x + 8, y + 9, DARK);
    box(ship, x + 3, y - 5, x + 14, y + 6, LIGHT);
    box(ship, x + 6, y - 5, x + 7, y + 6, DARK);
    for (let s = 0; s < 12; s++) dotAt(ship, x - 8 + ((s * 7) % 15), y - 4 + ((s * 5) % 11), s % 4 ? SHADE : LAMP);
  }

  /** The dome the characters stand on, the side modules and the folding mast. */
  function buildHull() {
    hull = new Uint8Array(w * h);
    const rx = tall ? w * 0.6 : h * 0.62, ry = h - feet + (tall ? 30 : 26);
    // Side modules
    const my = feet + Math.round(ry * 0.52), mr = Math.round(h * 0.055);
    for (let x = 0; x < w; x++) for (let d = -mr; d <= mr; d++) {
      const s = Math.abs(x - mx), seam = s % 37 < 2 || (s % 37 > 17 && s % 37 < 19 && d < 2);
      dotAt(hull, x, my + d, d === -mr ? (s % 37 > 3 ? RIM : MID) : seam ? BLACK : d < -mr * 0.4 ? MID : d < mr * 0.3 ? SHADE : DARK);
    }
    for (const sx of [-1, 1]) {
      const px = mx + sx * (rx + 24);
      oval(hull, px, my, mr - 2, mr - 2, MID); oval(hull, px, my, mr - 4, mr - 4, BLACK); oval(hull, px, my, 2, 2, SHADE);
    }
    // Dome with rings and ribs
    for (let y = 0; y < h - feet; y++) {
      const v = (y + 0.5) / ry, half = Math.sqrt(Math.max(0, 1 - (1 - v) ** 2)) * rx;
      for (let x = Math.ceil(-half); x <= half; x++) {
        const u = x / Math.max(1, half), arc = v + u * u * 0.07 * (1 - v);
        const ring = (arc * 8.5) % 1 < 0.11, rib = Math.abs(((u * 7 + 7.5) % 1) - 0.5) < 0.035;
        const shine = 0.62 - Math.abs(u + 0.25) * 0.75 - v * 0.3 + (noise3(x / 7, y / 5, 6) - 0.5) * 0.45;
        const lit = shine > dither(x + 200, y) * 0.55;
        dotAt(hull, mx + x, feet + y, ring || rib ? BLACK : lit ? (shine > 0.5 ? LIGHT : MID) : shine > -0.15 ? SHADE : DARK);
      }
    }
    rim(hull, 0, 0, w, h);
    // Folding mast with its camera, behind the characters and to the right
    const ax = mx + 74, top = feet - 34, base = feet + 14;
    for (let s = 0; s < 4; s++) {
      const y0 = base - ((base - top - 4) * s) / 4, y1 = base - ((base - top - 4) * (s + 1)) / 4;
      limb(hull, 0, SHADE, [ax - 6, y0], [ax + 6, y1]);
      limb(hull, 0, MID, [ax + 6, y0], [ax - 6, y1]);
    }
    box(hull, ax - 13, top - 5, ax + 14, top + 5, DARK);
    box(hull, ax - 10, top - 7, ax + 11, top - 5, DARK);
    for (const dx of [-13, -5, 4, 12]) box(hull, ax + dx, top - 4, ax + dx + 1, top + 4, MID);
    box(hull, ax - 10, top - 8, ax + 11, top - 7, RIM);
  }

  const ease = (v: number) => v * v * (3 - 2 * v);

  /** The astronaut seen from behind. */
  function human(x: number, y: number) {
    const l = cast, b = ease(bump), c = ease(cheer), sway = Math.sin(t * 0.9) * 0.8;
    y += Math.sin(t * 0.8) * 0.7 - 1;
    limb(l, 0, SHADE, [x - 4, y - 24], [x - 16, y - 10 + sway * 2], [x - 20, feet + 12]); // tether
    limb(l, 3, SHADE, [x - 4, y - 23], [x - 5, y - 12], [x - 6 + sway * 0.4, y - 2]);
    limb(l, 3, DARK, [x + 4, y - 23], [x + 5, y - 12], [x + 4, y - 3]);
    oval(l, x - 7, y - 1, 3.4, 2, MID); oval(l, x + 5, y - 1, 3.4, 2, SHADE);
    for (const k of [-12, -6]) { box(l, x - 8, y + k, x - 2, y + k + 1, DARK); box(l, x + 2, y + k, x + 8, y + k + 1, BLACK); }
    limb(l, 2.5, SHADE, [x - 8, y - 39], [x - 13, y - 31 - c * 9], [x - 15 + sway, y - 23 - c * 27]);
    // The right arm goes up to celebrate, or out to bump fists
    limb(l, 2.5, DARK, [x + 8, y - 39], [x + 13 + b, y - 31 - c * 9 + b * 2], [x + 14 + b * 5, y - 23 - c * 27 - b * 4]);
    oval(l, x + 14 + b * 5, y - 22 - c * 28 - b * 4, 2.4, 2.4, MID);
    oval(l, x - 15 + sway, y - 22 - c * 28, 2.4, 2.4, MID);
    oval(l, x, y - 33, 8, 10, SHADE);
    oval(l, x, y - 47, 6, 6, MID); oval(l, x + 1, y - 46, 5, 5, SHADE);
    box(l, x - 7, y - 43, x + 8, y - 26, MID); // backpack
    box(l, x - 5, y - 41, x + 6, y - 35, SHADE); box(l, x - 7, y - 32, x + 8, y - 31, DARK); box(l, x - 1, y - 30, x + 1, y - 27, LIGHT);
    dotAt(l, x + 5, y - 29, LAMP);
  }

  /** Five legs, no face, very good at engineering. */
  function rocky(x: number, y: number) {
    const l = cast, b = ease(bump), c = ease(cheer) * (1 - ease(bump));
    const by = y - 13 + Math.sin(t * 1.7) * 0.6 - c * Math.abs(Math.sin(t * 7)) * 2;
    const claw = (cx: number, cy: number, dir: number) => {
      for (const k of [-2, 0, 2]) limb(l, 0, ROCK_L, [cx, cy], [cx + k, cy + dir * 3]);
    };
    /** Leg from the shell to a high knee, then down to a thin foot. */
    const leg = (x0: number, kx: number, ky: number, fx: number, fy: number, c1: number, c2: number) => {
      limb(l, 1.8, c1, [x + x0, by - 1], [x + kx, ky]);
      limb(l, 1.2, c2, [x + kx, ky], [x + fx, fy]);
      oval(l, x + kx, ky, 2, 2, c2);
    };
    // Two back legs
    leg(-5, -11, by - 9, -12, y - 2, ROCK_D, ROCK_D);
    leg(5, 12, by - 9, 13, y - 2, ROCK_D, ROCK_D);
    // Side legs: both go up when happy; the left one reaches out for the fist bump
    const wig = Math.sin(t * 9) * 2 * c, up = Math.max(b, c);
    const lx = -22 + b * 2 + wig, ly = y - 3 - b * 22 - c * 30;
    const rx = 23 - wig, ry = y - 3 - c * 30;
    leg(-8, -17, by - 7 + up * 5, lx, ly, ROCK, ROCK);
    leg(8, 18, by - 7 + c * 5, rx, ry, ROCK_D, ROCK);
    if (b > 0.5) oval(l, x + lx, ly, 2.2, 2.2, ROCK_L); else claw(x + lx, ly, c > 0.3 ? -1 : 1);
    claw(x + rx, ry, c > 0.3 ? -1 : 1);
    // Shell: domed on top, flat below, with cracked facets
    for (let yy = -8; yy <= 5; yy++) {
      const half = yy < 0 ? 11 * Math.sqrt(1 - (yy / 8.6) ** 2) : 11 - yy * 1.3;
      for (let xx = Math.ceil(-half); xx <= half; xx++) {
        const n = noise3(xx / 4 + 7, yy / 3 + 7, 2);
        const crack = Math.abs(n - 0.5) < 0.035 || (xx + 30 + (yy >> 1)) % 9 === 0 && yy > -5;
        dotAt(l, x + xx, by + yy, crack ? ROCK_D : yy + xx * 0.35 < -2 + n * 4 ? ROCK_L : yy < 2 ? ROCK : ROCK_D);
      }
    }
    // Front leg
    leg(1, 3, by + 3, 1, y - 1, ROCK, ROCK_L);
    claw(x + 1, y - 1, 1);
  }

  // ---------------------------------------------------------------- frame
  let t = 0, turn = 60, speed = 5;
  let shot: 'wide' | 'hull' = 'wide', want: Cue = { shot: 'wide' };
  let red = still ? 0 : 1; // the page opens inside the red cloud
  let cheer = 0, bump = 0;

  function draw() {
    const v = shot === 'wide' ? wide : near;
    const inRed = (i: number) => red > wave[i];

    for (let i = 0; i < buf.length; i++) {
      if (inRed(i)) {
        const g = Math.min(4.99, glow[i] * (0.55 + 0.45 * red)), lo = g | 0;
        buf[i] = RED[lo + (g - lo > dither(i % w, (i / w) | 0) ? 1 : 0)];
      } else buf[i] = v.stars[i] ? STAR : GAS[0];
    }

    const shift = ((turn % TW) + TW) % TW;
    for (let i = 0; i < v.idx.length; i++) {
      const p = v.idx[i], y = (p / w) | 0, x = p - y * w;
      const tex = v.lat[i] + (((v.lon[i] + shift) | 0) % TW), L = v.light[i];
      const lit = Math.max(0, L * 0.88 + 0.1), s = storm[tex];
      let c = Math.max(0, Math.min(0.999, lit * (0.86 + tone[tex] * 1.25) - s * 0.1));
      const th = dither(x, y);
      if (inRed(p)) {
        // In infrared the planet is only a faint shape
        c = Math.min(4.99, c * 1.7 + glow[p] * 0.55);
        const lo = c | 0;
        buf[p] = RED[lo + (c - lo > th ? 1 : 0)];
      } else {
        c *= 6;
        const lo = c | 0;
        buf[p] = (s > th ? STORM : GAS)[Math.min(6, lo + (c - lo > th ? 1 : 0))];
      }
    }

    const paint = (l: Uint8Array, dy = 0) => {
      for (let i = 0; i < l.length; i++) {
        const j = i + dy * w;
        if (l[i] && j >= 0 && j < buf.length) buf[j] = (inRed(j) ? LIT_RED : LIT)[l[i]];
      }
    };
    if (shot === 'wide') paint(ship, Math.round(Math.sin(t * 0.4) * 1.5));
    else {
      paint(hull);
      cast.fill(0);
      human(mx - 17, feet + 3);
      rocky(mx + 26, feet + 4);
      rim(cast, mx - 45, feet - 75, mx + 55, feet - 5);
      paint(cast);
    }

    // Floating dots: a few announce the change, then they are everywhere
    for (const d of dots) {
      if (d.at > red) continue;
      const x = Math.round(d.x), y = Math.round(d.y);
      const flick = Math.sin(t * 2.2 + d.ph);
      const core = d.hot > 0.82 ? RED[7] : d.hot > 0.45 ? RED[6] : RED[5];
      if (d.r < 1.4) {
        if (flick < -0.85) continue;
        dotTo(x, y, core);
        if (d.r) { dotTo(x + 1, y, core); dotTo(x, y + 1, core); dotTo(x + 1, y + 1, RED[5]); }
        continue;
      }
      // Out of focus: a glowing disc, brighter towards one side. Small ones are almost white.
      const r = d.r * Math.min(1, (red - d.at) * 5 + 0.3), soft = r > 3.2;
      const reach = Math.ceil(r * 1.7);
      for (let yy = -reach; yy <= reach; yy++) for (let xx = -reach; xx <= reach; xx++) {
        const q = Math.hypot(xx * 1.12, yy) / r, th = dither(x + xx, y + yy);
        if (q > 1) { if ((1.7 - q) * 0.45 > th) dotTo(x + xx, y + yy, RED[4]); continue; }
        const lit = (soft ? 0.5 : 1.25) - Math.hypot(xx + r * 0.3, yy + r * 0.35) / r * 0.55 + flick * 0.08 + d.hot * 0.35;
        dotTo(x + xx, y + yy, lit > th + 0.45 ? RED[7] : lit > th ? RED[6] : RED[5]);
      }
    }
    ctx!.putImageData(img, 0, 0);
  }
  const dotTo = (x: number, y: number, c: number) => { if (x >= 0 && x < w && y >= 0 && y < h) buf[y * w + x] = c; };

  const targetShot = () => (want.shot === 'wide' ? 'wide' : 'hull');

  function step(dt: number) {
    t += dt;
    speed += (5 - speed) * (1 - Math.exp(-dt * 0.9));
    turn -= speed * dt;
    // Go fully red, swap the shot behind it, then let the red dissolve
    const goal = shot !== targetShot() || want.shot === 'red' ? 1 : 0;
    red = goal > red ? Math.min(1, red + dt / 1.5) : Math.max(goal, red - dt / 2);
    if (red === 1) shot = targetShot();
    const calm = shot === 'hull' && red < 0.5;
    const to = (v: number, on: boolean) => (on ? Math.min(1, v + dt / 0.8) : Math.max(0, v - dt / 0.6));
    cheer = to(cheer, calm && want.act === 'cheer');
    bump = to(bump, calm && want.act === 'bump' && cheer < 0.1);
    for (const d of dots) {
      d.x += (d.v * 0.8 + Math.sin(t * 0.6 + d.ph) * 2) * dt;
      d.y -= (d.v * 0.7 + Math.cos(t * 0.5 + d.ph) * 2) * dt;
      if (d.x > w + 9) d.x -= w + 18;
      if (d.y < -9) d.y += h + 18;
    }
  }

  onDragX(canvas, (dx) => {
    const cols = dx * (TW / (Math.PI * (shot === 'wide' ? wide : near).R));
    turn -= cols;
    speed = Math.max(-150, Math.min(150, cols * 12));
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
      shot = targetShot();
      red = cue.shot === 'red' ? 1 : 0;
      cheer = cue.act === 'cheer' ? 1 : 0;
      bump = cue.act === 'bump' ? 1 : 0;
      draw();
    },
  };
}
