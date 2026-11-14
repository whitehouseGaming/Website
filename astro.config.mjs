// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://whitehousegaming.com',
  output: 'static',
  integrations: [sitemap({ filter: (page) => !page.includes('/omg') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
