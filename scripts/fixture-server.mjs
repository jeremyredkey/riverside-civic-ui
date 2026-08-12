#!/usr/bin/env node
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const FIXTURES = path.join(ROOT, 'tests/fixtures');
const DIST = path.join(ROOT, 'packages/core/dist');
const PORT = Number(process.env.FIXTURE_PORT || 4177);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.map': 'application/json',
  '.woff2': 'font/woff2',
};

function resolveFile(urlPath) {
  if (urlPath === '/' || urlPath === '') return path.join(FIXTURES, 'home.html');
  const clean = urlPath.split('?')[0];
  if (clean.startsWith('/riv')) return path.join(DIST, clean.slice(1));
  return path.join(FIXTURES, clean.replace(/^\//, ''));
}

const server = http.createServer((req, res) => {
  const file = resolveFile(req.url || '/');
  if (!file.startsWith(FIXTURES) && !file.startsWith(DIST)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Fixture server http://127.0.0.1:${PORT}`);
});
