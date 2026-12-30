// Draws the article covers with an installed Chrome or Edge.
//   node tools/covers/render.mjs            all of them
//   node tools/covers/render.mjs <slug>     only one
//   node tools/covers/render.mjs <slug> <file.png>   a quick draft of the cover, saved elsewhere
// Each scene is a function in cover.html. Output:
//   public/blog/<slug>.webp and <slug>-800.webp   the cover on the site
//   public/og/blog/<slug>-<lang>.jpg              the share image, with the title
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import sharp from 'sharp';

/** Article -> scene */
const covers = {
  'blood-programming-language': 'drop',
  'how-to-check-ai-agent-skill-before-installing': 'moons',
  'how-to-measure-vertical-jump-with-phone': 'jump',
  'tinyasr-speech-recognition': 'mic',
};

const root = fileURLToPath(new URL('../../', import.meta.url));
const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.');

const run = promisify(execFile);
const tmp = mkdtempSync(join(tmpdir(), 'covers-'));
const mark = readFileSync(join(root, 'public/favicon.svg'), 'utf8').replace(/<\?xml[^>]*>/, '');
mkdirSync(join(root, 'public/blog'), { recursive: true });
mkdirSync(join(root, 'public/og/blog'), { recursive: true });

async function shot(name, params, width = 1200, height = 630, scale = 2) {
  const out = join(tmp, `${name}.png`);
  const url = `${pathToFileURL(join(root, 'tools/covers/cover.html'))}?${new URLSearchParams(params)}`;
  await run(chrome, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', `--force-device-scale-factor=${scale}`, `--user-data-dir=${join(tmp, `p-${name}`)}`,
    `--window-size=${width},${height}`, '--virtual-time-budget=4000', `--screenshot=${out}`, url], { timeout: 120000 });
  return out;
}
const titleOf = (lang, slug) => {
  const file = join(root, `src/content/blog/${lang}/${slug}.md`);
  return existsSync(file) && readFileSync(file, 'utf8').match(/^title:\s*"?(.*?)"?\s*$/m)[1];
};

const [only, draft] = process.argv.slice(2);
try {
  for (const [slug, art] of Object.entries(covers).filter(([s]) => !only || s === only)) {
    if (draft) {
      await sharp(await shot(slug, { art, draft: 1 }, 1200, 630, 1)).toFile(draft);
      continue;
    }
    const page = await shot(slug, { art });
    for (const [w, suffix] of [[1600, ''], [800, '-800']]) await sharp(page).resize(w).webp({ quality: 82 }).toFile(join(root, `public/blog/${slug}${suffix}.webp`));
    const bg = pathToFileURL(await shot(`${slug}-share`, { art, share: 1 })).href;
    await Promise.all(['en', 'es'].map(async (lang) => {
      const title = titleOf(lang, slug);
      if (!title) return;
      const card = await shot(`${slug}-${lang}`, { bg, title, mark });
      await sharp(card).resize(1200).jpeg({ quality: 86, mozjpeg: true }).toFile(join(root, `public/og/blog/${slug}-${lang}.jpg`));
    }));
    console.log(slug);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
