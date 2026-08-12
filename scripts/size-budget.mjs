#!/usr/bin/env node
/**
 * Gzip size budgets for Riverside Civic UI distribution artifacts.
 * See ARCHITECTURE.md performance budgets.
 */
import { readFileSync, existsSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'packages/core/dist');

const BUDGETS = {
  'riv-components.min.css': 20 * 1024,
  'riv.min.css': 35 * 1024,
  'riv.min.js': 35 * 1024,
  'riv.esm.min.js': 35 * 1024,
};

function gzipSize(filePath) {
  const buf = readFileSync(filePath);
  return gzipSync(buf).length;
}

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

console.log('Riverside Civic UI — size:check (gzip budgets)\n');

let failed = false;

for (const [file, budget] of Object.entries(BUDGETS)) {
  const path = join(DIST, file);
  if (!existsSync(path)) {
    console.error(`  ✗ Missing artifact: packages/core/dist/${file}`);
    failed = true;
    continue;
  }
  const size = gzipSize(path);
  const ok = size <= budget;
  const icon = ok ? '✓' : '✗';
  console.log(
    `  ${icon} ${file}: ${formatKb(size)} / ${formatKb(budget)} budget${ok ? '' : ' EXCEEDED'}`,
  );
  if (!ok) failed = true;
}

if (failed) {
  process.exit(1);
}

console.log('\n✓ All size budgets within limits.');
process.exit(0);
