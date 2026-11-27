import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vineetp.com',
  compressHTML: true,
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
