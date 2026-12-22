import { defineConfig } from 'astro/config';

// Vercel exposes the production domain at build time. SITE_URL overrides it on any other host.
const host = process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = host
  ? host.startsWith('http') ? host : `https://${host}`
  : 'https://rabah-boucenna-portfolio.vercel.app';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
