#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));

function run(cmd, args) {
  const result = spawnSync(cmd, args, { cwd: join(root, '..'), stdio: 'inherit', shell: true });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run('node', ['scripts/build-civic-services.mjs']);
run('node', ['scripts/build-css.mjs']);
run('npx', ['vite', 'build']);

console.log('Built @riverside/civic-ui dist');
