// @ts-check
import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

/** Puts every code block in a frame with its language. src/scripts/article.ts adds the copy button. */
const codeFrame = {
  name: 'code-frame',
  /** @param {any} root */
  root(root) {
    const lang = /** @type {any} */ (this).options.lang;
    const names = { bash: 'Terminal', sh: 'Terminal', powershell: 'PowerShell', rust: 'Blood', text: '' };
    const label = names[/** @type {keyof typeof names} */ (lang)] ?? lang;
    const bar = { type: 'element', tagName: 'div', properties: { class: 'code-bar' }, children: [{ type: 'element', tagName: 'span', properties: {}, children: [{ type: 'text', value: label }] }] };
    root.children = [{ type: 'element', tagName: 'div', properties: { class: 'code' }, children: [bar, ...root.children] }];
  },
};

const SITE_URL = process.env.SITE_URL || 'https://web.luisvarela.dev';

/** Date of an article's last change, for the sitemap: `updated` in its Markdown file, or `date`. @param {string} url */
function lastChange(url) {
  const [, es, slug] = url.match(/(\/es)?\/blog\/([^/]+)\/?$/) ?? [];
  const file = new URL(`./src/content/blog/${es ? 'es' : 'en'}/${slug}.md`, import.meta.url);
  if (!slug || !existsSync(file)) return undefined;
  const [, meta] = readFileSync(file, 'utf8').split(/^---\s*$/m);
  const day = (meta.match(/^updated:\s*(\S+)/m) ?? meta.match(/^date:\s*(\S+)/m))?.[1];
  return day && new Date(day).toISOString();
}

export default defineConfig({
  site: SITE_URL,
  // For GitHub Pages without a custom domain set BASE_PATH=/<repo-name>
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    icon(),
    sitemap({
      filter: (page) => !/\/(lonely|amaze|stay)\/?$/.test(page), // hidden pages
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
      serialize: (item) => ({ ...item, lastmod: lastChange(item.url) }),
    }),
  ],
  // Both code themes are written as CSS variables; src/styles/blog.css picks one
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false, transformers: [codeFrame] } },
  vite: { plugins: [tailwindcss()] },
});
