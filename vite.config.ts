import { defineConfig } from 'vite';

export default defineConfig({
  base: '/astro-blind-break/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
