// @ts-check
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
    }),
  ],
  // Both code themes are written as CSS variables; src/styles/blog.css picks one
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false, transformers: [codeFrame] } },
  vite: { plugins: [tailwindcss()] },
});
