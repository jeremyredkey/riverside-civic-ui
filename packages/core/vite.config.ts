import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'node:path';

const root = resolve(__dirname);
const tsRoot = resolve(root, 'src/ts');

const componentEntries = {
  'components/accordion': resolve(tsRoot, 'components/accordion.ts'),
  'components/dialog': resolve(tsRoot, 'components/dialog.ts'),
  'components/dropdown': resolve(tsRoot, 'components/dropdown.ts'),
  'components/mobile-navigation': resolve(tsRoot, 'components/mobile-navigation.ts'),
  'components/tabs': resolve(tsRoot, 'components/tabs.ts'),
  'components/toast': resolve(tsRoot, 'components/toast.ts'),
  'components/tooltip': resolve(tsRoot, 'components/tooltip.ts'),
  'components/disclosure-menu': resolve(tsRoot, 'components/disclosure-menu.ts'),
  'components/tag-dismiss': resolve(tsRoot, 'components/tag-dismiss.ts'),
  'components/sortable-table': resolve(tsRoot, 'components/sortable-table.ts'),
  'components/reveal': resolve(tsRoot, 'components/reveal.ts'),
  'components/mega-menu': resolve(tsRoot, 'components/mega-menu.ts'),
  'components/services': resolve(tsRoot, 'components/services.ts'),
  'components/playlist': resolve(tsRoot, 'components/playlist.ts'),
  'components/patterns': resolve(tsRoot, 'components/patterns.ts'),
};

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: {
      entry: {
        riv: resolve(tsRoot, 'index.ts'),
        ...componentEntries,
      },
      formats: ['es'],
      fileName: (format, entryName) =>
        entryName === 'riv' ? 'riv.esm.min.js' : `${entryName}.js`,
    },
    sourcemap: true,
    minify: 'esbuild',
    rollupOptions: { output: { exports: 'named' } },
  },
  plugins: [
    dts({
      entryRoot: 'src/ts',
      outDir: 'dist',
      insertTypesEntry: true,
      rollupTypes: true,
      exclude: ['src/tests/**'],
    }),
  ],
});
