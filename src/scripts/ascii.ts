/** Deterministic random generator, so generated art is identical on every build. */
export function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/** ASCII "interstellar dust": random code glyphs as an HTML-escaped block, generated at build time. */
export function dust(seed: number, rows: number, cols: number, glyphs: string, fill: number) {
  const rnd = mulberry32(seed);
  const esc = (c: string) => (c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c);
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => (rnd() < fill ? esc(glyphs[Math.floor(rnd() * glyphs.length)]) : ' ')).join(''),
  ).join('\n');
}
