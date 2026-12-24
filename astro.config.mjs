import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://abbaskt.github.io',
  integrations: [sitemap()],
});
