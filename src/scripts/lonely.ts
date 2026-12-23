/**
 * Pixel-art scene for the hidden page: a rotating hologram of the Earth over a flooded, ruined city.
 *
 * - No libraries: a small software renderer writes a low-resolution buffer that CSS scales up.
 * - The planet is a real sphere: each pixel is projected once to latitude/longitude, then the
 *   texture scrolls under it. Shades are ordered-dithered down to a short palette.
 * - Colors are read from the CSS variables in src/styles/global.css.
 * - Pauses when the tab is hidden. prefers-reduced-motion draws still frames only.
 */
import { animate, cssColor as color, fitCanvas, dim, dither, mix, noise3, onDragX, pack, rng, TAU, type RGB, type Scene } from './pixel';

const TW = 360, TH = 180; // planet texture

// Land mask, 180x90, 1 bit per pixel, from -180/90. Data: Natural Earth 110m (public domain).
const LAND = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAfAP8DAAAAAAAAAAAAAAAAAAAAAADo//z//wcAAAAAAAACAAAAAAAAAAAAhvvw//8PAPABAAAAwAMAAAAAAAAAwADkw////wEABAAAAABgAAAAAAAAAADAUT8A/v8PAAAAAAwA/j8AuAEAAAAAcBHtDcD/fwAAAAAwAPz/fwMAABCAAQD5w/wD8P8FAAAMAIL7//9//xOAAP/ff0668QD/HwAA+A8At///////v3/w/////x8++B8AAOD/1//7////////jP////+/+AE/gAcAn9f//////////w/w/////wEs4AEAAHz+////////////gL////8HeAAcAADg5///////////9ADgAf7/f4AnAAAAAH78////////H0QAAAiA//8f8AcAAIBB4////////38ADwAQAOD//5//AQAAHAT/////////A3AAAAAA/v//+T8AAGDz//////////8DAQAAAMD/////AwAAsP//////////LwAAAAAA6P///2IAAAD+//////////8CAAAAAAD///8/CAAA4P//////////JwAAAAAA8P///wYAAAD+/unz/////z8AAAAAAAD///8HAAAA/pgPPP//////MQAAAAAA8P//PwAAAMBD9v7n/////wcBAAAAAAD///8AAAAAPkD7f/7///8hEAAAAAAA4P//DwAAAIDhAv/n////f8YAAAAAAAD8//8AAAAA+AdE//////8jDwAAAAAAgP//AwAAAMD/APD/////PxgAAAAAAADw/x8AAAAA/n/v//////8HAAAAAAAAAPwDAgAAAOD////7////fwAAAAAAAACgHyAAAACA//9/f/7///8DAAAAAAAAAPQBAAAAAPj//+cv+P//PwAAAAAAAAAAHjAAAADA/////g/+//8EAAAAAAAAAOBhCAAAAP7//99/4D//AAAAAAAAAAAAPAMEAADA////+Qf84BcAAAAAAAAAAAA/AAAAAPz//58fgAf+QAAAAAAAAAAAAA8AAADg////ewA4gA8EAAAAAAAAAADAAAAAAPz//38BgAP4QQAAAAAAAAAAAAgPAADA////zwAwgAwQAAAAAAAAAAAA9Q8AAPj///8HAAVIAAAAAAAAAAAAAID/AQAA////fwBAAAAQAAAAAAAAAAAA+P8AAGDh//8DAAA0GAAAAAAAAAAAAID/HwAAAPj/HwAAgMIBAAAAAAAAAAAA/P8BAACA//8AAAAYXgAAAAAAAAAAAMD/fwAAAPz/BwAAAOOBAQAAAAAAAAAA/P8/AACA/z8AAABgbtQBAAAAAAAAAOD//w8AAPD/AwAAAAQIeAAAAAAAAAAA/P//AQAA/z8AAACAA4APAQAAAAAAAID//w8AAPD/AwAAAAARsEAAAAAAAAAA+P9/AAAA/j8AAAAAAAAAAAAAAAAAAAD//wcAAPD/QwAAAACAIwAAAAAAAAAA8P9/AAAA/z8EAAAAAD8GIAAAAAAAAAD8/wMAAPD/cQAAAAD4ZwAAAAAAAAAAgP8/AAAA/w8HAAAAgP8HAAAAAAAAAAD4/wMAAOD/MAAAAAD//wEBAAAAAAAAgP8PAAAA/g8DAAAA+P8fAAAAAAAAAAD4PwAAAOB/EAAAAID//wMAAAAAAAAAgP8DAAAA/AMAAAAA+P9/AAAAAAAAAAD8HwAAAMA/AAAAAID//wcAAAAAAAAAwP8BAAAA+AEAAAAA8P9/AAAAAAAAAAD8DwAAAIAPAAAAAAAP/gMAAAAAAAAAwB8AAAAAAAAAAAAAEIAfAAEAAAAAAAD+AwAAAAAAAAAAAAAA8AEgAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAYAAAAAAABeAAAAAAAAAAAAAAAAwAAwAAAAAAAAwAMAAAAAAAAAAAAAAAAIgAEAAAAAAAAeAAAAAAAAAAAAAAAAAAAMAAAAAAAA4AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAABAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAB4AEDwn/8HAAAAAAAAAAAwAAAAAACA/P/h/////w8AAAAAAAAAwAcAAAD4////z///////PwAAAAAAHALwAACA//////////////8HAADw/y///wMAAP7/////////////HwAA+P///38AAID///////////////8AAPL/////BwAO////////////////DwAA8P////8HEPD//////////////z8AAOD/////////////////////////H/AfwP//////////////////////////////////////////////////////////////////////////////////////';

