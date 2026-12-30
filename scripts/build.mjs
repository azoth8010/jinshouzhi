import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const DIST = path.join(ROOT, 'dist');
const SHARED_ESBUILD = 'D:/ST-Workspace/.test-deps/dmk-test/node_modules/esbuild/lib/main.js';
const CARDS = ['manfan', 'cyberwuxia'];

async function loadEsbuild() {
  try {
    return await import('esbuild');
  } catch (e) {
    if (fs.existsSync(SHARED_ESBUILD)) {
      return await import(pathToFileURL(SHARED_ESBUILD).href);
    }
    throw new Error('未找到 esbuild，请先运行 npm install 或在 .test-deps/dmk-test 安装 esbuild');
  }
}

const esbuild = await loadEsbuild();
fs.mkdirSync(DIST, { recursive: true });

const manifestPath = path.join(DIST, 'manifest.json');
let prevManifest = null;
try { prevManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch (e) {}

const artifacts = {};
let changed = false;

for (const card of CARDS) {
  const entry = path.join(ROOT, 'scripts', `entry-${card}.js`);
  if (!fs.existsSync(entry)) throw new Error(`缺少入口文件：${entry}`);
  const outfile = path.join(DIST, `${card}.bundle.js`);

  await esbuild.build({
    entryPoints: [entry],
    outfile,
    bundle: true,
    minify: true,
    format: 'esm',
    target: ['es2020'],
    charset: 'utf8',
    legalComments: 'none',
    loader: {
      '.css': 'text',
      '.json': 'json',
    },
  });

  const buf = fs.readFileSync(outfile);
  const code = buf.toString('utf8');
  if (/import\(\s*['"]\.\.?\//.test(code)) {
    throw new Error(`${card} 打包产物仍残留相对路径动态 import()，未完全内联`);
  }
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  artifacts[card] = {
    file: `dist/${card}.bundle.js`,
    bytes: buf.length,
    sha256,
  };
  const prev = prevManifest && prevManifest.artifacts && prevManifest.artifacts[card];
  if (!prev || prev.sha256 !== sha256) changed = true;
  console.log(`[jinshouzhi] built dist/${card}.bundle.js (${buf.length} bytes, sha256=${sha256.slice(0, 12)}...)`);
}

const builtAt = (!changed && prevManifest && typeof prevManifest.builtAt === 'number')
  ? prevManifest.builtAt
  : Date.now();

const manifest = {
  schema: 1,
  repo: 'azoth8010/jinshouzhi',
  version: (prevManifest && prevManifest.version) || '0.7.3',
  builtAt,
  artifacts,
};

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
