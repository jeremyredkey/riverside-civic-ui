#!/usr/bin/env node
/**
 * HTML validation stub — integrate html-validate or similar in a future milestone.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const targets = [
  join(ROOT, 'apps/docs/dist'),
  join(ROOT, 'examples/bootstrap-3-compatibility/index.html'),
];

console.log('Riverside Civic UI — validate:html (stub)\n');

let checked = 0;
for (const target of targets) {
  if (existsSync(target)) {
    console.log(`  · Would validate: ${target}`);
    checked++;
  }
}

if (checked === 0) {
  console.log('  · No built artifacts yet; skipping detailed validation.');
}

console.log('\n✓ HTML validation stub complete (no-op until html-validate is wired).');
process.exit(0);
