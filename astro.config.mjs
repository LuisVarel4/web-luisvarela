// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// TODO: replace with your real domain once it is connected.
const SITE_URL = process.env.SITE_URL || 'https://luisvarela.dev';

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
      i18n: { defaultLocale: 'en', locales: { en: 'en-US', es: 'es-CO' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
