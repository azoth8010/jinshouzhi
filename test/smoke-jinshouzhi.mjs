// 金手指离线冒烟测试（零外部依赖，可直接 node test/smoke-jinshouzhi.mjs 运行）
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
let pass = 0;
let fail = 0;

function test(name, fn) {
  try {
    fn();
    pass += 1;
    console.log('  ✓ ' + name);
  } catch (e) {
    fail += 1;
    console.error('  ✗ ' + name + ' -> ' + (e && e.message || e));
  }
}

async function testAsync(name, fn) {
  try {
    await fn();
    pass += 1;
    console.log('  ✓ ' + name);
  } catch (e) {
    fail += 1;
    console.error('  ✗ ' + name + ' -> ' + (e && e.message || e));
  }
}

// ---------- 1. 字段配置校验 ----------
const cfgPath = path.join(ROOT, 'dist', 'fields', 'manfan.json');
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));

test('manfan.json 结构完整（5 页、派生规则含最大HP/最大MP）', () => {
  assert.equal(cfg.版本, 2);
  assert.ok(Array.isArray(cfg.页) && cfg.页.length === 5, '应为 5 个页签');
  const targets = (cfg.派生 || []).map((r) => r.目标).sort();
  assert.deepEqual(targets, ['玩家.生命.最大HP', '玩家.生命.最大MP']);
});

// ---------- 2. 轻量 DOM 桩测试 mountForm ----------
function makeEl(tag = 'div') {
  const el = {
    tagName: tag.toUpperCase(),
    id: '',
    className: '',
    type: '',
    value: '',
    checked: false,
    disabled: false,
    textContent: '',
    children: [],
    parentNode: null,
    dataset: {},
    _attrs: {},
    _events: {},
    _html: '',
    setAttribute(k, v) {
      this._attrs[k] = String(v);
      if (k === 'id') this.id = String(v);
      if (k === 'data-f') this.dataset.f = String(v);
      if (k === 'data-path') this.dataset.path = String(v);
      if (k === 'data-ro') this.dataset.ro = String(v);
      if (k === 'data-page') this.dataset.page = String(v);
    },
    getAttribute(k) { return this._attrs[k]; },
    removeAttribute(k) { delete this._attrs[k]; },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    addEventListener(t, fn) { (this._events[t] = this._events[t] || []).push(fn); },
    dispatchEvent(ev) {
      const fns = this._events[ev.type] || [];
      fns.forEach((fn) => fn(ev));
    },
    click() { this.dispatchEvent({ type: 'click', target: this }); },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
    querySelectorAll(sel) {
      const out = [];
      const match = (node) => {
        if (!node || !node._attrs) return false;
        if (sel.startsWith('#')) return node.id === sel.slice(1);
        if (sel.startsWith('.')) return String(node.className || '').split(/\s+/).includes(sel.slice(1));
        const attrM = /^\[([^=\]]+)(?:="([^"]*)")?\]$/.exec(sel);
        if (attrM) {
          const val = node._attrs[attrM[1]];
          return attrM[2] !== undefined ? val === attrM[2] : val !== undefined;
        }
        return false;
      };
      const walk = (n) => {
        for (const c of n.children || []) {
          if (match(c)) out.push(c);
          walk(c);
        }
      };
      walk(this);
      return out;
    },
  };
  Object.defineProperty(el, 'innerHTML', {
    get() { return this._html; },
    set(v) {
      this._html = String(v);
      this.children = [];
      const stack = [this];
      const tokRe = /<\/([a-zA-Z0-9-]+)\s*>|<([a-zA-Z0-9-]+)([^>]*?)(\/?)>|([^<]+)/g;
      let m;
      while ((m = tokRe.exec(this._html)) !== null) {
        if (m[1]) {
          if (stack.length > 1) stack.pop();
        } else if (m[2]) {
          const tagName = m[2].toLowerCase();
          const attrStr = m[3] || '';
          const selfClose = Boolean(m[4]) || tagName === 'input' || tagName === 'br' || tagName === 'hr';
          const child = makeEl(tagName);
          const aRe = /([\w:-]+)(?:="([^"]*)")?/g;
          let am;
          while ((am = aRe.exec(attrStr)) !== null) {
            const val = am[2] !== undefined ? am[2] : '';
            child.setAttribute(am[1], val);
            if (am[1] === 'type') child.type = val;
            if (am[1] === 'value') child.value = val;
            if (am[1] === 'class') child.className = val;
            if (am[1] === 'disabled') child.disabled = true;
          }
          stack[stack.length - 1].appendChild(child);
          if (!selfClose) stack.push(child);
        } else if (m[5]) {
          const txt = m[5].trim();
          if (txt && stack.length) stack[stack.length - 1].textContent += txt;
        }
      }
    },
  });
  return el;
}

const head = makeEl('head');
const body = makeEl('body');
const panel = makeEl('div');
body.appendChild(panel);
const hostDoc = {
  head,
  documentElement: head,
  body,
  createElement: makeEl,
  getElementById(id) { return head.querySelector('#' + id) || body.querySelector('#' + id); },
};

