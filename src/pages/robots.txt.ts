import type { APIRoute } from 'astro';
import { withBase } from '../i18n/ui';

// Generated so the sitemap URL always uses the real domain (SITE_URL in astro.config.mjs).
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(withBase('/sitemap-index.xml'), site)}\n`);
