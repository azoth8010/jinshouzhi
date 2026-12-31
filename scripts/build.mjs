import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const DIST = path.join(ROOT, 'dist');
const SHARED_ESBUILD = 'D:/ST-Workspace/.test-deps/dmk-test/node_modules/esbuild/lib/main.js';
const CARDS = ['manfan', 'cyberwuxia'];

function parseTargetCard(argv) {
  let target = '';
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--card') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) throw new Error('--card 缺少卡片 slug');
      target = String(next).trim();
      i += 1;
    } else if (a.startsWith('--card=')) {
      target = String(a.slice('--card='.length)).trim();
      if (!target) throw new Error('--card= 缺少卡片 slug');
    }
  }
  if (target && !CARDS.includes(target)) {
    throw new Error(`未知卡片 slug: ${target}（可用：${CARDS.join(', ')}）`);
  }
  return target;
}

function readCardVersion(card, prevArt, fallbackVer) {
  const vf = path.join(ROOT, 'cards', card, 'version.json');
  if (fs.existsSync(vf)) {
    const json = JSON.parse(fs.readFileSync(vf, 'utf8'));
    const v = String((json && json.version) || '').trim();
    if (!v) throw new Error(`cards/${card}/version.json 缺少有效的 version 字段`);
    return v;
  }
  const fb = String((prevArt && prevArt.version) || fallbackVer || '').trim();
  if (!fb) throw new Error(`找不到 ${card} 的版本号，请创建 cards/${card}/version.json`);
  return fb;
}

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

const targetCard = parseTargetCard(process.argv.slice(2));
const esbuild = await loadEsbuild();
fs.mkdirSync(DIST, { recursive: true });

const manifestPath = path.join(DIST, 'manifest.json');
let prevManifest = null;
try { prevManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch (e) {}

const fallbackVersion = (prevManifest && prevManifest.version) || '0.7.3';
const prevBuiltAtFallback = (prevManifest && typeof prevManifest.builtAt === 'number' && prevManifest.builtAt > 0)
  ? prevManifest.builtAt
  : Date.now();
const now = Date.now();

const artifacts = {};

for (const card of CARDS) {
  const prev = prevManifest && prevManifest.artifacts && prevManifest.artifacts[card];
  const cardVer = readCardVersion(card, prev, fallbackVersion);
  const outfile = path.join(DIST, `${card}.bundle.js`);

  if (targetCard && card !== targetCard) {
    if (!prev || !fs.existsSync(outfile)) {
      throw new Error(`增量构建 ${targetCard} 时缺少 ${card} 的既有产物或清单条目，请先执行全量 npm run build`);
    }
    const keptBuiltAt = (typeof prev.builtAt === 'number' && prev.builtAt > 0)
      ? prev.builtAt
      : prevBuiltAtFallback;
    artifacts[card] = {
      file: prev.file || `dist/${card}.bundle.js`,
      version: cardVer,
      bytes: prev.bytes,
      sha256: prev.sha256,
      builtAt: keptBuiltAt,
    };
    console.log(`[jinshouzhi] kept dist/${card}.bundle.js (v${cardVer}, ${prev.bytes} bytes, sha256=${String(prev.sha256).slice(0, 12)}...)`);
    continue;
  }

  const entry = path.join(ROOT, 'scripts', `entry-${card}.js`);
  if (!fs.existsSync(entry)) throw new Error(`缺少入口文件：${entry}`);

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
  const unchanged = !!prev && prev.sha256 === sha256 && (!prev.version || prev.version === cardVer);
  const cardBuiltAt = unchanged
    ? ((typeof prev.builtAt === 'number' && prev.builtAt > 0) ? prev.builtAt : prevBuiltAtFallback)
    : now;

  artifacts[card] = {
    file: `dist/${card}.bundle.js`,
    version: cardVer,
    bytes: buf.length,
    sha256,
    builtAt: cardBuiltAt,
  };
  console.log(`[jinshouzhi] built dist/${card}.bundle.js (v${cardVer}, ${buf.length} bytes, sha256=${sha256.slice(0, 12)}...)`);
}

const manfanArt = artifacts.manfan;
const topVersion = (manfanArt && manfanArt.version) || fallbackVersion;
const topBuiltAt = (manfanArt && typeof manfanArt.builtAt === 'number')
  ? manfanArt.builtAt
  : Math.max(...Object.values(artifacts).map((a) => Number(a.builtAt) || 0));

const manifest = {
  schema: 1,
  repo: 'azoth8010/jinshouzhi',
  version: topVersion,
  builtAt: topBuiltAt,
  artifacts,
};

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
