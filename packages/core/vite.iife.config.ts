import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, 'src/ts/index.ts'),
      name: 'RiversideCivicUI',
      formats: ['iife'],
      fileName: () => 'riv.min.js',
    },
    sourcemap: true,
    minify: 'esbuild',
  },
});
