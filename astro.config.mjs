// @ts-check
import { defineConfig } from 'astro/config';

// Static output. Swap `site` per client before deploying.
export default defineConfig({
  site: 'https://bistro.voroninastudio.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
