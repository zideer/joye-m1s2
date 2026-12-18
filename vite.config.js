import { defineConfig } from 'vite';

// GitHub Pages 项目站点地址：https://zideer.github.io/joye-m1s2/
export default defineConfig({
  base: '/joye-m1s2/',
  server: {
    port: 5186,
    open: false
  },
  preview: {
    port: 4186
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 900
  }
});
