// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://tomarvishal.dpdns.org',
  output: 'static',
  integrations: [sitemap()],
});
