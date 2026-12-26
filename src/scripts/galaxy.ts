/**
 * Interactive Andromeda-like galaxy for the 404 page.
 *
 * - Plain WebGL points, no libraries: one buffer and one draw call. All motion happens in the shader.
 * - Colors come from the CSS variables (--color-m31-* and --color-accent).
 * - Pointer: stars are pushed aside and swirl around it, each with its own delay. Click / tap: shockwave.
 * - Pauses when the tab is hidden, scales the star count to the device, and lowers the resolution if frames are slow.
 * - prefers-reduced-motion: draws a single static frame. Without WebGL the CSS glow behind the canvas stays.
 */

type RGB = [number, number, number];

const VERTEX = `
precision highp float;
attribute vec4 aPos;   // x, y, z, kind (0 disk, 1 fixed next to the galaxy, 2 background star)
attribute vec4 aColor; // rgb, alpha
attribute vec3 aMisc;  // size (px), darkness (1 = dust that hides light), seed
uniform vec2 uRes, uCenter, uTilt, uFast, uSlow;
uniform vec3 uWave;    // x, y, seconds since the click
uniform float uR, uDpr, uTime, uActive, uMaxPoint;
varying vec4 vColor;
varying float vDark;

void main() {
  float seed = aMisc.z;
  float alpha = aColor.a;
  vec2 p;

  if (aPos.w < 0.5) {
    // The whole disk turns together, so the spiral arms never wind up
    float t = uTime * 0.022;
    vec2 d = mat2(cos(t), sin(t), -sin(t), cos(t)) * aPos.xy;
    float incl = 1.27 + uTilt.y * 0.12;
    p = vec2(d.x, d.y * cos(incl) - aPos.z * sin(incl));
    float roll = 0.42 + uTilt.x * 0.07;
    p = mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * p;
    p = uCenter + p * uR;
    // Dust shows on the near side, in front of the light
    if (aMisc.y > 0.5) alpha *= 0.3 + 0.7 * smoothstep(-0.12, 0.15, d.y);
  } else if (aPos.w < 1.5) {
    p = uCenter + aPos.xy * uR;
  } else {
    p = aPos.xy * uRes - uTilt * (4.0 + 14.0 * aPos.z);
    alpha *= 0.7 + 0.3 * sin(uTime * (0.4 + seed * 1.8) + seed * 50.0);
  }

  float size = aMisc.x * (aMisc.x > 9.0 ? uR / 880.0 : 1.0);
  float light = 1.0 / (1.0 + size * 0.045); // big clouds move less than stars

  // Pointer: push away and swirl. The mix of two trailing positions gives each star its own delay.
  vec2 away = p - mix(uFast, uSlow, seed);
  float dist = length(away) + 0.001;
  float reach = clamp(uR * 0.27, 110.0, 230.0);
  float f = exp(-dist * dist / (reach * reach)) * uActive * light;
  vec2 dir = away / dist;
  p += dir * f * reach * (0.5 + 0.35 * seed) + vec2(-dir.y, dir.x) * f * reach * 0.55;

  // Shockwave
  vec2 out_ = p - uWave.xy;
  float wd = length(out_) + 0.001;
  float ring = (wd - uWave.z * 620.0) / 90.0;
  float w = exp(-ring * ring) * exp(-uWave.z * 1.5) * light;
  p += out_ / wd * w * 95.0;

  alpha *= 1.0 + (0.7 * f + 1.6 * w) * (1.0 - aMisc.y);
  vColor = vec4(aColor.rgb, alpha);
  vDark = aMisc.y;
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
  gl_PointSize = min(size * uDpr, uMaxPoint);
}`;

const FRAGMENT = `
precision mediump float;
varying vec4 vColor;
varying float vDark;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d2 = dot(q, q);
  if (d2 > 1.0) discard;
  float a = exp(-d2 * 3.5) * (1.0 - d2) * vColor.a;
  // Alpha 0 adds light; alpha > 0 (dust) also covers what is behind
  gl_FragColor = vec4(vColor.rgb * a, a * vDark);
}`;

