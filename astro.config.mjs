import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://go.myunifi.net',
  integrations: [tailwind()],
  // No sitemap — we don't want these indexed
});
