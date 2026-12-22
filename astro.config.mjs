import { defineConfig } from 'astro/config';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