function cssColor(css: CSSStyleDeclaration, name: string): RGB {
  const n = parseInt(css.getPropertyValue(name).trim().replace('#', ''), 16) || 0;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const rnd = Math.random;
/** Roughly normal, mean 0, deviation 1 */
const gauss = () => (rnd() + rnd() + rnd() + rnd() + rnd() + rnd() - 3) * 1.41;

/** Every particle, in drawing order: far things first, then light, then the dust over it. */
function buildParticles(stars: number): Float32Array<ArrayBuffer> {
  const css = getComputedStyle(document.documentElement);
  const core = cssColor(css, '--color-m31-core');
  const arm = cssColor(css, '--color-m31-arm');
  const blue = cssColor(css, '--color-m31-blue');
  const dust = cssColor(css, '--color-m31-dust');
  const accent = cssColor(css, '--color-accent');
  const white: RGB = [1, 1, 1];

  const data: number[] = [];
  const add = (x: number, y: number, z: number, kind: number, c: RGB, alpha: number, size: number, dark = 0) =>
    data.push(x, y, z, kind, c[0], c[1], c[2], alpha, size, dark, rnd());

  /** Position in the disk (radius 1), denser along two tightly wound arms. `shift` moves the arms' phase. */
  const inDisk = (scale: number, min: number, contrast: number, shift = 0) => {
    for (;;) {
      const r = min - Math.log(1 - rnd() * 0.97) * scale;
      if (r > 1.08) continue;
      const a = rnd() * Math.PI * 2;
      const wave = 0.5 + 0.5 * Math.cos(2 * (a - Math.log(r + 0.02) * 4.6) + shift);
      if (rnd() < 1 - contrast + contrast * wave * wave * wave) return { r, x: r * Math.cos(a), y: r * Math.sin(a) };
    }
  };

  // Background sky
  for (let i = 0; i < stars * 0.045; i++) {
    const big = rnd() < 0.05;
    const c = rnd() < 0.6 ? white : mix(white, rnd() < 0.5 ? blue : accent, 0.4 + rnd() * 0.5);
    add(rnd() * 1.04 - 0.02, rnd() * 1.04 - 0.02, rnd(), 2, c, big ? 1 : 0.35 + rnd() * 0.6, big ? 5 + rnd() * 4 : 1.6 + rnd() * 1.8);
  }

  // Soft light: the disk's haze, warm inside and blue outside, then the bulge
  for (let i = 0; i < 1700; i++) {
    const p = inDisk(0.42, 0.04, 0.42);
    const c = mix(core, mix(arm, blue, 0.35), clamp01(p.r * 2 - 0.35));
    add(p.x, p.y, gauss() * 0.01, 0, c, 0.01 + 0.045 * clamp01(p.r * 1.7), 80 + rnd() * 110);
  }
  for (let i = 0; i < 520; i++) {
    const s = 0.02 + rnd() * rnd() * 0.2;
    add(gauss() * s, gauss() * s, gauss() * s * 0.5, 0, mix(core, accent, rnd() * 0.3), 0.0095, 45 + rnd() * 110);
  }

  // Stars of the disk
  for (let i = 0; i < stars; i++) {
    const p = inDisk(0.42, 0.05, 0.66);
    const cool = clamp01((p.r - 0.2) * 2.2 + gauss() * 0.13);
    const c = mix(mix(core, arm, cool), rnd() < 0.4 ? blue : white, rnd() * 0.45);
    add(p.x, p.y, gauss() * 0.012, 0, c, (0.2 + rnd() * 0.5) * (0.2 + 0.8 * clamp01(p.r * 2.8)), 1.4 + rnd() * rnd() * 2.6);
  }
  for (let i = 0; i < stars * 0.08; i++) {
    const s = 0.03 + rnd() * 0.13;
    add(gauss() * s, gauss() * s, gauss() * s * 0.6, 0, mix(core, white, rnd() * 0.4), 0.06 + rnd() * 0.2, 1.3 + rnd() * 1.4);
  }

  // Dust lanes, beside the arms
  for (let i = 0; i < stars * 0.2; i++) {
    const p = inDisk(0.34, 0.13, 0.96, 1.5);
    add(p.x, p.y, gauss() * 0.012, 0, dust, (0.06 + rnd() * 0.13) * (1.15 - p.r), 10 + rnd() * rnd() * 40, 1);
  }

  // Young blue clusters and a few glowing nebulae in the brand color
  for (let i = 0; i < stars * 0.022; i++) {
    const p = inDisk(0.32, 0.26, 1);
    const nebula = rnd() < 0.2;
    add(p.x, p.y, gauss() * 0.01, 0, nebula ? accent : mix(blue, white, rnd() * 0.6), nebula ? 0.6 : 0.75, 2.6 + rnd() * 4);
  }

  // The two companion galaxies: M32 (round, above) and M110 (long, below)
  const companion = (x: number, y: number, sx: number, sy: number, turn: number, n: number) => {
    const cos = Math.cos(turn), sin = Math.sin(turn);
    for (let i = 0; i < n; i++) {
      const k = 0.25 + rnd() * 0.75;
      const u = gauss() * sx * k, v = gauss() * sy * k;
      const haze = i % 9 === 0;
      add(x + u * cos - v * sin, y + u * sin + v * cos, 0, 1, mix(core, white, 0.5), haze ? 0.09 : 0.4, haze ? 26 : 1.4 + rnd() * 1.2);
    }
  };
  companion(-0.13, -0.27, 0.011, 0.011, 0, 330);
  companion(0.2, 0.36, 0.013, 0.036, -0.35, 480);

  return new Float32Array(data);
}

export function initGalaxy(host: HTMLElement, canvas: HTMLCanvasElement, anchor: HTMLElement): void {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl) return;

  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const small = Math.min(window.innerWidth, window.innerHeight) < 600 || (navigator.hardwareConcurrency || 4) <= 4;
  const particles = buildParticles(small ? 16000 : 38000);
  const STRIDE = 11;
  const count = particles.length / STRIDE;
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, particles, gl.STATIC_DRAW);
  for (const [name, size, offset] of [['aPos', 4, 0], ['aColor', 4, 4], ['aMisc', 3, 8]] as const) {
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, offset * 4);
  }
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    res: uniform('uRes'), center: uniform('uCenter'), tilt: uniform('uTilt'), fast: uniform('uFast'), slow: uniform('uSlow'),
    wave: uniform('uWave'), r: uniform('uR'), dpr: uniform('uDpr'), time: uniform('uTime'), active: uniform('uActive'),
  };
  gl.uniform1f(uniform('uMaxPoint'), gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1]);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  // ---------------------------------------------------------------- layout
  let W = 0, H = 0;
  let maxDpr = 1.75;

  function layout() {
    W = host.clientWidth;
    H = host.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    gl!.viewport(0, 0, canvas.width, canvas.height);
    // The core shines through the hole of the "0"
    const box = anchor.getBoundingClientRect(), base = host.getBoundingClientRect();
    gl!.uniform2f(u.center, box.left - base.left + box.width / 2, box.top - base.top + box.height / 2);
    gl!.uniform2f(u.res, W, H);
    gl!.uniform1f(u.r, Math.max(W * 0.47, Math.min(H * 0.46, W * 0.85)));
    gl!.uniform1f(u.dpr, dpr);
  }

  // ---------------------------------------------------------------- interaction
  const pointer = { x: 0, y: 0, active: 0, target: 0, seen: false };
  const fast = { x: 0, y: 0 }, slow = { x: 0, y: 0 }, tilt = { x: 0, y: 0 };
  const wave = { x: 0, y: 0, age: 99 };

  function moveTo(e: PointerEvent) {
    const rect = host.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    if (!pointer.seen) {
      pointer.seen = true;
      fast.x = slow.x = pointer.x;
      fast.y = slow.y = pointer.y;
    }
    pointer.target = 1;
  }

  // ---------------------------------------------------------------- render
  let time = 0;

  function draw(dt: number) {
    const follow = (o: { x: number; y: number }, x: number, y: number, speed: number) => {
      const k = 1 - Math.exp(-dt * speed);
      o.x += (x - o.x) * k;
      o.y += (y - o.y) * k;
    };
    time += dt;
    wave.age += dt;
    pointer.active += (pointer.target - pointer.active) * (1 - Math.exp(-dt * 3.5));
    follow(fast, pointer.x, pointer.y, 14);
    follow(slow, pointer.x, pointer.y, 3);
    const near = pointer.seen ? pointer.target : 0;
    follow(tilt, near * ((pointer.x / W) * 2 - 1), near * ((pointer.y / H) * 2 - 1), 2.2);

    gl!.uniform1f(u.time, time);
    gl!.uniform1f(u.active, pointer.active);
    gl!.uniform2f(u.fast, fast.x, fast.y);
    gl!.uniform2f(u.slow, slow.x, slow.y);
    gl!.uniform2f(u.tilt, tilt.x, tilt.y);
    gl!.uniform3f(u.wave, wave.x, wave.y, wave.age);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.drawArrays(gl!.POINTS, 0, count);
  }

  let running = false;
  let last = 0, frames = 0, slowTime = 0;

  function frame(now: number) {
    if (!running) return;
    const elapsed = last ? (now - last) / 1000 : 0.016;
    last = now;
    // If frames 10 to 70 average more than 24 ms, draw at a lower resolution
    if (++frames > 10 && frames <= 70) {
      slowTime += elapsed;
      if (frames === 70 && slowTime / 60 > 0.024) {
        maxDpr = 1;
        layout();
      }
    }
    draw(Math.min(elapsed, 0.05));
    requestAnimationFrame(frame);
  }

  function setRunning(on: boolean) {
    if (on === running) return;
    running = on;
    last = 0;
    if (on) requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------- boot
  layout();
  draw(0);
  host.classList.add('galaxy-live');
  canvas.addEventListener('webglcontextlost', () => {
    setRunning(false);
    host.classList.remove('galaxy-live');
  });

  const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const relayout = () => {
    layout();
    if (!running) draw(0);
  };
  new ResizeObserver(relayout).observe(host);
  document.fonts.ready.then(relayout); // the "0" moves when the font arrives
  if (!animate) return;

  window.addEventListener('pointermove', moveTo, { passive: true });
  window.addEventListener('pointerdown', (e) => {
    moveTo(e);
    if ((e.target as Element).closest('a, button')) return;
    wave.x = pointer.x;
    wave.y = pointer.y;
    wave.age = 0;
  }, { passive: true });
  const release = () => (pointer.target = 0);
  document.documentElement.addEventListener('pointerleave', release);
  window.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') release(); });
  window.addEventListener('pointercancel', release);
  document.addEventListener('visibilitychange', () => setRunning(!document.hidden));
  setRunning(!document.hidden);
}
