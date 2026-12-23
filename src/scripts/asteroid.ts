import { mulberry32 } from './ascii';

type Point = [x: number, y: number, z: number];

const LEVELS = 9; // flat tones per rock: fewer = more graphic
const SUN: Point = [-0.52, -0.62, 0.59]; // from the upper left, slightly in front

/**
 * Low-poly asteroid for a 200x130 viewBox, generated at build time.
 * Facets that share a tone are merged into one path to keep the HTML small.
 */
export function asteroid(seed: number) {
  const rnd = mulberry32(seed);

  // Rings of points on a lumpy dome, from the outline to the center
  const ring = (n: number, r: number, jitter: number): Point[] => {
    const turn = rnd() * 0.4;
    return Array.from({ length: n }, (_, k) => {
      const a = ((k + turn + (rnd() - 0.5) * 0.45) / n) * Math.PI * 2;
      const f = r - rnd() * jitter;
      const z = Math.sqrt(Math.max(0, 1 - f * f)) * 0.75 + (r < 0.9 ? (rnd() - 0.5) * 0.24 : 0);
      return [Math.cos(a) * f, Math.sin(a) * f, z];
    });
  };
  const rings = [ring(19, 1, 0.13), ring(15, 0.8, 0.1), ring(10, 0.54, 0.1), ring(5, 0.25, 0.08)];

  const facets: Point[][] = [];
  const angle = (p: Point) => (Math.atan2(p[1], p[0]) + Math.PI * 2) % (Math.PI * 2);
  for (let r = 0; r < rings.length - 1; r++) {
    // Stitch two neighbouring rings, always advancing the one that is behind
    const [A, B] = [rings[r], rings[r + 1]].map((q) => [...q].sort((p, s) => angle(p) - angle(s)));
    const at = (q: Point[], k: number) => angle(q[k % q.length]) + (k >= q.length ? Math.PI * 2 : 0);
    let i = 0;
    let j = 0;
    while (i < A.length || j < B.length) {
      const a = A[i % A.length];
      const b = B[j % B.length];
      if (j >= B.length || (i < A.length && at(A, i + 1) < at(B, j + 1))) facets.push([a, A[++i % A.length], b]);
      else facets.push([a, B[++j % B.length], b]);
    }
  }
  facets.push([...rings[rings.length - 1]].sort((p, s) => angle(p) - angle(s)));

  const xy = (x: number, y: number) => `${(100 + x * 99).toFixed(1)} ${(65 + y * 64).toFixed(1)}`;
  const poly = (pts: number[][]) => `M${pts.map(([x, y]) => xy(x, y)).join('L')}Z`;

  const paths: string[] = Array(LEVELS).fill('');
  for (const f of facets) {
    const [p, q, s] = f;
    const u = q.map((v, k) => v - p[k]);
    const w = s.map((v, k) => v - p[k]);
    let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const len = Math.hypot(...n) * (n[2] < 0 ? -1 : 1) || 1;
    n = n.map((v) => v / len);
    const light = Math.max(0, n[0] * SUN[0] + n[1] * SUN[1] + n[2] * SUN[2]);
    paths[Math.min(LEVELS - 1, Math.floor(light * LEVELS))] += poly(f);
  }
  const shades = paths
    .map((d, k) => {
      const t = k / (LEVELS - 1);
      return { d, lit: Math.round(8 + t ** 1.3 * 40), glow: Math.round((1 - t) ** 1.5 * 42) };
    })
    .filter((s) => s.d);

  // Chunky craters around the text: dark bowl, plus a lit rim on the side facing the sun
  const count = 6;
  const craters = Array.from({ length: count }, (_, k) => {
    const a = ((k + rnd() * 0.6) / count) * Math.PI * 2 + 0.3;
    const d = 0.66 + rnd() * 0.12;
    const [cx, cy] = [Math.cos(a) * d, Math.sin(a) * d];
    const size = k % 2 ? 0.035 + rnd() * 0.025 : 0.07 + rnd() * 0.035;
    const shape = Array.from({ length: 8 }, (_, m) => {
      const b = (m / 8) * Math.PI * 2 + 0.2;
      const f = size * (0.88 + rnd() * 0.24);
      return [Math.cos(b) * f, Math.sin(b) * f * 1.25];
    });
    const place = (shift: number, scale: number) =>
      poly(shape.map(([x, y]) => [cx + x * scale + shift, cy + y * scale + shift * 1.3]));
    return { rim: place(size * 0.16, 1.12), bowl: place(0, 1) };
  });

  const outline = poly([...rings[0]].sort((p, s) => angle(p) - angle(s)));
  return { shades, craters, outline };
}
