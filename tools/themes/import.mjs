// Copies the Chrome themes from their own repository to the site.
//   node tools/themes/import.mjs [folder of the themes repository]
// Run it after adding or changing a theme. Output:
//   public/projects/chrome-themes/<slug>-<mode>.webp and thumbs/   the store screenshots
//   public/projects/chrome-themes/<slug>-icon.webp                 the icon on the theme's tab
//   src/data/themes.json                                           versions and colors
// The texts and store links of each theme are in src/data/themes.ts.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../../', import.meta.url));
const repo = process.argv[2] ?? join(root, '../unal-theme-google');
const out = join(root, 'public/projects/chrome-themes');
mkdirSync(join(out, 'thumbs'), { recursive: true });

const hex = (rgb) => `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
const themes = {};
for (const dir of readdirSync(join(repo, 'themes')).sort()) {
  const [, slug, mode] = dir.match(/^(.+)-(light|dark)$/);
  const { version, theme } = JSON.parse(readFileSync(join(repo, 'themes', dir, 'manifest.json'), 'utf8'));
  const c = theme.colors;
  const colors = [c.frame, c.toolbar, c.omnibox_background, c.toolbar_button_icon, c.ntp_background].map(hex);
  (themes[slug] ??= {})[mode] = { version, colors: [...new Set(colors)] };

  const shot = sharp(join(repo, 'store', `${dir}-screenshot-1280x800.png`));
  await shot.clone().webp({ quality: 90 }).toFile(join(out, `${dir}.webp`));
  await shot.clone().resize({ height: 96 }).webp({ quality: 80 }).toFile(join(out, 'thumbs', `${dir}.webp`));
  // The store asks for 16 px of margin around the icon; the site doesn't need it
  if (mode === 'light') await sharp(join(repo, 'themes', dir, 'images/icon128.png')).extract({ left: 16, top: 16, width: 96, height: 96 }).webp({ quality: 90 }).toFile(join(out, `${slug}-icon.webp`));
  console.log(dir, version);
}
writeFileSync(join(root, 'src/data/themes.json'), `${JSON.stringify(themes, null, 2)}\n`);
