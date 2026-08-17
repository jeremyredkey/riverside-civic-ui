/**
 * Sync @riverside/civic-ui dist assets into the docs public CDN folder.
 *
 * Outputs:
 *   apps/docs/public/cdn/riverside-civic-ui/latest/
 *   apps/docs/public/cdn/riverside-civic-ui/{version}/
 *   apps/docs/public/cdn/riverside-civic-ui/cdn-manifest.json
 *
 * Also refreshes apps/docs/public/js/riv.min.js for template back-compat.
 */
import { createHash } from 'node:crypto';
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const corePkg = JSON.parse(readFileSync(join(root, 'packages/core/package.json'), 'utf8'));
const version = corePkg.version;
const distDir = join(root, 'packages/core/dist');
const cdnRoot = join(root, 'apps/docs/public/cdn/riverside-civic-ui');
const latestDir = join(cdnRoot, 'latest');
const versionDir = join(cdnRoot, version);
const publicJsDir = join(root, 'apps/docs/public/js');

const FILES = [
  'riv.min.css',
  'riv.css',
  'riv-components.min.css',
  'riv-components.css',
  'riv-base.min.css',
  'riv-base.css',
  'riv-utilities.min.css',
  'riv-utilities.css',
  'riv-grid.min.css',
  'riv-grid.css',
  'riv.min.js',
  'riv.esm.min.js',
];

function sha384Integrity(filePath) {
  const buf = readFileSync(filePath);
  const hash = createHash('sha384').update(buf).digest('base64');
  return `sha384-${hash}`;
}

function ensureDist() {
  const required = ['riv.min.css', 'riv.min.js', 'riv.esm.min.js'];
  const missing = required.filter((f) => !existsSync(join(distDir, f)));
  if (missing.length) {
    console.error(
      `[sync-cdn] Missing dist files: ${missing.join(', ')}. Run: pnpm --filter @riverside/civic-ui build`,
    );
    process.exit(1);
  }
}

function copyTree(targetDir) {
  rmSync(targetDir, { recursive: true, force: true });
  mkdirSync(targetDir, { recursive: true });

  for (const file of FILES) {
    const src = join(distDir, file);
    if (!existsSync(src)) {
      console.warn(`[sync-cdn] skip missing ${file}`);
      continue;
    }
    copyFileSync(src, join(targetDir, file));
  }

  const fontsSrc = join(distDir, 'fonts');
  if (existsSync(fontsSrc)) {
    cpSync(fontsSrc, join(targetDir, 'fonts'), { recursive: true });
  }

  const dataSrc = join(distDir, 'data');
  if (existsSync(dataSrc)) {
    cpSync(dataSrc, join(targetDir, 'data'), { recursive: true });
  }
}

function collectManifest(label, dir) {
  const assets = {};
  for (const file of FILES) {
    const path = join(dir, file);
    if (!existsSync(path)) continue;
    const stat = readFileSync(path);
    assets[file] = {
      path: `/cdn/riverside-civic-ui/${label}/${file}`,
      bytes: stat.byteLength,
      integrity: sha384Integrity(path),
    };
  }
  const dataFile = 'data/civic-services.json';
  const dataPath = join(dir, dataFile);
  if (existsSync(dataPath)) {
    const stat = readFileSync(dataPath);
    assets[dataFile] = {
      path: `/cdn/riverside-civic-ui/${label}/${dataFile}`,
      bytes: stat.byteLength,
      integrity: sha384Integrity(dataPath),
    };
  }
  return assets;
}

function main() {
  ensureDist();
  mkdirSync(cdnRoot, { recursive: true });

  copyTree(latestDir);
  copyTree(versionDir);

  // Back-compat for TemplateLayout /js/riv.min.js
  mkdirSync(publicJsDir, { recursive: true });
  copyFileSync(join(distDir, 'riv.min.js'), join(publicJsDir, 'riv.min.js'));
  const mapSrc = join(distDir, 'riv.min.js.map');
  if (existsSync(mapSrc)) {
    copyFileSync(mapSrc, join(publicJsDir, 'riv.min.js.map'));
  }

  const manifest = {
    name: '@riverside/civic-ui',
    version,
    generatedAt: new Date().toISOString(),
    latest: `/cdn/riverside-civic-ui/latest/`,
    pinned: `/cdn/riverside-civic-ui/${version}/`,
    assets: {
      latest: collectManifest('latest', latestDir),
      [version]: collectManifest(version, versionDir),
    },
    note: 'Pin production deploys to the versioned path. Use latest only for local demos.',
  };

  writeFileSync(join(cdnRoot, 'cdn-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

  console.log(
    `[sync-cdn] Published ${version} → ${relative(root, latestDir)} and ${relative(root, versionDir)}`,
  );
  console.log(`[sync-cdn] Manifest → ${relative(root, join(cdnRoot, 'cdn-manifest.json'))}`);
}

main();