// k: body, p: light from the hologram, s: skin
const HUMAN = [
  '...kkk....', '..pkkkk...', '..skkkk...', '..sskkk...', '...pkk....', '..pkkkk...',
  '.pkkkkkk..', '.pkkkkkk..', '.pkkkkkk..', '.pkkkkkk..', '.pkkkkkk..', '.pkkkkkk..',
  '..pkkkkk..', '..pkkkkkk.', '..pkkkkkk.', '..pkkkkkk.', '..pkkkkkk.', '..pkkk.kk.',
];
const LEGS = [
  ['...pk.kk..', '...pk.kk..', '...pk.kk..', '..pkk.kk..'],
  ['...pkkk...', '...pkkk...', '..pk..kk..', '..pk...kk.'],
];

export function initLonely(canvas: HTMLCanvasElement): Scene | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------- colors
  const night = color('--color-holo-night'), haze = color('--color-holo-haze');
  const pink = color('--color-holo-pink'), blue = color('--color-holo-blue');
  const accent = color('--color-accent'), ink = color('--color-ink');
  const ramp = (...c: RGB[]) => Uint32Array.from(c, pack);
  const OCEAN = ramp(mix(night, blue, 0.1), mix(night, blue, 0.26), mix(night, blue, 0.5), mix(blue, haze, 0.2), blue, mix(blue, ink, 0.4));
  const SOIL = ramp(mix(night, haze, 0.35), mix(night, haze, 0.8), mix(haze, pink, 0.4), mix(haze, pink, 0.8), mix(pink, ink, 0.2), mix(pink, ink, 0.6));
  const SKY = ramp(night, mix(night, haze, 0.14), mix(night, haze, 0.3), mix(night, haze, 0.5), mix(night, haze, 0.75), haze, mix(haze, pink, 0.35));
  const CLOUD = pack(mix(pink, ink, 0.8)), EMBER = pack(accent), EMBER_HOT = pack(mix(accent, ink, 0.5));
  const RIM = pack(mix(blue, ink, 0.55)), BLACK = pack(mix(night, [0, 0, 0], 0.45));
  const EDGE = pack(mix(haze, pink, 0.6)), SKIN = pack(mix(pink, ink, 0.55)), PINK = pack(pink), BLUE = pack(blue), INK = pack(ink);

  // ---------------------------------------------------------------- planet texture
  const land = Uint8Array.from(atob(LAND), (c) => c.charCodeAt(0));
  const texLand = new Uint8Array(TW * TH), texTone = new Float32Array(TW * TH), texCloud = new Uint8Array(TW * TH);
  {
    const rand = rng(7);
    for (let y = 0; y < TH; y++) {
      const la = Math.PI / 2 - ((y + 0.5) / TH) * Math.PI;
      for (let x = 0; x < TW; x++) {
        const lo = (x / TW) * TAU, i = y * TW + x;
        const X = Math.cos(la) * Math.cos(lo), Y = Math.sin(la), Z = Math.cos(la) * Math.sin(lo);
        const bit = (y >> 1) * 180 + (x >> 1);
        const isLand = (land[bit >> 3] >> (bit & 7)) & 1;
        const n = noise3(X * 5 + 9, Y * 5 + 9, Z * 5 + 9) * 0.6 + noise3(X * 13 + 30, Y * 13 + 30, Z * 13 + 30) * 0.4;
        texTone[i] = (n - 0.5) * (isLand ? 0.75 : 0.3) + (Math.abs(la) > 1.2 ? 0.3 : 0);
        // 2 = land with a fire that only shows on the night side
        texLand[i] = isLand ? (Math.abs(la) < 1.1 && n > 0.46 && rand() < 0.16 ? 2 : 1) : 0;
        const c = noise3(X * 3 + 50, Y * 8 + 50, Z * 3 + 50) * 0.65 + noise3(X * 9 + 70, Y * 18 + 70, Z * 9 + 70) * 0.35;
        texCloud[i] = c > 0.64 ? 1 : 0;
      }
    }
  }

  // ---------------------------------------------------------------- layout
  let w = 0, h = 0, R = 0, cx = 0, cy = 0, hz = 0, feet = 0, manX = 0;
  let img: ImageData, buf: Uint32Array, sky: Uint32Array, city: Uint32Array, front: Uint32Array, row: Uint32Array;
  let pIdx: Int32Array, pLat: Int32Array, pLon: Float32Array, pLight: Float32Array;
  let ash: { x: number; y: number; vx: number; vy: number; hot: boolean }[] = [];

  function layout() {
    ({ w, h } = fitCanvas(canvas));
    const tall = h > w;
    R = Math.floor(tall ? Math.min(w * 0.43, h * 0.25) : Math.min(h * 0.37, w * 0.3));
    cx = Math.round(w * (tall ? 0.46 : 0.4));
    cy = Math.round(h * (tall ? 0.49 : 0.42));
    hz = Math.round(tall ? cy + R * 0.92 : h * 0.76);
    feet = Math.round(tall ? hz + 6 : h * 0.79);
    manX = Math.round(w * (tall ? 0.72 : 0.77));
    img = ctx!.createImageData(w, h);
    buf = new Uint32Array(img.data.buffer);
    row = new Uint32Array(w);
    buildPlanet();
    buildSky();
    buildCity();
    buildFront();
    const rand = rng(3);
    ash = Array.from({ length: Math.round((w * h) / 1300) }, () => ({
      x: rand() * w, y: rand() * h, vx: -2 - rand() * 7, vy: 2 + rand() * 6, hot: rand() < 0.2,
    }));
  }

  function buildPlanet() {
    const tilt = 0.41, ct = Math.cos(tilt), st = Math.sin(tilt);
    const idx: number[] = [], lat: number[] = [], lon: number[] = [], light: number[] = [];
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
      const px = cx + x, py = cy + y;
      const nx = x / (R + 0.5), ny = -y / (R + 0.5), d = nx * nx + ny * ny;
      if (d > 1 || px < 0 || px >= w || py < 0 || py >= h) continue;
      const nz = Math.sqrt(1 - d);
      const rx = nx * ct - ny * st, ry = nx * st + ny * ct;
      idx.push(py * w + px);
      lat.push(Math.min(TH - 1, Math.floor(((Math.PI / 2 - Math.asin(ry)) / Math.PI) * TH)) * TW);
      lon.push((Math.atan2(rx, nz) / TAU) * TW + TW);
      light.push(nx * -0.55 + ny * 0.5 + nz * 0.67);
    }
    pIdx = Int32Array.from(idx); pLat = Int32Array.from(lat);
    pLon = Float32Array.from(lon); pLight = Float32Array.from(light);
  }

  function buildSky() {
    sky = new Uint32Array(w * h);
    const rand = rng(11);
    const n = SKY.length - 1;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const d = Math.hypot(x - cx, y - cy) / R;
      const glow = d > 1 ? Math.max(0, 1 - (d - 1) / 1.1) ** 2 * 0.62 : 0;
      const ground = Math.max(0, 1 - Math.abs(y - hz) / (h * 0.34)) ** 1.6 * 0.5;
      // Lit smog behind the human, so the silhouette reads
      const back = Math.max(0, 1 - Math.hypot((x - manX - 4) / 34, (y - feet + 12) / 30)) * 0.75;
      const smog = (noise3(x / 38, y / 9, 4) - 0.5) * 0.22;
      const v = Math.max(0, Math.min(0.999, glow + ground + back + smog + 0.05)) * n;
      const lo = Math.floor(v);
      sky[y * w + x] = SKY[Math.min(n, lo + (v - lo > dither(x, y) ? 1 : 0))];
      if (y < hz * 0.7 && d > 1.15 && rand() < 0.0035) sky[y * w + x] = rand() < 0.3 ? INK : EDGE;
    }
    // Atmosphere: a dithered rim of light around the sphere
    for (let y = -R - 5; y <= R + 5; y++) for (let x = -R - 5; x <= R + 5; x++) {
      const px = cx + x, py = cy + y, d = Math.hypot(x, y) - R;
      if (px < 0 || px >= w || py < 0 || py >= h || d < 0 || d > 5) continue;
      if (1 - d / 5 > dither(px, py)) sky[py * w + px] = x + y < 0 ? BLUE : PINK;
    }
  }

  const fill = (l: Uint32Array, x0: number, y0: number, x1: number, y1: number, c: number) => {
    for (let y = Math.max(0, Math.round(y0)); y < Math.min(h, y1); y++)
      for (let x = Math.max(0, Math.round(x0)); x < Math.min(w, x1); x++) l[y * w + x] = c;
  };

  /** Two rows of broken towers on the horizon. */
  function buildCity() {
    city = new Uint32Array(w * h);
    const rand = rng(23);
    const tones = [pack(mix(night, haze, 0.42)), pack(mix(night, haze, 0.16))];
    for (let k = 0; k < 2; k++) {
      for (let x = -4; x < w;) {
        const bw = 5 + Math.floor(rand() * (k ? 13 : 9));
        // Lower in front of the planet, taller towards the sides
        const near = Math.min(1, Math.max(0.12, (Math.abs(x + bw / 2 - manX - 4) - 10) / 26)); // gap behind the human
        const open = Math.min(1, Math.abs(x + bw / 2 - cx) / (R * 1.25));
        const bh = h * (0.025 + rand() * (k ? 0.07 : 0.1)) * (0.55 + open * 1.7) * near;
        let bite = 0;
        const slope = (rand() - 0.5) * 1.6;
        for (let i = 0; i < bw; i++) {
          bite = Math.max(0, bite + (rand() < 0.45 ? Math.round((rand() - 0.45) * 5) : 0));
          fill(city, x + i, hz - bh + bite + Math.max(0, slope * i), x + i + 1, hz, tones[k]);
        }
        if (rand() < 0.3) fill(city, x + (bw >> 1), hz - bh - 4 - rand() * 7, x + (bw >> 1) + 1, hz - bh + 3, tones[k]); // rebar, antennas
        if (k) for (let yy = hz - bh + 7; yy < hz - 2; yy += 3) for (let xx = x + 2; xx < x + bw - 1; xx += 2)
          if (rand() < 0.035) fill(city, xx, yy, xx + 1, yy + 1, EMBER);
        x += bw + (rand() < 0.35 ? Math.floor(rand() * 7) : 0);
      }
    }
  }

  /** The broken bridge the human stands on, with its railing and gantry. */
  function buildFront() {
    front = new Uint32Array(w * h);
    const rand = rng(5);
    const x0 = manX - 15;
    const thick = Math.max(6, Math.round(h * 0.035));
    for (let y = 0; y < thick; y++) {
      const nib = Math.round(y * 0.9 + rand() * 4);
      fill(front, x0 + nib, feet + y, w, feet + y + 1, y ? BLACK : EDGE);
    }
    for (let i = 0; i < 4; i++) fill(front, x0 - 1 - rand() * 4, feet + 2 + i * 1.6, x0 + 6, feet + 3 + i * 1.6, BLACK); // bent rebar
    for (let x = manX + 28; x < w; x += 46) { // piers
      fill(front, x, feet + thick, x + 7, h, BLACK);
      fill(front, x - 3, feet + thick, x + 10, feet + thick + 3, BLACK);
    }
    // Railing, with missing pieces
    const top = feet - 9;
    for (let x = manX + 13; x < w; x++) {
      if ((x - manX - 13) % 9 === 0) fill(front, x, top, x + 1, feet, BLACK);
      if ((x - manX) % 41 > 5) { front[top * w + x] = EDGE; front[(top + 1) * w + x] = BLACK; }
      if ((x - manX) % 57 > 9) front[(top + 5) * w + x] = BLACK;
    }
    // Gantry
    const gx = manX + 24, gt = feet - Math.round(h * 0.33);
    fill(front, gx, gt, gx + 3, feet, BLACK);
    fill(front, gx, gt, gx + 1, feet, EDGE);
    fill(front, gx - 4, gt, w, gt + 4, BLACK);
    fill(front, gx - 4, gt, w, gt + 1, EDGE);
    for (let x = gx + 8; x < w; x += 17) fill(front, x, gt + 4, x + 1, gt + 6 + rand() * 18, BLACK); // loose cables
  }

  // ---------------------------------------------------------------- frame
  let t = 0, turn = 200, speed = 7; // texture columns, columns per second
  let guest = 0, guestOn = false; // 0 = off-screen, 1 = next to the human
  let glitchUntil = 0, nextGlitch = 4;

  const put = (x: number, y: number, c: number) => { if (x >= 0 && x < w && y >= 0 && y < h) buf[y * w + x] = c; };

  function person(x: number, legs: number, small: boolean, lit: number) {
    const body = small ? HUMAN.filter((_, i) => i !== 7 && i !== 9) : HUMAN;
    const rows = [...body, ...LEGS[legs]];
    const y0 = feet - rows.length;
    for (let r = 0; r < rows.length; r++) {
      // The hem of the coat moves with the wind
      const wind = r > 13 && r < body.length ? Math.round((Math.sin(t * 2.6 + r * 0.7) + 0.4) * 0.8) : 0;
      for (let c = 0; c < 10; c++) {
        const ch = rows[r][c];
        if (ch === '.') continue;
        put(x + c + (c > 5 ? wind : 0), y0 + r, ch === 'k' ? BLACK : ch === 's' ? SKIN : lit);
      }
    }
  }

  function draw() {
    buf.set(sky);
    // Hologram light smearing away from the planet
    for (let i = 0; i < 9; i++) {
      const y = cy + Math.round(Math.sin(i * 2.4 + 1) * R * 0.86);
      const edge = Math.sqrt(Math.max(0, R * R - (y - cy) ** 2));
      const len = R * (0.35 + 0.45 * Math.abs(Math.sin(t * 0.35 + i * 1.7)));
      for (let k = 0; k < len; k++) if (1 - k / len > dither(k, y) + 0.12) put(Math.round(cx - edge - k), y, i % 3 ? BLUE : PINK);
    }

    const shift = ((turn % TW) + TW) % TW, clouds = (((turn * 1.25) % TW) + TW) % TW;
    for (let i = 0; i < pIdx.length; i++) {
      const p = pIdx[i], y = (p / w) | 0, x = p - y * w;
      const tex = pLat[i] + (((pLon[i] + shift) | 0) % TW);
      const kind = texLand[tex], light = pLight[i];
      let c: number;
      if (light > 0.12 && texCloud[pLat[i] + (((pLon[i] + clouds) | 0) % TW)] && light > dither(x, y) * 0.7) c = CLOUD;
      else if (kind === 2 && light < 0.22) c = (tex * 7 + ((t * 5) | 0)) % 23 < 3 ? EMBER_HOT : EMBER;
      else {
        const v = Math.max(0, Math.min(4.99, (light * 0.95 + 0.06 + texTone[tex] * Math.max(0.15, light)) * 5));
        const lo = v | 0;
        c = (kind ? SOIL : OCEAN)[lo + (v - lo > dither(x, y) ? 1 : 0)];
      }
      buf[p] = y % 3 === 0 ? dim(c, 205) : c; // scanlines
    }

    // Glitch: a few bands of the hologram slip sideways
    if (t < glitchUntil) {
      const step = Math.floor(t * 12);
      for (let b = 0; b < 3; b++) {
        const y0 = cy - R + (((step * 37 + b * 53) % (2 * R)) | 0), dx = 3 + ((step * 7 + b * 5) % 8);
        for (let y = y0; y < y0 + 3 + b * 2 && y < cy + R; y++) {
          if (y < 0 || y >= h) continue;
          row.set(buf.subarray(y * w, y * w + w));
          for (let x = Math.max(0, cx - R - 8); x < Math.min(w - dx, cx + R + 8); x++) buf[y * w + x] = row[x + dx];
        }
      }
    }

    for (let i = 0, n = hz * w; i < n; i++) if (city[i]) buf[i] = city[i];

    // Flood water: the scene above, mirrored and broken by ripples
    for (let y = hz; y < h; y++) {
      const depth = (y - hz) / (h - hz);
      const sy = Math.max(0, hz - 1 - Math.round((y - hz) * 1.9));
      const wave = Math.round(Math.sin(y * 1.3 + t * 1.8) * (1 + depth * 3.5));
      const k = Math.round((0.72 - depth * 0.5) * 256 * (y % 4 === 0 ? 0.6 : 1));
      for (let x = 0; x < w; x++) buf[y * w + x] = dim(buf[sy * w + Math.max(0, Math.min(w - 1, x + wave))], k);
    }

    for (let i = 0; i < front.length; i++) if (front[i]) buf[i] = front[i];

    if (guest > 0) {
      const walking = guest < 1;
      person(Math.round(w + 4 + (manX + 11 - w - 4) * guest), walking ? Math.floor(t * 5) % 2 : 0, true, RIM);
    }
    person(manX, 0, false, PINK);
    for (const a of ash) put(a.x | 0, a.y | 0, a.hot ? EMBER : EDGE);
    ctx!.putImageData(img, 0, 0);
  }

  function step(dt: number) {
    t += dt;
    speed += (7 - speed) * (1 - Math.exp(-dt * 0.9));
    turn -= speed * dt;
    if (t > nextGlitch) { glitchUntil = t + 0.35; nextGlitch = t + 4 + Math.random() * 6; }
    if (guestOn && guest < 1) guest = Math.min(1, guest + dt / 5);
    for (const a of ash) {
      a.x += (a.vx + Math.sin(t + a.y * 0.1) * 2) * dt;
      a.y += a.vy * dt;
      if (a.x < 0) a.x += w;
      if (a.y >= h) a.y -= h;
    }
  }

  // ---------------------------------------------------------------- interaction: drag to spin
  onDragX(canvas, (dx) => {
    const cols = dx * (TW / (Math.PI * R)) * 0.6;
    turn -= cols;
    speed = Math.max(-160, Math.min(160, cols * 12));
    if (still) draw();
  });

  // ---------------------------------------------------------------- loop
  layout();
  draw();
  if (!still) animate((dt) => { step(dt); draw(); });
  new ResizeObserver(() => { layout(); draw(); }).observe(canvas.parentElement!);

  return {
    cue({ company: on = false }) {
      guestOn = on;
      if (!on) guest = 0;
      else if (still) guest = 1;
      if (still) draw();
    },
  };
}
