import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mykoladiachok.github.io',
  base: '/react-cv/',
  trailingSlash: 'ignore',
  build: {
    assets: '_astro',
  },
  integrations: [react(), sitemap({ filter: (page) => !page.endsWith('/resume-print/') })],
  vite: { plugins: [tailwind()] },
});
