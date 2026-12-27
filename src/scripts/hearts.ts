// Background of the donation page: a starry night with pixel hearts and stars that rise
// from the bottom like bubbles and dissolve slowly.
import { TAU, animate, cssColor, dither, mix, rng, type RGB } from './pixel';

/** Size of one art pixel, in CSS pixels. */
const PIXEL = 3;

// # main color, h highlight, s shade
const HEARTS = [
  ['..###...###..', '.#####.#####.', '##hh########s', '##h#########s', '############s', '.##########s.', '..########s..', '...######s...', '....####s....', '.....##s.....', '......s......'],
  ['.##...##.', '#h##.####', '#h######s', '########s', '.######s.', '..####s..', '...##s...', '....s....'],
  ['.##.##.', '#h####s', '######s', '.####s.', '..##s..', '...s...'],
];
const STARS = [
  ['.....#.....', '....#h#....', '....###....', '###h######s', '.########s.', '..######s..', '..######s..', '.####.###s.', '.##.....ss.'],
  ['...#...', '..###..', '#h####s', '.####s.', '.####s.', '.##.ss.'],
];

const css = (c: RGB) => `rgb(${c.map(Math.round).join(' ')})`;

interface Bubble { art: string[]; colors: Record<string, string>; x: number; reach: number; life: number; age: number; sway: number; phase: number }

export function initHearts(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const accent = cssColor('--color-accent'), amber = cssColor('--color-garg-fire'), ink = cssColor('--color-ink'), bg = cssColor('--color-bg');
  const shades = (c: RGB) => ({ '#': css(c), h: css(mix(c, ink, 0.65)), s: css(mix(c, bg, 0.4)) });
  const heartColors = shades(accent), starColors = shades(amber);

  // Positions are fractions of the canvas, so resizing the window doesn't shuffle the sky
  const sky = rng(7);
  const dots = Array.from({ length: 420 }, () => ({
    x: sky(), y: sky(), light: 0.18 + sky() ** 3 * 0.8, speed: 0.4 + sky() * 1.4, phase: sky() * TAU, color: css(sky() < 0.14 ? amber : ink),
  }));

  let w = 0, h = 0, time = 0;
  let bubbles: Bubble[] = [];
  const spawn = (b = {} as Bubble): Bubble => {
    const heart = Math.random() < 0.62, set = heart ? HEARTS : STARS;
    return Object.assign(b, {
      art: set[Math.floor(Math.random() * set.length)], colors: heart ? heartColors : starColors,
      x: Math.random(), reach: 0.45 + Math.random() * 0.55, life: 10 + Math.random() * 9, age: 0,
      sway: 2 + Math.random() * 5, phase: Math.random() * TAU,
    });
  };

  const resize = () => {
    w = canvas.width = Math.ceil(canvas.clientWidth / PIXEL);
    h = canvas.height = Math.ceil(canvas.clientHeight / PIXEL);
    const count = Math.round(Math.min(26, 6 + w / 24));
    bubbles.length = Math.min(bubbles.length, count);
    // The first ones start halfway up, so the page never opens empty
    while (bubbles.length < count) { const b = spawn(); b.age = Math.random() * b.life; bubbles.push(b); }
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const shown = Math.min(dots.length, (w * h) / 330);
    for (let i = 0; i < shown; i++) {
      const d = dots[i];
      ctx.globalAlpha = d.light * (0.65 + 0.35 * Math.sin(time * d.speed + d.phase));
      ctx.fillStyle = d.color;
      ctx.fillRect(Math.floor(d.x * w), Math.floor(d.y * h), 1, 1);
    }
    for (const b of bubbles) {
      const t = b.age / b.life;
      const x = Math.round(b.x * w - b.art[0].length / 2 + Math.sin(b.age * 0.9 + b.phase) * b.sway);
      const y = Math.round(h - t * b.reach * (h + b.art.length));
      // From the middle of its life it loses pixels one by one, and light
      const gone = Math.max(0, (t - 0.45) / 0.55);
      ctx.globalAlpha = 0.8 * (1 - gone * 0.7);
      b.art.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) {
          if (row[i] === '.' || dither(i, j) < gone) continue;
          ctx.fillStyle = b.colors[row[i]];
          ctx.fillRect(x + i, y + j, 1, 1);
        }
      });
    }
    ctx.globalAlpha = 1;
  };

  resize();
  draw();
  new ResizeObserver(() => { resize(); draw(); }).observe(canvas);
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  animate((dt) => {
    if (still.matches) return;
    time += dt;
    for (const b of bubbles) if ((b.age += dt) >= b.life) spawn(b);
    draw();
  });
}
