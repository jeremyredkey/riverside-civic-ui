#!/usr/bin/env node
/**
 * Build Riverside Civic UI CSS bundles via Sass + PostCSS.
 */
import { mkdirSync, existsSync, writeFileSync, cpSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import postcss from 'postcss';
import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import * as sass from 'sass';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const scssDir = resolve(root, 'src/scss');
const fontsDir = resolve(root, 'src/fonts');
const distDir = resolve(root, 'dist');
const distFontsDir = resolve(distDir, 'fonts');

const entries = [
  { in: 'riv.scss', out: 'riv.css' },
  { in: 'riv-base.scss', out: 'riv-base.css' },
  { in: 'riv-components.scss', out: 'riv-components.css' },
  { in: 'riv-utilities.scss', out: 'riv-utilities.css' },
  { in: 'riv-grid.scss', out: 'riv-grid.css' },
];

if (!existsSync(distDir)) mkdirSync(distDir, { recursive: true });
if (!existsSync(distFontsDir)) mkdirSync(distFontsDir, { recursive: true });

for (const file of readdirSync(fontsDir)) {
  if (file.endsWith('.woff2') || file.endsWith('.txt') || file === 'README.md') {
    cpSync(resolve(fontsDir, file), resolve(distFontsDir, file));
  }
}

async function buildEntry({ in: input, out: output }) {
  const inputPath = resolve(scssDir, input);
  const result = sass.compile(inputPath, {
    style: 'expanded',
    loadPaths: [scssDir],
    sourceMap: true,
    silenceDeprecations: ['if-function'],
  });

  const processor = postcss([
    autoprefixer(),
    cssnano({ preset: ['default', { discardComments: { removeAll: true } }] }),
  ]);

  const minResult = await processor.process(result.css, { from: undefined });
  const expandedPath = resolve(distDir, output);
  const minPath = resolve(distDir, output.replace('.css', '.min.css'));

  writeFileSync(expandedPath, result.css);
  writeFileSync(minPath, minResult.css);

  if (result.sourceMap) {
    writeFileSync(`${expandedPath}.map`, JSON.stringify(result.sourceMap));
  }

  const gzipKb = (gzipSync(minResult.css).length / 1024).toFixed(1);
  console.log(`✓ ${output} (${gzipKb} KB gzip min)`);
}

for (const entry of entries) {
  await buildEntry(entry);
}

console.log('✓ fonts copied to dist/fonts');
console.log('✓ dist/scss source published via package files field');
