import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://maxisfibre.org',
  integrations: [tailwind()],
  // No sitemap — Google Ads LPs are noindexed
});