const initialStat = {
  世界: { 时刻: { 年: 514, 月: 3, 日: 16, 时间: '08:00' }, 位置: { 大区域: '岛', 小区域: '迷宫第一层', 小地点: '入口' }, 深度: 1 },
  玩家: {
    属性: { 体魄: 50, 学识: 50, 意志: 40, 敏捷: 50, 洞察: 50, 魅力: 50 },
    生命: { 当前HP: 40, 最大HP: 45, 当前MP: 30, 最大MP: 35 },
    金钱: 100,
  },
  未纳管字段: { 保留标记: 'keep-me' },
};

let savedPayload = null;
let lastMsgId = 1;
globalThis.getLastMessageId = () => lastMsgId;
globalThis.getCurrentMessageId = () => lastMsgId;
globalThis.getVariables = () => ({ stat_data: JSON.parse(JSON.stringify(initialStat)) });
globalThis.setVariables = (opt, data) => { savedPayload = { opt, data }; };
delete globalThis.Mvu;

const { mountForm } = await import(pathToFileURL(path.join(ROOT, 'dist', 'form.js')).href);

await testAsync('mountForm 挂载 5 个页签且派生最大 HP/MP 实时重算并仅合并纳管路径', async () => {
  const xssCfg = JSON.parse(JSON.stringify(cfg));
  xssCfg.卡 = '<img src=x onerror=1>';
  mountForm({ panel, hostDoc, config: xssCfg });

  const titleEl = panel.querySelector('.mz-f-t') || panel.querySelectorAll('div').find((n) => n.className === 'mz-f-t');
  // 轻量 DOM 桩下校验标题是 textContent 写入而非 innerHTML 拼标签
  const rawTitleOk = !panel.innerHTML.includes('<img src=x onerror=1>');
  assert.ok(rawTitleOk, '标题不得作为 HTML 注入');
  assert.ok(head.getElementById ? head.getElementById('mz-jsz-form-css') : hostDoc.getElementById('mz-jsz-form-css'));

  const tabs = panel.querySelectorAll('.mz-tab');
  assert.equal(tabs.length, 5, '应渲染 5 个页签，实际 ' + tabs.length);

  // 找到 label 文字为「体魄」的 .mz-mini 里的 input，修改 50 -> 60（最大HP: 20 + 60*0.5 = 50）
  const minis = panel.querySelectorAll('.mz-mini');
  const bodyMini = minis.find((m) => (m.children || []).some((c) => c.tagName === 'LABEL' && c.textContent === '体魄'));
  const bodyInput = bodyMini ? (bodyMini.children || []).find((c) => c.tagName === 'INPUT') : null;
  assert.ok(bodyInput, '应找到 玩家.属性.体魄 输入框');
  bodyInput.value = '60';
  bodyInput.dispatchEvent({ type: 'input', target: bodyInput });
  bodyInput.dispatchEvent({ type: 'change', target: bodyInput });

  const roList = panel.querySelectorAll('.mz-ro');
  const hpRo = roList.find((n) => String(n.getAttribute('aria-label') || '').includes('最大') && String(n.getAttribute('aria-label') || '').toUpperCase().includes('HP'));
  assert.ok(hpRo, '应找到 玩家.生命.最大HP 只读展示');
  assert.equal(hpRo.textContent, '50', '体魄 60 时最大HP应重算为 50');

  const saveBtn = panel.querySelector('[data-f="save"]');
  assert.ok(saveBtn && !saveBtn.disabled, '修改后保存按钮应可用');
  await saveBtn.click();
  await new Promise((r) => setTimeout(r, 10));

  assert.ok(savedPayload && savedPayload.data && savedPayload.data.stat_data, '应通过 setVariables 写回 stat_data');
  assert.equal(savedPayload.data.stat_data.玩家.属性.体魄, 60);
  assert.equal(savedPayload.data.stat_data.玩家.生命.最大HP, 50);
  assert.deepEqual(savedPayload.data.stat_data.未纳管字段, { 保留标记: 'keep-me' }, '未纳管字段必须原样保留');
});

// ---------- 3. 入口生命周期与打包产物校验 ----------
const indexSrc = fs.readFileSync(path.join(ROOT, 'dist', 'index.js'), 'utf8');
test('dist/index.js 保留双层生命周期、characterId=0 兼容、Blob URL 保护与内联打包支持', () => {
  assert.ok(indexSrc.includes('CHAT_CHANGED'));
  assert.ok(indexSrc.includes('pagehide'));
  assert.ok(indexSrc.includes('function destroy()'));
  assert.ok(indexSrc.includes('characterId !== null'));
  assert.ok(indexSrc.includes('__MZ_JSZ_INLINED__'));
  assert.ok(indexSrc.includes("try { base = new URL('./', here); } catch (e) {}"));
});

test('dist/manfan.bundle.js 与 dist/manifest.json 完整且 SHA-256 匹配', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'manifest.json'), 'utf8'));
  const art = manifest.artifacts.manfan;
  const buf = fs.readFileSync(path.join(ROOT, art.file));
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  assert.equal(buf.length, art.bytes);
  assert.equal(sha, art.sha256);
  const bundleText = buf.toString('utf8');
  assert.ok(!/import\(\s*['"]\.\.?\//.test(bundleText), '打包产物不应含相对动态 import');
  assert.ok(!bundleText.includes("import(new URL('form.js'"), '打包产物不应再去外链拉 form.js');
});

console.log(`\n[金手指冒烟] 通过 ${pass}，失败 ${fail}`);
if (fail > 0) process.exit(1);
