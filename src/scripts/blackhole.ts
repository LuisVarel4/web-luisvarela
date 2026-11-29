/**
 * Interactive black hole + spiral galaxy for the hero.
 *
 * - Plain Canvas 2D, no libraries (~3 KB gzipped), loaded lazily after the page is idle.
 * - Colors are read from the CSS variables (--color-accent, --color-bg) so it follows the theme.
 * - Pointer: tilts the accretion disk and bends nearby stars toward the cursor.
 *   Click / tap: spin boost.
 * - Pauses when the hero is off-screen or the tab is hidden, caps the pixel ratio,
 *   scales the star count to the device, and halves it if frames are slow.
 * - prefers-reduced-motion: draws a single static frame.
 */

interface Star {
  r: number; // orbit radius, in black-hole radii
  a: number; // angle
  w: number; // angular speed (rad/s)
  h: number; // vertical offset (disk thickness)
  s: number; // size (px)
}

type RGB = [number, number, number];

const TAU = Math.PI * 2;

function parseColor(value: string, fallback: RGB): RGB {
  const m = value.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const mix = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];
const rgba = (c: RGB, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

export function initBlackHole(host: HTMLElement, canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const css = getComputedStyle(document.documentElement);
  const accent = parseColor(css.getPropertyValue('--color-accent'), [255, 90, 31]);
  const bg = parseColor(css.getPropertyValue('--color-bg'), [10, 10, 11]);
  const white: RGB = [255, 246, 236];
  const black: RGB = [0, 0, 0];

  // Color buckets from hottest (inner disk) to coolest (outer galaxy arms).
  const palette: { color: string; alpha: number }[] = [
    { color: rgba(mix(white, accent, 0.1)), alpha: 0.95 },
    { color: rgba(mix(white, accent, 0.45)), alpha: 0.85 },
    { color: rgba(mix(white, accent, 0.8)), alpha: 0.75 },
    { color: rgba(accent), alpha: 0.6 },
    { color: rgba(mix(accent, black, 0.3)), alpha: 0.45 },
    { color: rgba(mix(accent, [200, 190, 180], 0.55)), alpha: 0.3 }, // dusty arm stars
  ];
  const BUCKETS = palette.length;

  // ---------------------------------------------------------------- stars
  let buckets: Star[][] = [];

  function createStars(total: number) {
    buckets = Array.from({ length: BUCKETS }, () => []);
    const diskCount = Math.round(total * 0.62);
    for (let i = 0; i < total; i++) {
      if (i < diskCount) {
        // Accretion disk: dense near the hole, Keplerian speed (ω ∝ r^-1.5)
        const r = 1.55 + Math.pow(Math.random(), 1.7) * 5.2;
        const b = Math.min(4, Math.floor(((r - 1.55) / 5.2) * 5 + Math.random() * 0.9));
        buckets[b].push({
          r,
          a: Math.random() * TAU,
          w: 1.5 * Math.pow(r, -1.5),
          h: (Math.random() - 0.5) * 0.06 * r,
          s: 0.5 + Math.random() * (b < 2 ? 1.6 : 1.2),
        });
      } else {
        // Galaxy: two logarithmic spiral arms, flat rotation curve (ω ∝ 1/r)
        const r = 4 + Math.pow(Math.random(), 0.9) * 11;
        const arm = Math.random() < 0.5 ? 0 : Math.PI;
        const spread = (Math.random() - 0.5) * (0.35 + r * 0.04);
        buckets[Math.random() < 0.75 ? 5 : 4].push({
          r: r * (1 + (Math.random() - 0.5) * 0.08),
          a: arm + Math.log(r) * 2.4 + spread,
          w: 0.35 / r,
          h: (Math.random() - 0.5) * 0.25,
          s: 0.4 + Math.random() * 1.1,
        });
      }
    }
  }

  function thinStars() {
    buckets = buckets.map((list) => list.filter((_, i) => i % 2 === 0));
  }

  // ---------------------------------------------------------------- layout & sprites
  let W = 0, H = 0, R = 40, cx = 0, cy = 0;
  let glow: HTMLCanvasElement, shadow: HTMLCanvasElement, ring: HTMLCanvasElement;
  let band: HTMLCanvasElement, halo: HTMLCanvasElement;

  function sprite(size: number, paint: (g: CanvasRenderingContext2D, c: number) => void) {
    const c = document.createElement('canvas');
    c.width = c.height = Math.ceil(size);
    paint(c.getContext('2d')!, size / 2);
    return c;
  }

  function radial(g: CanvasRenderingContext2D, c: number, stops: [number, string][]) {
    const grad = g.createRadialGradient(c, c, 0, c, c, c);
    for (const [o, col] of stops) grad.addColorStop(o, col);
    g.fillStyle = grad;
    g.fillRect(0, 0, c * 2, c * 2);
  }

  function layout() {
    const rect = host.getBoundingClientRect();
    W = rect.width;
    H = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Desktop: in the gap between the name and the status panel. Mobile: behind the name.
    const narrow = W < 1024;
    const viewH = Math.min(H, window.innerHeight);
    cx = narrow ? W * 0.72 : W * 0.615;
    cy = narrow ? viewH * 0.42 : viewH * 0.4;
    R = narrow ? Math.min(W * 0.12, 64) : Math.min(W, viewH * 1.6) * 0.06;

    const k = dpr; // sprites drawn at device resolution, then scaled down
    glow = sprite(R * 16 * k, (g, c) =>
      radial(g, c, [
        [0, rgba(accent, 0.55)],
        [0.1, rgba(accent, 0.28)],
        [0.3, rgba(accent, 0.08)],
        [1, rgba(accent, 0)],
      ]),
    );
    shadow = sprite(R * 2.6 * k, (g, c) =>
      radial(g, c, [
        [0, rgba(bg, 1)],
        [0.74, rgba(bg, 1)],
        [0.8, rgba(bg, 0.85)],
        [1, rgba(bg, 0)],
      ]),
    );
    ring = sprite(R * 3 * k, (g, c) =>
      radial(g, c, [
        [0, rgba(accent, 0)],
        [0.62, rgba(accent, 0)],
        [0.69, rgba(mix(white, accent, 0.3), 0.95)],
        [0.73, rgba(accent, 0.55)],
        [0.85, rgba(accent, 0.12)],
        [1, rgba(accent, 0)],
      ]),
    );
    // Accretion-disk body: a glowing annulus, later squashed into an ellipse by the tilt
    band = sprite(R * 14 * k, (g, c) =>
      radial(g, c, [
        [0, rgba(accent, 0)],
        [0.2, rgba(accent, 0)],
        [0.23, rgba(mix(white, accent, 0.35), 0.75)],
        [0.32, rgba(accent, 0.45)],
        [0.55, rgba(accent, 0.14)],
        [1, rgba(accent, 0)],
      ]),
    );
    // Light from the far side of the disk, bent around the hole (the "Interstellar" halo)
    halo = sprite(R * 4.4 * k, (g, c) =>
      radial(g, c, [
        [0, rgba(accent, 0)],
        [0.44, rgba(accent, 0)],
        [0.5, rgba(mix(white, accent, 0.25), 0.9)],
        [0.62, rgba(accent, 0.4)],
        [1, rgba(accent, 0)],
      ]),
    );
  }

  /** Draw `img` centered on the hole in the tilted disk frame, optionally clipped to one half. */
  function drawInDiskFrame(
    img: HTMLCanvasElement, size: number, ox: number, oy: number,
    roll: number, squash: number, half: 'all' | 'back' | 'front',
  ) {
    const g = ctx!;
    g.save();
    g.translate(ox, oy);
    g.rotate(roll);
    g.scale(1, squash);
    if (half !== 'all') {
      g.beginPath();
      g.rect(-size, half === 'back' ? -size : 0, size * 2, size);
      g.clip();
    }
    g.drawImage(img, -size / 2, -size / 2, size, size);
    g.restore();
  }

  // ---------------------------------------------------------------- interaction
  const pointer = { x: 0, y: 0, nx: 0, ny: 0, active: 0, target: 0 };
  let tiltX = 0, tiltY = 0;
  let spin = 1;

  host.addEventListener('pointermove', (e) => {
    const rect = host.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.nx = (pointer.x / rect.width) * 2 - 1;
    pointer.ny = (pointer.y / rect.height) * 2 - 1;
    pointer.target = e.pointerType === 'mouse' ? 1 : 0.6;
    if (!running) draw(0);
  }, { passive: true });
  host.addEventListener('pointerleave', () => { pointer.target = 0; }, { passive: true });
  host.addEventListener('pointerdown', (e) => {
    if ((e.target as Element).closest('a, button, input, textarea')) return;
    spin = Math.min(spin + 5, 12);
  }, { passive: true });

  // ---------------------------------------------------------------- render
  function drawSprite(img: HTMLCanvasElement, size: number, x: number, y: number) {
    ctx!.drawImage(img, x - size / 2, y - size / 2, size, size);
  }

  function drawStars(back: boolean, ox: number, oy: number, cosI: number, sinI: number, cr: number, sr: number) {
    const g = ctx!;
    const lensBack = 1.45 * 1.45; // Einstein-ring radius² (in R units) for stars behind the hole
    const pull = 70 * pointer.active; // cursor gravity (px)
    const reach = Math.max(140, R * 3.5);
    const reach2 = reach * reach;

    for (let b = 0; b < BUCKETS; b++) {
      const list = buckets[b];
      g.fillStyle = palette[b].color;
      g.globalAlpha = palette[b].alpha;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        const sa = Math.sin(p.a);
        if ((sa < 0) !== back) continue;
        const ca = Math.cos(p.a);

        // Project the tilted disk: x stays, depth (r·sin a) is squashed by the inclination
        let sx = p.r * ca;
        let sy = p.r * sa * cosI + p.h * sinI;

        // Gravitational lensing: light from behind the hole bends around it
        if (back && p.r < 8) {
          const d2 = sx * sx + sy * sy;
          const f = Math.sqrt(d2 + lensBack) / Math.sqrt(d2 + 1e-4);
          sx *= f;
          sy *= f;
        }

        // Roll, then to screen space
        let px = ox + (sx * cr - sy * sr) * R;
        let py = oy + (sx * sr + sy * cr) * R;

        // Cursor gravity: stars near the pointer get pulled toward it
        if (pull > 0.5) {
          const dx = pointer.x - px;
          const dy = pointer.y - py;
          const d2 = dx * dx + dy * dy;
          if (d2 < reach2 && d2 > 1) {
            const d = Math.sqrt(d2);
            const f = (1 - d / reach) ** 2 * pull;
            const m = Math.min(f, d * 0.9) / d;
            px += dx * m;
            py += dy * m;
          }
        }

        // Relativistic beaming: the side moving toward us looks brighter/bigger
        const s = p.s * (1 + 0.45 * ca * (p.r < 8 ? 1 : 0.2));
        g.fillRect(px - s / 2, py - s / 2, s, s);
      }
    }
  }

  function draw(dt: number) {
    const g = ctx!;
    // Smooth the interaction values
    const ease = 1 - Math.exp(-dt * 4);
    pointer.active += (pointer.target - pointer.active) * (dt ? ease : 1);
    tiltX += (pointer.nx * pointer.active - tiltX) * (dt ? ease : 1);
    tiltY += (pointer.ny * pointer.active - tiltY) * (dt ? ease : 1);
    spin += (1 - spin) * (1 - Math.exp(-dt * 1.2));

    // Advance orbits
    if (dt) {
      const k = dt * spin;
      for (const list of buckets) for (const p of list) p.a += p.w * k;
    }

    const incl = 1.2 + tiltY * 0.22; // ~69° ± tilt
    const cosI = Math.cos(incl), sinI = Math.sin(incl);
    const roll = -0.22 + tiltX * 0.18;
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const ox = cx + tiltX * 18;
    const oy = cy + tiltY * 12;

    g.clearRect(0, 0, W, H);
    g.globalCompositeOperation = 'lighter';
    g.globalAlpha = 0.9;
    drawSprite(glow, R * 16, ox, oy);

    // Far side: disk body + stars, then the lensed halo wrapping over/under the hole
    g.globalAlpha = 0.8;
    drawInDiskFrame(band, R * 14, ox, oy, roll, cosI, 'back');
    drawStars(true, ox, oy, cosI, sinI, cr, sr);
    g.globalAlpha = 0.85;
    drawInDiskFrame(halo, R * 4.4, ox, oy, roll, 1, 'back');
    g.globalAlpha = 0.35;
    drawInDiskFrame(halo, R * 4.4, ox, oy, roll, 0.92, 'front');

    // Event horizon
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    drawSprite(shadow, R * 2.6, ox, oy);

    // Photon ring, then the near side of the disk crossing in front of the hole
    g.globalCompositeOperation = 'lighter';
    drawSprite(ring, R * 3, ox, oy);
    g.globalAlpha = 0.9;
    drawInDiskFrame(band, R * 14, ox, oy, roll, cosI, 'front');
    drawStars(false, ox, oy, cosI, sinI, cr, sr);

    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
  }

  // ---------------------------------------------------------------- loop
  let running = false;
  let visible = true;
  let last = 0;
  let frames = 0;
  let slowTime = 0;
  let checkedPerf = false;

  function frame(now: number) {
    if (!running) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;

    // Adaptive quality: if the first ~90 frames average > 22 ms, halve the stars once.
    if (!checkedPerf && frames > 10) {
      slowTime += dt;
      if (frames === 100) {
        checkedPerf = true;
        if (slowTime / 90 > 0.022) thinStars();
      }
    }
    frames++;

    draw(dt);
    requestAnimationFrame(frame);
  }

  function setRunning(on: boolean) {
    if (reduceMotion) on = false;
    if (on === running) return;
    running = on;
    last = 0;
    if (on) requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------- boot
  const cores = navigator.hardwareConcurrency || 4;
  const area = Math.min(1, (window.innerWidth * window.innerHeight) / (1440 * 900));
  const total = Math.round((cores <= 4 ? 2000 : 3600) * Math.max(0.45, area));
  createStars(total);
  layout();
  draw(0);
  host.classList.add('bh-live');

  new ResizeObserver(() => {
    layout();
    if (!running) draw(0);
  }).observe(host);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    setRunning(visible && !document.hidden);
  }).observe(host);

  document.addEventListener('visibilitychange', () => setRunning(visible && !document.hidden));
}
