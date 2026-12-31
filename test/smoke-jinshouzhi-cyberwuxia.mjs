// 赛博武侠金手指离线冒烟测试（零外部依赖）
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
let pass = 0;
let fail = 0;

function test(name, fn) {
  try { fn(); pass += 1; console.log('  ✓ ' + name); }
  catch (e) { fail += 1; console.error('  ✗ ' + name + ' -> ' + (e?.message || e)); }
}
async function testAsync(name, fn) {
  try { await fn(); pass += 1; console.log('  ✓ ' + name); }
  catch (e) { fail += 1; console.error('  ✗ ' + name + ' -> ' + (e?.message || e)); }
}

const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'fields', 'cyberwuxia.json'), 'utf8'));

test('cyberwuxia.json 结构完整（9 页签、5 条派生公式、暗流 3 为江湖新纪）', () => {
  assert.equal(cfg.版本, 2);
  assert.deepEqual(cfg.页.map((p) => p.名), ['世界', '玩家', '武囊', '战斗', '人物', '势力', '据点', '任务', '演进']);
  const targets = (cfg.派生 || []).map((r) => r.目标).sort();
  assert.deepEqual(targets, ['玩家.派生.战力值', '玩家.派生.最大内力', '玩家.派生.最大生命', '玩家.派生.最大精神', '玩家.派生.最大体力'].sort());
  const arc = cfg.页[8].分组[0].字段[0];
  assert.equal(arc.选项[3].标签, '3 江湖新纪');
  assert.equal(arc.选项[3].值, 3);
});

function makeEl(tag = 'div') {
  const el = {
    tagName: tag.toUpperCase(), id: '', className: '', type: '', value: '', checked: false, disabled: false,
    textContent: '', children: [], parentNode: null, dataset: {}, _attrs: {}, _events: {}, _html: '',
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
    dispatchEvent(ev) { (this._events[ev.type] || []).forEach((fn) => fn(ev)); },
    click() { this.dispatchEvent({ type: 'click', target: this }); },
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; },
    querySelectorAll(sel) {
      const out = [];
      const match = (node) => {
        if (!node || !node._attrs) return false;
        if (sel.startsWith('#')) return node.id === sel.slice(1);
        if (sel.startsWith('.')) return String(node.className || '').split(/\s+/).includes(sel.slice(1));
        const m = /^\[([^=\]]+)(?:="([^"]*)")?\]$/.exec(sel);
        if (m) return m[2] !== undefined ? node._attrs[m[1]] === m[2] : node._attrs[m[1]] !== undefined;
        return false;
      };
      const walk = (n) => { for (const c of n.children || []) { if (match(c)) out.push(c); walk(c); } };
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
        if (m[1]) { if (stack.length > 1) stack.pop(); }
        else if (m[2]) {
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
  head, documentElement: head, body,
  createElement: makeEl,
  getElementById: (id) => head.querySelector('#' + id) || body.querySelector('#' + id),
};

const initialStat = {
  世界: { 日期: '2187-07-02', 时段: '黄昏', 时间: '18:30', 天气: '酸雨', 所在城市: '霓渊市', 当前区域: '下城', 治安态: '黑市活跃' },
  玩家: {
    档案: { 姓名: '林青崖', 性别: '男', 出身: '街头义体客', 所属势力: '散人', 称号: '' },
    属性: { 力量: 100, 敏捷: 100, 内力: 100, 体质: 100, 精神: 100 },
    派生: { 战力值: 100, 境界: '初窥境', 最大生命: 340, 最大内力: 340, 最大精神: 340, 最大体力: 340 },
    状态: { 生命: 340, 内力: 340, 精神: 340, 体力: 340, 义体负荷: 0, 异常状态: ['保留异常'] },
    义体: { 神经: null, 躯干: null, 四肢: null, 感官: null },
    装备: { 武器: null, 防具: null, 饰品: null },
    功法: {}, 背包: {}, 信用点: 850, 江湖声望: 0,
  },
  战斗: { 交战中: false, 敌方简报: '', 环境修正: '' },
  在场: ['沈焰'],
  人物: {}, 势力关系: {}, 据点: {}, 任务: {},
  世界演进: { 暗流阶段: 0, 动态事件: { 荒原变异潮: '潜伏', 天工秘研: '潜伏', 影杀契约: '潜伏', 古武遗迹: '潜伏', 锈钉城暴动: '潜伏' }, 节点: { n1: 'keep' } },
};

let savedPayload = null;
globalThis.getLastMessageId = () => 0;
globalThis.getCurrentMessageId = () => 0;
globalThis.getVariables = () => ({ stat_data: JSON.parse(JSON.stringify(initialStat)) });
globalThis.setVariables = (opt, data) => { savedPayload = { opt, data }; };
delete globalThis.Mvu;

const { mountForm } = await import(pathToFileURL(path.join(ROOT, 'dist', 'form.js')).href);

await testAsync('mountForm 修改体质/力量后实时重算最大生命/最大体力/战力值，并保留未纳管字段', async () => {
  mountForm({ panel, hostDoc, config: cfg });
  assert.equal(panel.querySelectorAll('.mz-tab').length, 9);

  const minis = panel.querySelectorAll('.mz-mini');
  const setAttr = (label, val) => {
    const m = minis.find((x) => (x.children || []).some((c) => c.tagName === 'LABEL' && c.textContent === label));
    const inp = m ? (m.children || []).find((c) => c.tagName === 'INPUT') : null;
    assert.ok(inp, '应找到 ' + label + ' 输入框');
    inp.value = String(val);
    inp.dispatchEvent({ type: 'input', target: inp });
    inp.dispatchEvent({ type: 'change', target: inp });
  };

  setAttr('体质', 200);
  setAttr('力量', 150);
  const ros = panel.querySelectorAll('.mz-ro');
  const roVal = (label) => (ros.find((n) => n.getAttribute('aria-label') === label) || {}).textContent;
  assert.equal(roVal('最大生命'), '640');
  assert.equal(roVal('最大体力'), '490');
  assert.equal(roVal('战力值'), '130');

  const saveBtn = panel.querySelector('[data-f="save"]');
  await saveBtn.click();
  await new Promise((r) => setTimeout(r, 10));
  const out = savedPayload.data.stat_data;
  assert.equal(out.玩家.派生.最大生命, 640);
  assert.equal(out.玩家.派生.最大体力, 490);
  assert.equal(out.玩家.派生.战力值, 130);
  assert.deepEqual(out.在场, ['沈焰']);
  assert.deepEqual(out.玩家.状态.异常状态, ['保留异常']);
  assert.deepEqual(out.世界演进.节点, { n1: 'keep' });
});

test('dist/cyberwuxia.bundle.js 与 dist/manifest.json 完整性与 SHA-256 校验', () => {
  const mf = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist', 'manifest.json'), 'utf8'));
  const art = mf.artifacts.cyberwuxia;
  assert.ok(art && art.file === 'dist/cyberwuxia.bundle.js');
  const buf = fs.readFileSync(path.join(ROOT, art.file));
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  assert.equal(buf.length, art.bytes);
  assert.equal(sha, art.sha256);
  const code = buf.toString('utf8');
  assert.ok(code.includes('cyberwuxia'));
  assert.ok(!/import\(\s*['"]\.\.?\//.test(code));
  assert.ok(mf.artifacts.manfan);
});

console.log(`\n[赛博武侠金手指冒烟] 通过 ${pass}，失败 ${fail}`);
if (fail > 0) process.exit(1);
